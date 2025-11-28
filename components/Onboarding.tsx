import React, { useState } from 'react';
import { Category, Severity, UserSymptom } from '../types';
import { Button } from './Button';
import { SYMPTOM_OPTIONS, DISCLAIMER_TEXT_PT, GROWTH_OPTION } from '../constants';
import { 
  Waves, 
  Anchor, 
  CloudLightning, 
  Wind, 
  Zap, 
  CloudOff, 
  Cloud, 
  BatteryWarning, 
  Shield, 
  Coffee, 
  Moon, 
  Clock, 
  Layers, 
  Smartphone, 
  Eye, 
  Heart, 
  MessageCircle, 
  Award, 
  Frown, 
  Minimize,
  Mountain,
  CheckCircle2, 
  Circle,
  AlertCircle,
  Settings
} from 'lucide-react';

interface OnboardingProps {
  onComplete: (symptoms: UserSymptom[]) => void;
  onOpenSettings: () => void;
}

// Organic/Abstract Icon Map
const IconMap: Record<string, React.ElementType> = {
  'waves': Waves,
  'anchor': Anchor,
  'cloud-lightning': CloudLightning,
  'wind': Wind,
  'zap': Zap,
  'cloud-off': CloudOff,
  'cloud': Cloud,
  'battery-warning': BatteryWarning,
  'shield': Shield,
  'coffee': Coffee,
  'moon': Moon,
  'clock': Clock,
  'layers': Layers,
  'smartphone': Smartphone,
  'eye': Eye,
  'heart': Heart,
  'message-circle': MessageCircle,
  'award': Award,
  'frown': Frown,
  'minimize': Minimize,
  'mountain': Mountain
};

type Mode = 'BALANCE' | 'GROWTH';

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete, onOpenSettings }) => {
  const [mode, setMode] = useState<Mode>('BALANCE');
  const [selectedLabels, setSelectedLabels] = useState<Set<string>>(new Set());
  const [categorySeverity, setCategorySeverity] = useState<Map<Category, Severity>>(new Map());

  const handleToggle = (label: string, category: Category) => {
    const newLabels = new Set(selectedLabels);
    const newCategorySeverity = new Map(categorySeverity);

    if (newLabels.has(label)) {
      newLabels.delete(label);
    } else {
      newLabels.add(label);
      if (!newCategorySeverity.has(category)) {
        newCategorySeverity.set(category, Severity.LOW);
      }
    }
    setSelectedLabels(newLabels);
    setCategorySeverity(newCategorySeverity);
  };

  const handleSeverityChange = (category: Category, severity: Severity, e: React.MouseEvent) => {
    e.stopPropagation();
    const newMap = new Map(categorySeverity);
    newMap.set(category, severity);
    setCategorySeverity(newMap);
  };

  const handleComplete = () => {
    if (mode === 'GROWTH') {
      onComplete([{ category: Category.GROWTH, severity: Severity.HIGH }]);
      return;
    }

    if (selectedLabels.size === 0) return;

    const selectedCategories = new Set<Category>();
    SYMPTOM_OPTIONS.forEach(opt => {
      if (selectedLabels.has(opt.label)) {
        selectedCategories.add(opt.category);
      }
    });

    const symptoms: UserSymptom[] = Array.from(selectedCategories).map(cat => ({
      category: cat,
      severity: categorySeverity.get(cat) || Severity.LOW
    }));

    onComplete(symptoms);
  };

  const showFooter = mode === 'GROWTH' || selectedLabels.size > 0;

  // Render Item Helper
  const renderOptionCard = (option: typeof SYMPTOM_OPTIONS[0]) => {
    const isSelected = selectedLabels.has(option.label);
    const currentSeverity = categorySeverity.get(option.category) || Severity.LOW;
    const Icon = IconMap[option.icon || 'waves'] || Waves;

    return (
      <div
        key={option.label}
        onClick={() => handleToggle(option.label, option.category)}
        className={`
          relative rounded-2xl transition-all duration-300 border overflow-hidden mb-3
          ${isSelected 
            ? 'bg-stone/50 border-charcoal/20 shadow-sm dark:bg-white/10 dark:border-white/10' 
            : 'bg-white border-transparent hover:border-stone dark:bg-white/5 dark:hover:border-white/20'}
        `}
      >
        <div className="p-5 flex items-start gap-4 cursor-pointer">
          <div className={`mt-1 shrink-0 ${isSelected ? 'text-moss dark:text-moss' : 'text-slate-400 dark:text-slate-500'}`}>
             <Icon size={22} strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <span className={`text-lg font-medium leading-snug transition-colors ${isSelected ? 'text-charcoal dark:text-sand' : 'text-slate-600 dark:text-slate-300'}`}>
              {option.label}
            </span>
          </div>
          <div className={`mt-1 shrink-0 transition-all duration-300 ${isSelected ? 'text-moss dark:text-moss' : 'text-stone dark:text-white/20'}`}>
             {isSelected ? <CheckCircle2 size={24} /> : <Circle size={24} />}
          </div>
        </div>

        {/* Severity Triage (Only in Balance Mode) */}
        <div 
          className={`
            bg-stone/30 dark:bg-black/20 border-t border-charcoal/5 dark:border-white/5 grid grid-cols-2 gap-px overflow-hidden transition-all duration-500 ease-in-out
            ${isSelected ? 'max-h-14 opacity-100' : 'max-h-0 opacity-0'}
          `}
        >
          <button
            onClick={(e) => handleSeverityChange(option.category, Severity.LOW, e)}
            className={`
              py-3 text-xs font-bold uppercase tracking-widest transition-colors
              ${currentSeverity === Severity.LOW ? 'text-charcoal bg-stone dark:bg-white/10 dark:text-sand' : 'text-slate-400 dark:text-slate-500 hover:text-charcoal dark:hover:text-sand'}
            `}
          >
            Às Vezes
          </button>
          <div className="w-px bg-charcoal/5 dark:bg-white/5 absolute left-1/2 h-full z-10"></div>
          <button
            onClick={(e) => handleSeverityChange(option.category, Severity.HIGH, e)}
            className={`
              py-3 text-xs font-bold uppercase tracking-widest transition-colors
              ${currentSeverity === Severity.HIGH ? 'text-terra bg-stone dark:bg-white/10' : 'text-slate-400 dark:text-slate-500 hover:text-terra'}
            `}
          >
            Todo Dia
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full relative pt-8 bg-sand dark:bg-charcoal text-charcoal dark:text-sand transition-colors duration-500">
      
      {/* Header */}
      <div className="px-6 mb-6 shrink-0 relative">
        <div className="flex justify-between items-start">
            <div>
                <h1 className="text-4xl font-serif text-charcoal dark:text-sand mb-3 pr-4">
                O que você está sentindo?
                </h1>
                <p className="text-slate-500 dark:text-slate-400 font-sans text-base">
                Perspectivas diárias para ajudar você a navegar por isso.
                </p>
            </div>
            <button 
                onClick={onOpenSettings}
                className="p-2 -mr-2 text-slate-400 hover:text-charcoal dark:hover:text-sand transition-colors rounded-full hover:bg-stone/50 dark:hover:bg-white/10"
            >
                <Settings size={24} strokeWidth={1.5} />
            </button>
        </div>

        {/* Segmented Control */}
        <div className="mt-6 p-1 bg-stone dark:bg-white/10 rounded-xl flex relative">
           <div 
             className={`absolute top-1 bottom-1 w-[48%] bg-white dark:bg-charcoal rounded-lg shadow-sm transition-all duration-300 ease-out ${mode === 'GROWTH' ? 'translate-x-[104%]' : 'translate-x-1'}`}
           />
           <button 
             onClick={() => setMode('BALANCE')} 
             className={`flex-1 relative z-10 py-2 text-sm font-bold uppercase tracking-wider text-center transition-colors ${mode === 'BALANCE' ? 'text-charcoal dark:text-sand' : 'text-slate-400 dark:text-slate-400'}`}
           >
             Equilíbrio
           </button>
           <button 
             onClick={() => setMode('GROWTH')} 
             className={`flex-1 relative z-10 py-2 text-sm font-bold uppercase tracking-wider text-center transition-colors ${mode === 'GROWTH' ? 'text-charcoal dark:text-sand' : 'text-slate-400 dark:text-slate-400'}`}
           >
             Crescimento
           </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 no-scrollbar">
        {mode === 'BALANCE' ? (
          <>
            {SYMPTOM_OPTIONS.map(renderOptionCard)}
            {/* Ghost Spacer for Footer Clearance */}
            <div className="h-40 w-full" aria-hidden="true" />
          </>
        ) : (
          <div className="mt-4">
             {renderOptionCard(GROWTH_OPTION)}
             <div className="mt-8 p-6 bg-stone/50 dark:bg-white/5 rounded-2xl border border-dashed border-charcoal/10 dark:border-white/10 text-center">
               <Mountain size={48} className="mx-auto text-moss dark:text-moss mb-4 opacity-80" strokeWidth={1} />
               <h3 className="font-serif text-xl text-charcoal dark:text-sand mb-2">Crescimento Estóico</h3>
               <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                 Foco em disciplina, resiliência e construção de caráter. Ideal para quando você se sente estável mas quer fortalecer sua mente.
               </p>
             </div>
             {/* Ghost Spacer for Footer Clearance */}
             <div className="h-40 w-full" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Floating Action Bar */}
      <div 
        className={`
            fixed bottom-0 left-0 right-0 z-20 
            px-6 pb-8 pt-12
            bg-gradient-to-t from-sand via-sand/95 to-transparent dark:from-charcoal dark:via-charcoal/95
            transition-all duration-500 ease-out transform
            ${showFooter ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}
        `}
      >
        <div className="max-w-md mx-auto w-full">
          <Button 
            onClick={handleComplete}
            className="shadow-xl shadow-moss/20"
          >
            {mode === 'GROWTH' 
              ? 'Continuar' 
              : `Continuar (${selectedLabels.size})`
            }
          </Button>
          
          <div className="mt-4 flex items-center justify-center gap-2 opacity-60">
            <AlertCircle size={12} className="text-slate-500 dark:text-slate-400" />
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
              {DISCLAIMER_TEXT_PT}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};