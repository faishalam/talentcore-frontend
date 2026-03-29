'use client';
import { InquiryManagementProvider } from './hooks';
export default function InquiriesLayout({ children }: { children: React.ReactNode }) {
  return <InquiryManagementProvider>{children}</InquiryManagementProvider>;
}
