'use client';

import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

export default function TJToAppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-[#F0F4F8] text-slate-900 font-sans antialiased">
      {/* TJ-TO Ocean Blue Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pl-64 transition-all duration-300">
        <Header />
        <main className="flex-1 p-6 sm:p-8 max-w-[1600px] w-full mx-auto space-y-6">
          {children}
        </main>
      </div>
    </div>
  );
}
