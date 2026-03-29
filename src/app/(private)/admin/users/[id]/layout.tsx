'use client';
import { UserDetailProvider } from './hooks';
export default function UserDetailLayout({ children }: { children: React.ReactNode }) {
  return <UserDetailProvider>{children}</UserDetailProvider>;
}
