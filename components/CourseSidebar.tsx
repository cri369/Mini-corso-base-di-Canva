import React from 'react';
import { Module } from '../types';
import { PlayCircle, CheckCircle, X, Award, Sparkles } from 'lucide-react';

interface CourseSidebarProps {
  modules: Module[];
  currentLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  completedLessons: string[];
  showGenerator: boolean;
  onToggleGenerator: (show: boolean) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  modules,
  currentLessonId,
  onSelectLesson,
  completedLessons,
  showGenerator,
  onToggleGenerator,
  isOpen,
  onClose
}) => {
  // Calculate progress
  const totalLessons = modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const progress = Math.round((completedLessons.length / totalLessons) * 100);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-blue-500 mb-1 tracking-tight">
            Canva 101
          </h1>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Masterclass</p>
        </div>
        <button onClick={onClose} className="md:hidden p-2 text-gray-400 hover:bg-gray-100 rounded-full">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
        {modules.map((module) => (
          <div key={module.id} className="animate-fade-in">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2 flex items-center gap-2">
              {module.title}
            </h3>
            <div className="space-y-1">
              {module.lessons.map((lesson) => {
                const isActive = currentLessonId === lesson.id && !showGenerator;
                const isCompleted = completedLessons.includes(lesson.id);
                
                return (
                  <button
                    key={lesson.id}
                    onClick={() => {
                      onSelectLesson(lesson.id);
                      if (window.innerWidth < 768) onClose();
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group ${
                      isActive 
                        ? 'bg-violet-50 text-violet-700 font-medium shadow-sm border border-violet-100' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle size={18} className="text-teal-500 shrink-0 transition-transform group-hover:scale-110" />
                    ) : (
                      <PlayCircle size={18} className={`${isActive ? "text-violet-600" : "text-gray-300"} shrink-0 transition-transform group-hover:scale-110`} />
                    )}
                    <span className="text-left truncate">{lesson.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="pt-4 border-t border-gray-100 animate-fade-in">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">
              Lab Creativo
            </h3>
            <button
              onClick={() => {
                onToggleGenerator(true);
                if (window.innerWidth < 768) onClose();
              }}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all border group ${
                showGenerator
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-lg shadow-indigo-200'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-violet-300 hover:text-violet-600 hover:bg-violet-50'
              }`}
            >
              <span className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${showGenerator ? 'bg-white/20' : 'bg-violet-100 text-violet-600 group-hover:bg-white'}`}>
                 <Sparkles size={16} />
              </span>
              <div className="text-left">
                <span className="block font-semibold">AI Studio</span>
                <span className={`text-xs ${showGenerator ? 'text-violet-100' : 'text-gray-500'}`}>Generatore Immagini</span>
              </div>
            </button>
        </div>
      </div>

      <div className="p-5 bg-slate-50 border-t border-gray-200">
        <div className="flex justify-between text-xs font-medium text-gray-500 mb-2">
          <span>Il tuo progresso</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-teal-400 to-emerald-500 h-full rounded-full transition-all duration-700 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        {progress === 100 && (
           <div className="mt-3 text-center animate-pop-in">
             <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
               <Award size={12} /> Corso Completato!
             </span>
           </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-80 h-screen sticky top-0 z-20 shadow-[1px_0_20px_rgba(0,0,0,0.03)]">
        {sidebarContent}
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden transition-opacity" onClick={onClose}></div>
      )}
      
      {/* Mobile Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-80 z-50 transform transition-transform duration-300 md:hidden shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {sidebarContent}
      </div>
    </>
  );
};