import { PublicProvider } from './hooks';
import Navbar from '@/components/molecules/navbar';
import Footer from '@/components/molecules/footer';
import { I18nProvider } from '@/i18n/I18nProvider';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <PublicProvider>
        <Navbar />
        <main className="mt-[68px]">
          <div className="max-w-7xl w-full px-4 sm:px-6 lg:px-8 mx-auto">{children}</div>
        </main>
        <Footer />
      </PublicProvider>
    </I18nProvider>
  );
}
