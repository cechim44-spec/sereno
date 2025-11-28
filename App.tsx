import React, { useEffect, useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { DailyInsight } from './components/DailyInsight';
import { Settings } from './components/Settings';
import { CalmTransition } from './components/CalmTransition';
import { UserSymptom, UserState } from './types';
import { loadState, saveState } from './utils/storage';

type View = 'onboarding' | 'insight';

export default function App() {
  const [state, setState] = useState<UserState | null>(null);
  const [currentView, setCurrentView] = useState<View>('onboarding');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    
    // Determine initial view based on onboarding status
    if (loaded.hasOnboarded && loaded.symptoms.length > 0) {
      setCurrentView('insight');
    } else {
      setCurrentView('onboarding');
    }
  }, []);

  const handleUpdateState = (updates: Partial<UserState>) => {
    if (!state) return;
    const newState = { ...state, ...updates };
    setState(newState);
    saveState(updates);
  };

  const handleOnboardingComplete = (symptoms: UserSymptom[]) => {
    const newState = {
      hasOnboarded: true,
      symptoms: symptoms,
      lastVisitDate: new Date().toISOString()
    };
    handleUpdateState(newState);
    setCurrentView('insight');
  };

  const handleToggleFavorite = (id: string) => {
    if (!state) return;
    const currentFavs = state.favorites || [];
    const newFavs = currentFavs.includes(id) 
      ? currentFavs.filter(fid => fid !== id)
      : [...currentFavs, id];
    
    handleUpdateState({ favorites: newFavs });
  };

  if (!state) {
    return <div className="h-screen w-full bg-sand dark:bg-charcoal flex items-center justify-center"></div>;
  }

  return (
    <div className={state.theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-sand dark:bg-charcoal text-charcoal dark:text-sand font-sans selection:bg-terra/30 transition-colors duration-500">
        <div className="max-w-md mx-auto h-screen bg-sand dark:bg-charcoal shadow-2xl shadow-charcoal/5 overflow-hidden relative md:border-x md:border-stone/50 dark:md:border-white/10">
          
          {/* Subtle Ambient Gradient */}
          <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-white/40 dark:from-white/5 to-transparent pointer-events-none" />

          <CalmTransition viewKey={currentView}>
            {currentView === 'onboarding' && (
              <Onboarding 
                onComplete={handleOnboardingComplete} 
                onOpenSettings={() => setIsSettingsOpen(true)}
              />
            )}
            
            {currentView === 'insight' && (
              <DailyInsight 
                symptoms={state.symptoms} 
                onOpenSettings={() => setIsSettingsOpen(true)}
                onClose={() => setCurrentView('onboarding')}
                favorites={state.favorites || []}
                onToggleFavorite={handleToggleFavorite}
              />
            )}
          </CalmTransition>

          {/* Settings Modal Overlay */}
          {isSettingsOpen && (
            <Settings 
              state={state} 
              onUpdateState={handleUpdateState}
              onClose={() => setIsSettingsOpen(false)} 
            />
          )}
        </div>
      </div>
    </div>
  );
}