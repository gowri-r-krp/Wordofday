import React, { useState } from 'react';
import { Home } from './pages/Home';
import { History } from './pages/History';
import { BookOpenIcon, ClockIcon } from 'lucide-react';
export function App() {
  const [activeTab, setActiveTab] = useState('home');
  return <div className="flex flex-col w-full min-h-screen bg-slate-100">
      <main className="flex-1 container mx-auto px-4 py-8 max-w-md">
        {activeTab === 'home' ? <Home /> : <History />}
      </main>
      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full">
        <div className="container mx-auto max-w-md">
          <div className="flex justify-around">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center py-3 px-6 ${activeTab === 'home' ? 'text-blue-600' : 'text-gray-500'}`}>
              <BookOpenIcon size={24} />
              <span className="text-sm mt-1">Today</span>
            </button>
            <button onClick={() => setActiveTab('history')} className={`flex flex-col items-center py-3 px-6 ${activeTab === 'history' ? 'text-blue-600' : 'text-gray-500'}`}>
              <ClockIcon size={24} />
              <span className="text-sm mt-1">History</span>
            </button>
          </div>
        </div>
      </nav>
    </div>;
}