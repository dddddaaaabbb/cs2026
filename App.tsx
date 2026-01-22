import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './views/Home';
import { ModuleDetail } from './views/ModuleDetail';
import { AIChatBot } from './components/AIChatBot';
import { ModuleId } from './types';
import { CURRICULUM_DATA } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ModuleId | 'home'>('home');

  const handleNavigate = (view: ModuleId | 'home') => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentModule = currentView !== 'home' 
    ? CURRICULUM_DATA.find(m => m.id === currentView) 
    : null;

  return (
    <div className="min-h-screen bg-[#fdfbf7] flex flex-col font-sans text-slate-800">
      <Navbar currentView={currentView} onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        {currentView === 'home' && (
          <Home onNavigate={handleNavigate} />
        )}
        
        {currentView !== 'home' && currentModule && (
          <ModuleDetail 
            module={currentModule} 
            onBack={() => handleNavigate('home')} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-stone-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-stone-500 text-sm">
          <p>Copyright © 2026 Informatics Class. Y쌤 All rights reserved.</p>
        </div>
      </footer>

      {/* AI Assistant available on all pages */}
      <AIChatBot />
    </div>
  );
};

export default App;