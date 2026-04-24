'use client';
import { QuoteFormProvider } from './hooks';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <QuoteFormProvider>{children}</QuoteFormProvider>;
}
