'use client';
import { GalleryImageFormProvider } from './hooks';
export default function Layout({ children }: { children: React.ReactNode }) {
  return <GalleryImageFormProvider>{children}</GalleryImageFormProvider>;
}
