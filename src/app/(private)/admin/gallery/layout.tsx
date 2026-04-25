'use client';
import { GalleryPageProvider } from './hooks';
export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <GalleryPageProvider>{children}</GalleryPageProvider>;
}
