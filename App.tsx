import React, { useState, useMemo } from 'react';
import { CourseSidebar } from './components/CourseSidebar';
import { LessonContent } from './components/LessonContent';
import { ImageGenerator } from './components/ImageGenerator';
import { Module, Lesson } from './types';
import { LayoutTemplate, Layers, Type, Share, Menu, ArrowLeft, Award, Download } from 'lucide-react';
import { Button } from './components/Button';

// --- DATA DEFINITIONS ---
const COURSE_MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Primi Passi',
    lessons: [
      {
        id: 'l1-1',
        title: "Che cos'è Canva?",
        duration: '5 min',
        content: (
          <>
            <p>Canva è uno strumento di progettazione grafica online che consente a chiunque di creare contenuti visivi professionali, anche senza esperienza nel design.</p>
            <h3>Perché usare Canva?</h3>
            <ul>
              <li><strong>Accessibilità:</strong> Funziona interamente nel browser o tramite app mobile.</li>
              <li><strong>Template:</strong> Migliaia di modelli pronti all'uso per social media, presentazioni, poster e altro.</li>
              <li><strong>Libreria:</strong> Accesso a milioni di foto, icone e font gratuiti.</li>
            </ul>
            <p>In questo corso imparerai a navigare l'interfaccia, creare il tuo primo progetto e utilizzare gli strumenti di intelligenza artificiale per velocizzare il tuo lavoro.</p>
          </>
        )
      },
      {
        id: 'l1-2',
        title: 'Tour della Dashboard',
        duration: '7 min',
        content: (
          <>
            <p>Appena effettuato l'accesso, ti troverai nella <strong>Home</strong>. Esploriamo le sezioni principali:</p>
            <div className="bg-blue-50 p-5 rounded-xl my-6 border border-blue-100 shadow-sm">
              <h4 className="font-bold text-blue-900 flex items-center gap-2 mb-2"><LayoutTemplate size={20}/> Area Template</h4>
              <p className="text-sm text-blue-800 leading-relaxed">Qui puoi cercare ispirazione. Cerca "Post Instagram" o "Curriculum" per iniziare subito con un design preimpostato.</p>
            </div>
            <h3>Il Menu Laterale</h3>
            <p>A sinistra trovi i tuoi progetti recenti, i brand kit (per i colori aziendali) e le cartelle condivise con il tuo team.</p>
            <h3>Il pulsante "Crea un progetto"</h3>
            <p>In alto a destra, il pulsante viola è il tuo punto di partenza per creare un foglio bianco di dimensioni personalizzate o standard.</p>
          </>
        )
      },
      {
        id: 'l1-3',
        title: 'Impostazioni e brand kit',
        duration: '6 min',
        content: (
          <>
            <p>Prima di progettare, imposta le basi del tuo brand: colori, loghi e font preferiti.</p>
            <ul className="space-y-2">
              <li><strong>Account e Ruoli:</strong> dalla voce <em>Impostazioni</em> puoi invitare collaboratori e definire permessi.</li>
              <li><strong>Brand Kit:</strong> carica il tuo logo, salva una palette colori e imposta i font predefiniti per titoli, sottotitoli e corpo.</li>
              <li><strong>Cartelle:</strong> crea cartelle per progetto o cliente per tenere ordinati i materiali.</li>
            </ul>
            <p>Con questi elementi pronti, i template si adatteranno automaticamente al tuo stile e risparmierai tempo ad ogni nuovo progetto.</p>
          </>
        )
      }
    ]
  },
  {
    id: 'm2',
    title: 'Creazione e Editing',
    lessons: [
      {
        id: 'l2-1',
        title: 'Gestione degli Elementi',
        duration: '10 min',
        content: (
          <>
            <p>La barra laterale dell'editor è il cuore creativo. La scheda <strong>Elementi</strong> è la più potente.</p>
            <h3 className="flex items-center gap-2 text-indigo-700"><Layers size={22}/> Forme e Grafiche</h3>
            <p>Puoi cercare "quadrato", "freccia" o concetti astratti come "innovazione". Trascina gli elementi sulla tua tela.</p>
            <h3>Foto e Cornici</h3>
            <p>Le <strong>Cornici (Frames)</strong> sono magiche: cerca "cornice" in elementi, trascinane una sulla tela, poi trascina una foto DENTRO la cornice. La foto si adatterà automaticamente alla forma!</p>
          </>
        )
      },
      {
        id: 'l2-2',
        title: 'Tipografia e Testo',
        duration: '8 min',
        content: (
          <>
            <p>Il testo comunica il tuo messaggio. Canva offre centinaia di font gratuiti e premium.</p>
            <h3 className="flex items-center gap-2 text-indigo-700"><Type size={22}/> Gerarchia Visiva</h3>
            <p>Usa dimensioni diverse per Titolo, Sottotitolo e Corpo del testo. Questo guida l'occhio del lettore attraverso il design.</p>
            <h3>Effetti Testo</h3>
            <p>Seleziona un testo e clicca su <strong>Effetti</strong> nella barra in alto. Puoi aggiungere ombre, neon, o curvare il testo con un click.</p>
          </>
        )
      },
      {
        id: 'l2-3',
        title: 'Layout pronti e pagine multiple',
        duration: '9 min',
        content: (
          <>
            <p>I modelli ti aiutano a partire in pochi minuti. Duplica le pagine per creare caroselli, presentazioni o brochure complete.</p>
            <ul className="space-y-2">
              <li><strong>Layout suggeriti:</strong> quando selezioni un elemento, Canva propone combinazioni di font e colori già in armonia.</li>
              <li><strong>Guide e allineamento:</strong> attiva le guide per posizionare elementi con precisione e mantenere coerenza visiva.</li>
              <li><strong>Pagine multiple:</strong> usa <em>Duplica pagina</em> per mantenere struttura e stile tra diapositive, cambiando solo i contenuti.</li>
            </ul>
          </>
        )
      }
    ]
  },
  {
    id: 'm3',
    title: 'Collaborazione e Pubblicazione',
    lessons: [
      {
        id: 'l3-1',
        title: 'Commenti e condivisione',
        duration: '6 min',
        content: (
          <>
            <p>Canva è pensato per lavorare in team. Invita colleghi o clienti e raccogli feedback direttamente sul progetto.</p>
            <ul className="space-y-2">
              <li><strong>Condivisione con link:</strong> scegli se abilitare solo la visualizzazione o la modifica.</li>
              <li><strong>Commenti puntuali:</strong> seleziona un punto della tela e premi <kbd>C</kbd> per lasciare un commento preciso.</li>
              <li><strong>Versioni:</strong> dal menu File puoi duplicare versioni di sicurezza prima di modifiche sostanziali.</li>
            </ul>
          </>
        )
      },
      {
        id: 'l3-2',
        title: 'Esportazione e pubblicazione',
        duration: '5 min',
        content: (
          <>
            <p>Hai finito il design? È ora di condividerlo col mondo.</p>
            <h3 className="flex items-center gap-2 text-indigo-700"><Share size={22}/> Scaricare</h3>
            <p>Clicca su <strong>Condividi</strong> in alto a destra, poi su <strong>Scarica</strong>. Scegli il formato giusto:</p>
            <ul className="space-y-1 mt-2">
               <li><strong>PNG/JPG:</strong> Per immagini digitali e social media.</li>
               <li><strong>PDF Stampa:</strong> Per documenti da stampare in alta qualità (biglietti da visita, volantini).</li>
               <li><strong>MP4/GIF:</strong> Se hai usato video o animazioni nel tuo design.</li>
            </ul>
            <p className="mt-3">Per i social, puoi anche pubblicare direttamente collegando i tuoi account, programmando giorno e ora.</p>
          </>
        )
      }
    ]
  },
  {
    id: 'm4',
    title: 'Strumenti Avanzati & AI',
    lessons: [
      {
        id: 'l4-1',
        title: 'Magic Studio: Introduzione',
        duration: '6 min',
        content: (
          <>
            <p>Canva ha integrato potenti strumenti AI. Uno dei più utili è la generazione di immagini da testo.</p>
            <h3>Dal pensiero all'immagine</h3>
            <p>Invece di cercare per ore la foto perfetta, puoi descriverla e l'AI la creerà per te.</p>
            <div className="bg-gradient-to-br from-violet-50 to-indigo-50 p-6 rounded-2xl border border-violet-100 my-8 shadow-sm">
               <h4 className="font-bold text-violet-900 mb-3 text-lg">Esercizio Pratico</h4>
               <p className="mb-4 text-violet-800">In questa app, abbiamo integrato un simulatore (basato su Gemini 3 Pro) per farti provare questa esperienza direttamente.</p>
               <p className="text-sm font-semibold text-violet-700 uppercase tracking-wide mb-2">Elementi chiave di un prompt:</p>
               <ul className="space-y-2 text-violet-900 text-sm">
                 <li className="flex items-start gap-2"><span className="text-violet-500 mt-1">●</span> <strong>Soggetto:</strong> Chi o cosa? (es. un gatto astronauta)</li>
                 <li className="flex items-start gap-2"><span className="text-violet-500 mt-1">●</span> <strong>Stile:</strong> Come appare? (es. dipinto ad olio, 3D render)</li>
                 <li className="flex items-start gap-2"><span className="text-violet-500 mt-1">●</span> <strong>Ambiente:</strong> Dove si trova? (es. su Marte)</li>
               </ul>
            </div>
            <p>Clicca su "AI Studio" nella barra laterale per provare subito!</p>
          </>
        )
      },
       {
        id: 'l4-2',
        title: 'Workflow super veloce',
        duration: '4 min',
        content: (
          <>
            <p>Combina le funzionalità intelligenti per creare grafiche in minuti.</p>
            <ul className="space-y-2">
              <li><strong>Rileva sfondo e rimozione:</strong> usa <em>Rimuovi sfondo</em> sulle immagini di prodotto per ottenere ritagli puliti.</li>
              <li><strong>Traduzioni rapide:</strong> duplica la pagina e usa <em>Traduci</em> per ottenere versioni multilingua coordinate.</li>
              <li><strong>Ridimensiona Magico:</strong> con <em>Ridimensiona</em> puoi adattare lo stesso design a formati diversi (post quadrato, story, copertina) senza ricominciare.</li>
            </ul>
            <p>Prova ad applicare almeno una di queste funzioni al tuo progetto di prova: vedrai quanto tempo puoi recuperare.</p>
          </>
        )
      }
    ]
  }
];

const CertificateView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="animate-fade-in text-center py-10 px-4">
      <Button variant="outline" onClick={onBack} className="mb-8 mx-auto">
        <ArrowLeft size={16} /> Torna al Corso
      </Button>
      
      <div className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl border-4 border-double border-violet-100 max-w-3xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-teal-400"></div>
        
        <div className="w-24 h-24 bg-yellow-50 text-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-yellow-100">
          <Award size={48} />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-2 font-serif">Certificato di Completamento</h2>
        <p className="text-gray-500 text-lg mb-8 uppercase tracking-widest">Canva Masterclass 101</p>
        
        <div className="my-8 py-8 border-t border-b border-gray-100">
          <p className="text-xl text-gray-700 italic">Rilasciato a</p>
          <p className="text-3xl font-bold text-violet-700 mt-2">Studente Appassionato</p>
        </div>
        
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Per aver completato con successo tutti i moduli formativi sulle basi del design e dell'intelligenza artificiale generativa.
        </p>
        
        <div className="flex justify-center">
          <button className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium">
            <Download size={18} /> Scarica PDF (Simulato)
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentLessonId, setCurrentLessonId] = useState<string>('l1-1');
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [showGenerator, setShowGenerator] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showCertificate, setShowCertificate] = useState(false);

  // Helper to find current lesson object
  const currentLesson = useMemo(() => {
    for (const module of COURSE_MODULES) {
      const lesson = module.lessons.find(l => l.id === currentLessonId);
      if (lesson) return lesson;
    }
    return COURSE_MODULES[0].lessons[0];
  }, [currentLessonId]);

  const totalLessonCount = COURSE_MODULES.reduce((acc, m) => acc + m.lessons.length, 0);
  const isCourseFinished = completedLessons.length === totalLessonCount;

  const handleNextLesson = () => {
    let foundCurrent = false;
    for (const module of COURSE_MODULES) {
      for (const lesson of module.lessons) {
        if (foundCurrent) {
          setCurrentLessonId(lesson.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        if (lesson.id === currentLessonId) {
          foundCurrent = true;
        }
      }
    }
    // If we are here, we finished the last lesson
    if (isCourseFinished) {
      setShowCertificate(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const hasNextLesson = useMemo(() => {
     const flatLessons = COURSE_MODULES.flatMap(m => m.lessons);
     const currentIndex = flatLessons.findIndex(l => l.id === currentLessonId);
     return currentIndex < flatLessons.length - 1;
  }, [currentLessonId]);

  const toggleLessonCompletion = () => {
    if (!completedLessons.includes(currentLessonId)) {
      const newCompleted = [...completedLessons, currentLessonId];
      setCompletedLessons(newCompleted);
      
      // Optional: Auto advance could be annoying, let user click "Next"
      // But check for full completion
      if (newCompleted.length === totalLessonCount) {
        // Maybe show a toast or confetti?
      }
    }
  };

  const handleSelectLesson = (id: string) => {
    setCurrentLessonId(id);
    setShowGenerator(false);
    setShowCertificate(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleGenerator = (show: boolean) => {
    setShowGenerator(show);
    if (show) setShowCertificate(false);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-white">
      
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white border-b border-gray-100 z-30 px-4 py-3 flex items-center justify-between shadow-sm">
         <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-gray-600 hover:bg-gray-50 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <span className="font-bold text-gray-800">Canva 101</span>
         </div>
         {isCourseFinished && (
           <button 
             onClick={() => setShowCertificate(true)} 
             className="text-amber-500 p-2 bg-amber-50 rounded-full"
           >
             <Award size={20} />
           </button>
         )}
      </div>

      {/* Navigation Sidebar */}
      <CourseSidebar 
        modules={COURSE_MODULES}
        currentLessonId={currentLessonId}
        onSelectLesson={handleSelectLesson}
        completedLessons={completedLessons}
        showGenerator={showGenerator}
        onToggleGenerator={handleToggleGenerator}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 min-h-screen relative pt-16 md:pt-0">
        <div className="max-w-5xl mx-auto p-6 md:p-12">
          
          {showCertificate ? (
             <CertificateView onBack={() => setShowCertificate(false)} />
          ) : showGenerator ? (
            <div className="animate-fade-in">
              <div className="mb-8">
                 <h1 className="text-3xl font-bold text-gray-900 tracking-tight">AI Design Studio</h1>
                 <p className="text-gray-500 mt-2">Sperimenta con la generazione di immagini per arricchire i tuoi progetti.</p>
              </div>
              <ImageGenerator />
              
              <div className="mt-12 p-6 bg-indigo-50 rounded-xl border border-indigo-100 flex gap-4">
                <div className="text-indigo-600 shrink-0 mt-1">
                  <Share size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-indigo-900 mb-1">Consiglio Pro</h3>
                  <p className="text-indigo-800 text-sm leading-relaxed">
                    Quando generi immagini per Canva, pensa al layout finale. Se stai facendo una Story Instagram, usa il formato <strong>9:16</strong>. Se stai facendo una copertina YouTube, usa <strong>16:9</strong>.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
               {/* Breadcrumbs logic optional but nice */}
               {isCourseFinished && !showGenerator && (
                  <div className="mb-6 p-3 bg-green-50 border border-green-100 rounded-lg flex items-center justify-between">
                    <span className="text-sm text-green-800 font-medium flex items-center gap-2">
                       <Award size={16} /> Corso Completato!
                    </span>
                    <button 
                      onClick={() => setShowCertificate(true)}
                      className="text-xs font-bold text-green-700 hover:underline"
                    >
                      Vedi Certificato
                    </button>
                  </div>
               )}
               
               <LessonContent 
                 lesson={currentLesson}
                 onComplete={toggleLessonCompletion}
                 isCompleted={completedLessons.includes(currentLessonId)}
                 onNext={handleNextLesson}
                 hasNext={hasNextLesson || isCourseFinished}
               />
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;