'use client';
import { InquiryDetailProvider } from './hooks';
export default function InquiryDetailLayout({ children }: { children: React.ReactNode }) {
  return <InquiryDetailProvider>{children}</InquiryDetailProvider>;
}
