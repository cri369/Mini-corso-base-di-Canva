import React, { useState, useEffect } from 'react';
import { generateImageWithGemini } from '../services/geminiService';
import { AspectRatio, ImageSize, GeneratedImage } from '../types';
import { Button } from './Button';
import { Image as ImageIcon, Download, Settings, AlertCircle, Wand2, History, Clock, Trash2 } from 'lucide-react';

export const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
  const [imageSize, setImageSize] = useState<ImageSize>(ImageSize.Size1K);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<GeneratedImage | null>(null);
  const [history, setHistory] = useState<GeneratedImage[]>([]);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    if (window.aistudio && window.aistudio.hasSelectedApiKey) {
      const has = await window.aistudio.hasSelectedApiKey();
      setHasKey(has);
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      try {
        await window.aistudio.openSelectKey();
        setHasKey(true);
        setError(null);
      } catch (e) {
        console.error("Error selecting key:", e);
        setError("Impossibile selezionare la chiave API.");
      }
    } else {
      setError("Funzionalità di selezione chiave API non disponibile in questo ambiente.");
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    if (!hasKey) {
      await handleSelectKey();
      if (!hasKey) return; 
    }

    setIsLoading(true);
    setError(null);

    try {
      const imageUrl = await generateImageWithGemini(prompt, aspectRatio, imageSize);
      
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt,
        aspectRatio,
        size: imageSize,
        timestamp: Date.now()
      };

      setGeneratedImage(newImage);
      setHistory(prev => [newImage, ...prev]);

    } catch (err: any) {
      if (err.message && err.message.includes("Requested entity was not found")) {
        setHasKey(false);
        setError("Chiave API non valida o scaduta. Seleziona nuovamente la chiave.");
      } else {
        setError("Si è verificato un errore durante la generazione. Riprova più tardi.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => setHistory([]);
  const selectFromHistory = (img: GeneratedImage) => {
    setGeneratedImage(img);
    setPrompt(img.prompt);
    setAspectRatio(img.aspectRatio);
    setImageSize(img.size);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasKey) {
    return (
      <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-lg border border-gray-100 text-center max-w-2xl mx-auto mt-10 animate-fade-in">
        <div className="w-20 h-20 bg-violet-50 text-violet-600 rounded-full flex items-center justify-center mb-6 animate-pop-in">
          <Settings size={40} />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Attivazione Studio AI</h3>
        <p className="text-gray-500 mb-8 max-w-md leading-relaxed">
          Per sbloccare il generatore <strong>Gemini 3 Pro</strong> e creare immagini in 4K, è necessario collegare una chiave API Google.
        </p>
        <Button onClick={handleSelectKey} variant="primary" className="px-8 py-3 text-lg shadow-xl shadow-violet-200">
          Connetti Chiave API
        </Button>
        <p className="mt-6 text-xs text-gray-400">
          Consulta la <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="text-violet-500 hover:text-violet-700 underline">documentazione ufficiale</a>.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-violet-50 via-white to-white flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="p-2.5 bg-white rounded-xl shadow-sm text-violet-600 border border-violet-100">
               <Wand2 size={24} />
             </div>
             <div>
              <h2 className="text-xl font-bold text-gray-900">Canva Magic Studio (Simulatore)</h2>
              <p className="text-xs text-gray-500 font-medium">Powered by Gemini 3 Pro</p>
             </div>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Prompt Creativo</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Esempio: Un astronauta che dipinge su una tela fluttuante nello spazio, stile cyberpunk vaporwave, luci al neon, 4k..."
                className="w-full p-4 rounded-xl border border-gray-200 focus:border-violet-500 focus:ring-4 focus:ring-violet-50 transition-all min-h-[140px] resize-none text-gray-700 placeholder-gray-400 text-base leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2 tracking-wider">Formato</label>
                <div className="relative">
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                    className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 appearance-none focus:ring-2 focus:ring-violet-200 outline-none text-gray-700 cursor-pointer transition-colors"
                  >
                    {Object.entries(AspectRatio).map(([key, value]) => (
                      <option key={key} value={value}>{value} ({key.replace(/([A-Z])/g, ' $1').trim()})</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400">
                    <Settings size={16} />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2 tracking-wider">Risoluzione</label>
                <div className="relative">
                  <select
                    value={imageSize}
                    onChange={(e) => setImageSize(e.target.value as ImageSize)}
                    className="w-full p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 appearance-none focus:ring-2 focus:ring-violet-200 outline-none text-gray-700 cursor-pointer transition-colors"
                  >
                     {Object.entries(ImageSize).map(([key, value]) => (
                      <option key={key} value={value}>{value}</option>
                    ))}
                  </select>
                   <div className="absolute right-3 top-3.5 pointer-events-none text-gray-400">
                    <Settings size={16} />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-sm flex items-start gap-3 animate-pop-in">
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            <Button 
              onClick={handleGenerate} 
              isLoading={isLoading} 
              className="w-full py-4 text-lg font-bold shadow-lg shadow-violet-200 hover:shadow-violet-300 transform active:scale-[0.98] transition-all"
              disabled={!prompt.trim()}
            >
              {isLoading ? 'Creazione in corso...' : 'Genera Immagine'}
            </Button>
          </div>

          {/* Preview Area */}
          <div className="lg:col-span-7 bg-slate-50 rounded-xl border border-gray-200 flex flex-col items-center justify-center min-h-[450px] p-4 relative overflow-hidden group">
            {/* Grid Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03]" 
                 style={{ backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>

            {generatedImage ? (
              <div className="relative w-full h-full flex items-center justify-center animate-pop-in z-10">
                 <img 
                   src={generatedImage.url} 
                   alt={generatedImage.prompt}
                   className="max-w-full max-h-[500px] object-contain rounded-lg shadow-2xl"
                 />
                 <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a 
                      href={generatedImage.url} 
                      download={`canva-gen-${Date.now()}.png`}
                      className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur text-gray-800 rounded-full shadow-lg hover:bg-white font-medium transition-all"
                    >
                      <Download size={18} /> Scarica
                    </a>
                 </div>
                 <div className="absolute bottom-4 left-4 bg-black/70 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-md">
                   {generatedImage.size} • {generatedImage.aspectRatio}
                 </div>
              </div>
            ) : (
              <div className="text-center text-gray-400 relative z-10 max-w-xs">
                <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6">
                   <ImageIcon size={32} className="text-gray-300" />
                </div>
                <h3 className="text-gray-900 font-semibold mb-2">Area di Anteprima</h3>
                <p className="text-sm">La tua creazione apparirà qui. Sperimenta con diversi stili e formati.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* History Section */}
      {history.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <History size={20} className="text-violet-500"/>
              Cronologia Recente
            </h3>
            <button 
              onClick={clearHistory}
              className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 px-2 py-1 rounded hover:bg-red-50 transition-colors"
            >
              <Trash2 size={14} /> Cancella tutto
            </button>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {history.map((img) => (
              <div 
                key={img.id}
                onClick={() => selectFromHistory(img)} 
                className={`group relative rounded-lg overflow-hidden border cursor-pointer transition-all hover:shadow-md ${generatedImage?.id === img.id ? 'ring-2 ring-violet-500 border-transparent' : 'border-gray-200 hover:border-violet-300'}`}
              >
                <div className="aspect-square bg-gray-100 relative">
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="p-2 bg-white">
                  <p className="text-[10px] text-gray-500 truncate flex items-center gap-1">
                    <Clock size={10} /> {new Date(img.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};