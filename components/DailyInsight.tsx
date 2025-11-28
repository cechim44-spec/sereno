import React, { useState, useMemo } from 'react';
import { UserSymptom, CBTContent, ContentType, Severity } from '../types';
import { CONTENT_REPOSITORY, FRIENDLY_CATEGORY_LABELS } from '../constants';
import { getDeepDive } from '../services/geminiService';
import { Button } from './Button';
import { Share2, BookOpen, X, Heart, RefreshCw, Feather, CheckCircle2 } from 'lucide-react';

interface DailyInsightProps {
  symptoms: UserSymptom[];
  onOpenSettings: () => void;
  onClose: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const DailyInsight: React.FC<DailyInsightProps> = ({ 
  symptoms, 
  onClose,
  favorites,
  onToggleFavorite
}) => {
  const [isExpanding, setIsExpanding] = useState(false);
  const [deepDiveText, setDeepDiveText] = useState<string | null>(null);
  const [offset, setOffset] = useState(0); // For "New Dose" functionality

  // Helper to parse simple markdown bolding (**text**)
  const formatMarkdown = (text: string) => {
    if (!text) return null;
    // Split text by the **delimiter**
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      // Check if part is wrapped in **
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-bold text-charcoal dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  // Logic to pick content
  const dailyData = useMemo(() => {
    if (!symptoms || symptoms.length === 0) return null;

    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);

    // Rotate through symptoms based on day + offset
    const symptomIndex = (dayOfYear + offset) % symptoms.length;
    const activeSymptom = symptoms[symptomIndex];
    
    const categoryKey = activeSymptom.category;
    const allContent = CONTENT_REPOSITORY[categoryKey] || [];
    
    const preferredType = activeSymptom.severity === Severity.HIGH 
      ? ContentType.ACTIONABLE 
      : ContentType.REFLECTION;

    let filteredContent = allContent.filter(c => c.type === preferredType);
    if (filteredContent.length === 0) filteredContent = allContent;
    if (filteredContent.length === 0) return null;

    // Rotate through content cards based on day + offset
    const contentIndex = (dayOfYear + offset) % filteredContent.length;
    
    return {
      content: filteredContent[contentIndex],
      category: categoryKey,
      severity: activeSymptom.severity
    };

  }, [symptoms, offset]);

  if (!dailyData) return null;

  const { content, category } = dailyData;
  const friendlyLabel = FRIENDLY_CATEGORY_LABELS[category] || category;
  
  // Check if ID exists in favorites array
  const isFav = favorites.includes(content.id);

  const handleDeepDive = async () => {
    if (deepDiveText) return;
    setIsExpanding(true);
    const result = await getDeepDive(content);
    setDeepDiveText(result);
    setIsExpanding(false);
  };

  const handleNewDose = () => {
    setDeepDiveText(null);
    setOffset(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShare = async () => {
    const shareData = {
      title: 'CBT Micro-Dose',
      text: `"${content.text}" - ${content.source}`,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.text);
        alert('Copiado para a área de transferência.');
      }
    } catch (err) {
      console.error('Share failed', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-sand dark:bg-charcoal transition-colors duration-500">
      
      {/* 1. Fixed Close Button (High Z-Index) */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }} 
        className="absolute top-6 right-6 z-[60] p-3 rounded-full bg-stone/50 hover:bg-stone dark:bg-white/10 dark:hover:bg-white/20 text-charcoal dark:text-sand transition-all shadow-sm active:scale-95"
        aria-label="Close"
      >
        <X size={24} strokeWidth={1.5} />
      </button>

      {/* 2. Scrollable Area */}
      <div className="flex-1 overflow-y-auto w-full px-6">
        <div className="max-w-md mx-auto pt-24 pb-32 flex flex-col min-h-full">
          
          {/* Header Tag */}
          <div className="flex justify-center mb-8 animate-fade-in">
             <span className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-charcoal/10 dark:border-white/10 text-charcoal/60 dark:text-sand/60 text-[10px] font-bold uppercase tracking-widest bg-white/40 dark:bg-white/5">
                <Feather size={12} />
                {friendlyLabel}
             </span>
          </div>

          {/* Main Quote Card */}
          <div className="mb-10 text-center space-y-8 animate-slide-up">
             <h2 className="text-3xl md:text-4xl font-serif italic text-charcoal dark:text-sand leading-tight">
               "{formatMarkdown(content.text)}"
             </h2>
             <div className="flex items-center justify-center gap-3">
               <div className="h-px w-8 bg-terra/30"></div>
               <p className="text-xs font-bold tracking-[0.2em] uppercase text-terra">
                 {content.source}
               </p>
               <div className="h-px w-8 bg-terra/30"></div>
             </div>
          </div>

          {/* Daily Challenge Section */}
          {content.challenge && (
            <div className="mb-8 p-6 bg-white dark:bg-white/5 rounded-2xl border border-dashed border-stone dark:border-white/10 shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-moss dark:text-moss/80">
                <CheckCircle2 size={18} />
                <h3 className="text-xs font-bold uppercase tracking-widest">Para Praticar Hoje</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-sans">
                {formatMarkdown(content.challenge)}
              </p>
            </div>
          )}

          {/* Deep Dive Section */}
          {deepDiveText && (
             <div className="bg-stone/50 dark:bg-white/5 border border-stone dark:border-white/10 rounded-2xl p-6 mb-8 animate-fade-in">
               <h3 className="text-xs font-bold text-moss uppercase tracking-widest mb-3">Contexto Clínico</h3>
               <p className="text-charcoal/80 dark:text-sand/80 leading-relaxed text-sm font-sans whitespace-pre-line">
                 {formatMarkdown(deepDiveText)}
               </p>
             </div>
          )}

          {/* Spacers to push footer down naturally */}
          <div className="flex-1"></div>

          {/* 3. Action Footer (Inside Scroll) */}
          <div className="mt-8 space-y-4">
            
            {/* Deep Dive Toggle */}
            {!deepDiveText && (
              <button 
                onClick={handleDeepDive} 
                disabled={isExpanding}
                className="w-full py-3 flex items-center justify-center gap-2 text-moss hover:text-moss/80 dark:text-sand/60 text-sm font-medium transition-colors"
              >
                {isExpanding ? (
                  <span className="animate-pulse">Carregando psicologia...</span>
                ) : (
                  <>
                    <BookOpen size={16} />
                    <span className="font-serif italic">Por que isso funciona?</span>
                  </>
                )}
              </button>
            )}

            {/* Primary Actions Row */}
            <div className="flex items-center gap-3">
              <button 
                onClick={() => onToggleFavorite(content.id)}
                className={`
                  p-4 rounded-full border transition-all duration-300
                  ${isFav 
                    ? 'bg-terra/10 border-terra text-terra' 
                    : 'bg-white dark:bg-white/10 border-stone dark:border-white/10 text-slate-400 hover:text-terra'}
                `}
              >
                <Heart size={20} fill={isFav ? "currentColor" : "none"} strokeWidth={isFav ? 0 : 2} />
              </button>

              <button 
                onClick={handleShare}
                className="p-4 rounded-full bg-white dark:bg-white/10 border border-stone dark:border-white/10 text-charcoal dark:text-sand hover:bg-stone transition-colors"
              >
                <Share2 size={20} strokeWidth={1.5} />
              </button>

              <Button 
                onClick={handleNewDose} 
                variant="primary" 
                className="flex-1 flex items-center justify-center gap-2 bg-moss text-white rounded-full h-14"
              >
                <RefreshCw size={18} strokeWidth={2} />
                <span className="font-bold tracking-wide text-sm">Nova Dose</span>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};