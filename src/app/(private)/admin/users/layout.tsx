'use client';
import { UserManagementProvider } from './hooks';
export default function UsersLayout({ children }: { children: React.ReactNode }) {
  return <UserManagementProvider>{children}</UserManagementProvider>;
}
