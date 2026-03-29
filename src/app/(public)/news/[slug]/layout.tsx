'use client';

import { NewsArticlePublicProvider } from './hooks';

export default function NewsArticleLayout({ children }: { children: React.ReactNode }) {
  return <NewsArticlePublicProvider>{children}</NewsArticlePublicProvider>;
}
