'use client';
import { HeadlineFormProvider } from './hooks';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <HeadlineFormProvider>{children}</HeadlineFormProvider>;
}
