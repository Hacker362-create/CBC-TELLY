'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/lib/api';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Megaphone, MessageSquare, Send } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function CommunicationPage() {
  const [title, setTitle] = useState('');
  const [announcement, setAnnouncement] = useState('');
  const [target, setTarget] = useState<'all' | 'parents' | 'teachers'>('all');
  const [recipient, setRecipient] = useState('');
  const [message, setMessage] = useState('');
  const [channel, setChannel] = useState<'email' | 'sms' | 'push'>('email');

  const broadcastMutation = useMutation({
    mutationFn: (data: { subject: string; message: string; target: string; channels: string[] }) =>
      apiClient.post('/communication/broadcast', {
        schoolId: '1',
        target: data.target,
        channels: data.channels,
        message: data.message,
        subject: data.subject,
      }),
    onSuccess: (res) => {
      toast.success('Announcement sent', {
        description: res.data.summary || 'Broadcast initiated',
      });
      setTitle('');
      setAnnouncement('');
    },
    onError: () => {
      toast.error('Failed to send', { description: 'Check connection and try again' });
    },
  });

  const messageMutation = useMutation({
    mutationFn: (data: { studentId: string; message: string; channel: string; recipientEmail?: string }) =>
      apiClient.post('/communication/message', {
        studentId: data.studentId || '0',
        channel: data.channel,
        message: data.message,
        subject: 'Message from School',
        recipientEmail: data.recipientEmail,
      }),
    onSuccess: () => {
      toast.success('Message sent successfully');
      setRecipient('');
      setMessage('');
    },
    onError: () => {
      toast.error('Failed to send message');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Communication</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="h-5 w-5" />
              Announcements
            </CardTitle>
            <CardDescription>School-wide and class-specific</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                broadcastMutation.mutate({
                  subject: title,
                  message: announcement,
                  target,
                  channels: ['email'],
                });
              }}
              className="space-y-3"
            >
              <div className="space-y-1">
                <Label>Title</Label>
                <Input
                  placeholder="Announcement title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label>Message</Label>
                <Textarea
                  placeholder="Your announcement..."
                  value={announcement}
                  onChange={(e) => setAnnouncement(e.target.value)}
                  required
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                {(['all', 'parents', 'teachers'] as const).map((t) => (
                  <Badge
                    key={t}
                    variant={target === t ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => setTarget(t)}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </Badge>
                ))}
              </div>
              <Button type="submit" className="w-full" disabled={broadcastMutation.isPending}>
                <Send className="mr-2 h-4 w-4" />
                {broadcastMutation.isPending ? 'Sending...' : 'Send Announcement'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Messages
            </CardTitle>
            <CardDescription>Parent-teacher communication</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                messageMutation.mutate({
                  studentId: '',
                  message,
                  channel,
                  recipientEmail: recipient,
                });
              }}
              className="space-y-3"
            >
              <div className="space-y-1">
                <Label>Recipient Email</Label>
                <Input
                  placeholder="parent@example.com"
                  type="email"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <Label>Channel</Label>
                <div className="flex gap-2">
                  {(['email', 'sms', 'push'] as const).map((c) => (
                    <Badge
                      key={c}
                      variant={channel === c ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => setChannel(c)}
                    >
                      {c.toUpperCase()}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <Label>Message</Label>
                <Textarea
                  placeholder="Your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                />
              </div>
              <Button type="submit" className="w-full" disabled={messageMutation.isPending}>
                <Send className="mr-2 h-4 w-4" />
                {messageMutation.isPending ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
