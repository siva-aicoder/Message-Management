import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-[#8B0000]">
      <Sidebar />
      <div className="ml-64 w-full flex flex-col">
        <Header />
        <main className="p-6 flex-1">
          <div className="bg-white rounded-lg shadow-lg p-6 h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
