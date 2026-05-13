import { Outlet } from 'react-router-dom';
import PremiumHeader from '@/components/premium/PremiumHeader';
import Footer from '@/components/layout/Footer';
import FloatingActionButtons from '@/components/premium/FloatingActionButtons';

export default function Layout() {
  return (
    <>
      <PremiumHeader />
      <main className="min-w-0 flex-grow overflow-x-clip pt-[4.5rem]">
        <Outlet />
      </main>
      <Footer />
      <FloatingActionButtons />
    </>
  );
}
