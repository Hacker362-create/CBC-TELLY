'use client';

import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10">
      <nav className="flex h-16 items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold text-primary">
          CBC-TELLY
        </Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}