'use client';

import { GalleryVideoFormProvider } from './hooks';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <GalleryVideoFormProvider>{children}</GalleryVideoFormProvider>;
}
