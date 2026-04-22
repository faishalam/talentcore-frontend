'use client';
import { CareerApplicationProvider } from './hooks';

export default function CareerLayout({ children }: { children: React.ReactNode }) {
  return <CareerApplicationProvider>{children}</CareerApplicationProvider>;
}
