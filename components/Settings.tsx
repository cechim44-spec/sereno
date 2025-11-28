import React from 'react';
import { X, Moon, Sun, Clock, Trash2 } from 'lucide-react';
import { UserState } from '../types';
import { saveState, resetState } from '../utils/storage';
import { Button } from './Button';
import { DISCLAIMER_TEXT_PT } from '../constants';

interface SettingsProps {
  state: UserState;
  onUpdateState: (newState: Partial<UserState>) => void;
  onClose: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ state, onUpdateState, onClose }) => {
  
  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    onUpdateState({ notificationTime: newTime });
    saveState({ notificationTime: newTime });
  };

  const toggleTheme = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    onUpdateState({ theme: newTheme });
    saveState({ theme: newTheme });
  };

  const handleReset = () => {
    if (confirm("Tem certeza que deseja reiniciar sua jornada? Isso apagará todas as suas preferências e começará do zero.")) {
      resetState();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex flex-col bg-sand dark:bg-charcoal text-charcoal dark:text-sand animate-fade-in">
      
      {/* Header */}
      <div className="flex justify-between items-center p-6 shrink-0">
        <h2 className="text-3xl font-serif text-charcoal dark:text-sand">Preferências</h2>
        <button 
          onClick={onClose}
          className="p-3 rounded-full bg-stone/50 hover:bg-stone dark:bg-white/10 dark:hover:bg-white/20 text-terra transition-colors"
          aria-label="Close Settings"
        >
          <X size={24} strokeWidth={1.5} />
        </button>
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-6 pb-12 no-scrollbar">
        
        {/* Notification Section */}
        <section className="bg-white dark:bg-white/5 rounded-2xl p-5 border border-stone dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-moss dark:text-moss/80">
            <Clock size={20} strokeWidth={1.5} />
            <h3 className="font-bold uppercase tracking-widest text-xs">Lembrete Diário</h3>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-600 dark:text-slate-300 font-medium">Horário da Notificação</span>
            <input 
              type="time" 
              value={state.notificationTime} 
              onChange={handleTimeChange}
              className="bg-stone dark:bg-white/10 rounded-lg px-3 py-2 text-charcoal dark:text-sand outline-none focus:ring-1 focus:ring-moss font-sans cursor-pointer"
            />
          </div>
        </section>

        {/* Appearance Section */}
        <section className="bg-white dark:bg-white/5 rounded-2xl p-5 border border-stone dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-moss dark:text-moss/80">
            {state.theme === 'light' ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
            <h3 className="font-bold uppercase tracking-widest text-xs">Aparência</h3>
          </div>
          <div className="flex items-center justify-between cursor-pointer" onClick={toggleTheme}>
            <span className="text-slate-600 dark:text-slate-300 font-medium">Modo Escuro</span>
            <div 
              className={`
                w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out relative
                ${state.theme === 'dark' ? 'bg-moss' : 'bg-stone'}
              `}
            >
              <div 
                className={`
                  w-4 h-4 rounded-full bg-white shadow-sm transform transition-transform duration-300 ease-in-out
                  ${state.theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}
                `}
              />
            </div>
          </div>
        </section>

        {/* Data & Privacy */}
        <section className="bg-white dark:bg-white/5 rounded-2xl p-5 border border-stone dark:border-white/10 shadow-sm">
          <div className="flex items-center gap-3 mb-4 text-terra">
            <Trash2 size={20} strokeWidth={1.5} />
            <h3 className="font-bold uppercase tracking-widest text-xs">Dados e Privacidade</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            Modo Offline Ativo. Todos os seus dados ficam neste dispositivo. Não rastreamos seus sintomas.
          </p>
          <Button variant="ghost" onClick={handleReset} className="text-terra hover:bg-terra/10 hover:text-terra border border-terra/20">
            Reiniciar Jornada
          </Button>
        </section>

      </div>

      {/* Footer */}
      <div className="p-6 text-center opacity-40">
        <p className="text-[10px] uppercase tracking-widest font-bold mb-1">CBT Micro-Dose v1.0.0</p>
        <p className="text-[10px]">{DISCLAIMER_TEXT_PT}</p>
      </div>

    </div>
  );
};