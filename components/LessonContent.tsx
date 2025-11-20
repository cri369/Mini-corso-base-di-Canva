import React from 'react';
import { Lesson } from '../types';
import { Button } from './Button';
import { Check, ChevronRight, Clock } from 'lucide-react';

interface LessonContentProps {
  lesson: Lesson;
  onComplete: () => void;
  isCompleted: boolean;
  onNext: () => void;
  hasNext: boolean;
}

export const LessonContent: React.FC<LessonContentProps> = ({
  lesson,
  onComplete,
  isCompleted,
  onNext,
  hasNext
}) => {
  return (
    <div className="max-w-3xl mx-auto pb-32 animate-fade-in">
      <header className="mb-10 pb-8 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-violet-50 text-violet-700 text-[11px] font-bold tracking-wide uppercase border border-violet-100">
            Lezione
          </span>
          <span className="flex items-center gap-1.5 text-xs font-medium text-gray-400 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
            <Clock size={12} /> {lesson.duration}
          </span>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight tracking-tight">
          {lesson.title}
        </h1>
      </header>

      <div className="prose prose-lg prose-indigo prose-headings:font-bold prose-h3:text-xl prose-h3:mt-8 prose-p:text-gray-600 prose-li:text-gray-600 max-w-none">
        {lesson.content}
      </div>

      <div className={`mt-16 p-1 transition-all duration-500 ${isCompleted ? 'bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-500' : 'bg-gray-100'} rounded-2xl`}>
        <div className="bg-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 ${isCompleted ? 'bg-teal-50 text-teal-500 rotate-[360deg] scale-110' : 'bg-gray-100 text-gray-400'}`}>
                <Check size={28} strokeWidth={3} />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {isCompleted ? "Lezione Completata!" : "Hai finito questa lezione?"}
              </p>
              <p className="text-sm text-gray-500 mt-0.5">
                {isCompleted ? "I tuoi progressi sono stati salvati." : "Segna come fatto per sbloccare il prossimo step."}
              </p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            {!isCompleted ? (
              <Button onClick={onComplete} variant="secondary" className="w-full sm:w-auto shadow-lg shadow-teal-100">
                Completa e Continua
              </Button>
            ) : hasNext ? (
              <Button onClick={onNext} variant="primary" className="w-full sm:w-auto pl-5 pr-4">
                Prossima Lezione <ChevronRight size={18} />
              </Button>
            ) : (
              <span className="px-6 py-3 text-sm font-bold text-teal-700 bg-teal-50 rounded-lg border border-teal-100 text-center whitespace-nowrap">
                🎉 Corso Finito!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};