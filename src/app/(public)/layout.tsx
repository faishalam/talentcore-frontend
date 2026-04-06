import { PublicProvider } from './hooks';
import Navbar from '@/components/molecules/navbar';
import Footer from '@/components/molecules/footer';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicProvider>
      <Navbar />
      <main className="mt-[68px]">
        <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 mx-auto">{children}</div>
      </main>
      <Footer />
    </PublicProvider>
  );
}
