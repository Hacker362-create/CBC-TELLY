import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { z } from 'zod';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const MAX_RETRIES = 2;
const RETRYABLE_STATUS_CODES = new Set([408, 429, 500, 502, 503, 504]);

type RetryableAxiosRequestConfig = InternalAxiosRequestConfig & {
  retryCount?: number;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
  role: z.enum(['admin', 'teacher', 'parent', 'student']),
  schoolId: z.string(),
});

export const StudentSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  studentId: z.string(),
  classId: z.string(),
  grade: z.string(),
  dateOfBirth: z.string().optional(),
  parentIds: z.array(z.string()).optional(),
});

export const TeacherSchema = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  employeeId: z.string().optional(),
  subjects: z.array(z.string()),
});

export const ClassSchema = z.object({
  id: z.string(),
  name: z.string(),
  grade: z.string(),
  stream: z.string().optional(),
  teacherId: z.string().optional(),
  capacity: z.number().optional(),
});

export const AttendanceRecordSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  status: z.enum(['present', 'absent', 'late', 'excused']),
  date: z.string(),
  reason: z.string().optional(),
  session: z.string().optional(),
});

export const CompetencySchema = z.object({
  id: z.string(),
  name: z.string(),
  strand: z.string(),
  subStrand: z.string(),
  learningOutcome: z.string(),
  level: z.enum(['emerging', 'approaching', 'meeting', 'exceeding']).optional(),
});

export const AssessmentSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  competencyId: z.string(),
  score: z.number(),
  status: z.enum(['emerging', 'approaching', 'meeting', 'exceeding']),
  evidence: z.string().optional(),
});

export const FeePaymentSchema = z.object({
  id: z.string(),
  studentId: z.string(),
  amount: z.number(),
  term: z.number(),
  year: z.string(),
  method: z.enum(['cash', 'mpesa', 'bank']),
  reference: z.string().optional(),
  date: z.string(),
});

export const FeeBalanceSchema = z.object({
  totalFees: z.number(),
  paid: z.number(),
  balance: z.number(),
  year: z.string(),
  term: z.number(),
});

export type User = z.infer<typeof UserSchema>;
export type Student = z.infer<typeof StudentSchema>;
export type Teacher = z.infer<typeof TeacherSchema>;
export type Class = z.infer<typeof ClassSchema>;
export type AttendanceRecord = z.infer<typeof AttendanceRecordSchema>;
export type Competency = z.infer<typeof CompetencySchema>;
export type Assessment = z.infer<typeof AssessmentSchema>;
export type FeePayment = z.infer<typeof FeePaymentSchema>;
export type FeeBalance = z.infer<typeof FeeBalanceSchema>;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config: RetryableAxiosRequestConfig) => {
  if (typeof window === 'undefined') {
    return config;
  }

  const token = window.localStorage.getItem('token');
  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<unknown, RetryableAxiosRequestConfig>) => {
    const status = error.response?.status;
    const config = error.config;

    if (config && shouldRetry(error, config)) {
      const retryCount = config.retryCount ?? 0;
      if (retryCount < MAX_RETRIES) {
        config.retryCount = retryCount + 1;
        return apiClient.request(config);
      }
    }

    if (status === 401 && typeof window !== 'undefined') {
      window.localStorage.removeItem('token');
      window.location.href = '/auth/login';
    }

    return Promise.reject(toApiError(error));
  },
);

function shouldRetry(
  error: AxiosError<unknown, RetryableAxiosRequestConfig>,
  config: RetryableAxiosRequestConfig,
) {
  if (
    config.method?.toUpperCase() === 'GET' &&
    (!error.response || RETRYABLE_STATUS_CODES.has(error.response.status))
  ) {
    return true;
  }

  return Boolean(
    error.code &&
      error.code !== 'ECONNABORTED' &&
      (!error.response || RETRYABLE_STATUS_CODES.has(error.response.status)),
  );
}

function toApiError(error: AxiosError<unknown, RetryableAxiosRequestConfig>) {
  const response = error.response?.data;
  const message =
    typeof response === 'object' && response !== null && 'message' in response
      ? String((response as { message?: unknown }).message)
      : error.message || 'Request failed';

  return new ApiError(message, error.response?.status, response);
}

export function getErrorMessage(error: unknown, fallback = 'Request failed') {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}
