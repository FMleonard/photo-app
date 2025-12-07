import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, MapPin, Sparkles, Palette, Aperture, Copy, Smile, User, Globe, X, Save, ArrowRight, ArrowLeft } from 'lucide-react';

// --- CONSTANTS ---
const LOCATIONS = [
  "Luxury Hotel", "Tropical Beach", "Cyberpunk City", 
  "Deep Forest", "Pro Studio", "Mars Colony", 
  "Parisian Café", "Cozy Bedroom", "Deep Space"
];

const EXPRESSIONS = [
  "Seductive", "Laughing", "Serious", "Crying", "Winking",
  "Angry", "Surprised", "Bored", "Flirty", "Stoic"
];

const STYLES = [
  "Hyper-Realistic", "Oil Painting", "Anime / Manga", 
  "Vintage Film", "Polaroid", "Cyberpunk 3D"
];

export default function App() {
  // --- STATE ---
  const [step, setStep] = useState(1);
  const [clothing, setClothing] = useState("");
  const [location, setLocation] = useState<string | null>(null);
  const [expression, setExpression] = useState<string | null>(null);
  const [style, setStyle] = useState(STYLES[0]);
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  
  // Image Upload State
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- PERSISTENCE (Auto-Save) ---
  useEffect(() => {
    const savedData = localStorage.getItem('niepce-autosave-v3');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        if (parsed.clothing) setClothing(parsed.clothing);
        if (parsed.location) setLocation(parsed.location);
        if (parsed.expression) setExpression(parsed.expression);
        if (parsed.style) setStyle(parsed.style);
      } catch (e) {
        console.error("Save load error", e);
      }
    }
  }, []);

  useEffect(() => {
    const dataToSave = { clothing, location, expression, style };
    localStorage.setItem('niepce-autosave-v3', JSON.stringify(dataToSave));
  }, [clothing, location, expression, style]);

  // --- HANDLERS ---

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
       const url = URL.createObjectURL(file);
       setPreviewUrl(url);
    }
  };

  const triggerFilePicker = () => {
    fileInputRef.current?.click();
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDevelop = () => {
    const prompt = `**[TASK: UNIVERSAL STYLE TRANSFER]**
**INPUT ANALYSIS:**
- Analyze the attached reference image.
- Lock onto core identity features (Face structure / Object geometry / Key colors).
- Maintain 95% fidelity to the reference subject's identity.

**TRANSFORMATION PARAMETERS:**
- **Subject Appearance/Action:** ${clothing || "Maintain original attire but enhanced"}
- **Environment:** ${location || "Neutral Studio Background"}
- **Expression/Mood:** ${expression || "Neutral/Matching Context"}
- **Visual Style:** ${style}

**TECHNICAL INSTRUCTIONS:**
- Apply the "${style}" aesthetic to the lighting, texture, and composition.
- **OUTPUT:** A high-resolution image transforming the reference into the requested reality.`;

    setGeneratedPrompt(prompt);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // --- RENDER HELPERS ---
  const StepButton = ({ num, label, icon }: { num: number, label: string, icon: any }) => {
    const isActive = step === num;
    const isCompleted = step > num;
    return (
      <button 
        onClick={() => setStep(num)}
        className={`w-full flex items-center gap-4 text-left transition-all p-2 rounded-lg ${isActive ? 'bg-white/5' : 'hover:bg-white/5'}`}
      >
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${isActive ? 'bg-[#fa8072] border-[#fa8072] text-black shadow-[0_0_15px_rgba(250,128,114,0.4)]' : 'border-white/20 text-white bg-transparent'}`}>
          {isCompleted ? <div className="w-2 h-2 bg-white rounded-full" /> : icon}
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest font-semibold text-gray-400">{`STEP ${num}`}</span>
          <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-500'}`}>{label}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans selection:bg-[#fa8072] selection:text-black overflow-hidden relative">
      
      {/* GLOBAL STYLES FIX */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}</style>

      {/* BACKGROUND (Pointer events none ensures clicks go through) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-[#ff00ff] rounded-full mix-blend-screen filter blur-[120px] opacity-[0.08]"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-[#fa8072] rounded-full mix-blend-screen filter blur-[120px] opacity-[0.06]"></div>
      </div>

      <div className="relative z-10 flex h-screen max-w-7xl mx-auto p-4 md:p-8 gap-8">
        
        {/* SIDEBAR */}
        <aside className="hidden md:flex flex-col w-1/3 h-full justify-between py-8 pl-4 z-20">
          <div>
            <div className="flex items-center gap-3 mb-12">
              <Camera className="w-8 h-8 text-[#fa8072]" strokeWidth={1.5} />
              <div>
                <h1 className="text-3xl font-bold tracking-tighter">NIÉPCE</h1>
                <p className="text-[10px] text-[#fa8072] uppercase tracking-[0.3em]">Provisio Edition</p>
              </div>
            </div>
            <div className="space-y-4">
              <StepButton num={1} label="Input Reference" icon={<User size={18} />} />
              <StepButton num={2} label="Environment" icon={<Globe size={18} />} />
              <StepButton num={3} label="Expression" icon={<Smile size={18} />} />
              <StepButton num={4} label="Aesthetics" icon={<Palette size={18} />} />
            </div>
          </div>
          <div className="flex items-center gap-2 opacity-50 text-[10px] uppercase tracking-wider">
             <Save size={12} />
             <span>Auto-Save Active</span>
          </div>
        </aside>

        {/* MAIN CARD */}
        <main className="flex-1 h-full flex items-center justify-center z-30">
          <div className="w-full max-w-2xl bg-[#0f0f12]/90 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-y-auto max-h-[90vh]">
            
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[#fa8072] text-xs font-mono uppercase tracking-widest">Step {step} of 4</span>
                <span className="text-white/20 text-xs font-mono">NIÉPCE_AI_CORE</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-semibold text-white">
                {step === 1 && "Input Reference"}
                {step === 2 && "The Location"}
                {step === 3 && "Mood & Expression"}
                {step === 4 && "Final Polish"}
              </h2>
            </div>

            {/* --- STEP 1: UPLOAD --- */}
            {step === 1 && (
              <div className="space-y-6">
                <input type="file" ref={fileInputRef} onChange={handleFileSelect} className="hidden" accept="image/*" />
                
                <div 
                  onClick={triggerFilePicker}
                  onDragOver={onDragOver}
                  onDragLeave={onDragLeave}
                  onDrop={onDrop}
                  className={`border-2 border-dashed transition-all cursor-pointer group rounded-2xl h-64 flex flex-col items-center justify-center relative overflow-hidden ${
                    isDragging ? 'border-[#fa8072] bg-[#fa8072]/20 scale-105' : 
                    previewUrl ? 'border-[#fa8072] bg-black' : 
                    'border-white/10 bg-black/20 hover:border-[#fa8072]/50 hover:bg-[#fa8072]/5'
                  }`}
                >
                  {previewUrl ? (
                    <>
                      <img src={previewUrl} alt="Preview" className="w-full h-full object-contain opacity-80" />
                      <button 
                        onClick={clearImage} 
                        className="absolute top-4 right-4 bg-red-500/80 p-2 rounded-full hover:bg-red-500 text-white z-50 pointer-events-auto"
                      >
                        <X size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 mb-4 text-white/30 group-hover:text-[#fa8072] transition-colors" />
                      <p className="text-sm text-gray-400 font-medium group-hover:text-white">
                        {isDragging ? "Drop Here!" : "Drag & Drop or Click to Upload"}
                      </p>
                    </>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase tracking-wider ml-1">Transformation Goal</label>
                  <input type="text" value={clothing} onChange={(e) => setClothing(e.target.value)} placeholder="e.g. Cyberpunk armor, Business suit..." className="w-full bg-[#050508] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#fa8072] focus:ring-1 focus:ring-[#fa8072]/50 transition-all placeholder:text-gray-700" />
                </div>
                
                <button 
                  onClick={() => setStep(2)} 
                  className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-[#fa8072] hover:text-white transition-colors mt-2 flex items-center justify-center gap-2"
                >
                  Continue <ArrowRight size={18} />
                </button>
              </div>
            )}

            {/* --- STEP 2: LOCATION --- */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {LOCATIONS.map((loc) => (
                    <button 
                      key={loc} 
                      onClick={() => setLocation(loc)} 
                      className={`p-4 rounded-xl text-xs font-medium transition-all text-left border ${location === loc ? "bg-[#fa8072]/20 border-[#fa8072] text-white" : "bg-[#151518] border-transparent text-gray-400 hover:bg-[#1a1a1d] hover:text-white"}`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4 mt-8">
                  <button onClick={() => setStep(1)} className="flex-1 py-4 border border-white/10 rounded-xl text-gray-400 hover:text-white flex items-center justify-center gap-2"><ArrowLeft size={18}/> Back</button>
                  <button onClick={() => setStep(3)} className="flex-1 py-4 bg-white text-black font-bold rounded-xl hover:bg-[#fa8072] hover:text-white transition-colors flex items-center justify-center gap-2">Continue <ArrowRight size={18}/></button>
                </div>
              </div>
            )}

            {/* --- STEP 3: EXPRESSION (FIXED) --- */}
            {step === 3 && (
              <div className="space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {EXPRESSIONS.map((expr) => (
                    <button 
                      key={expr} 
                      onClick={() => setExpression(expr)} 
                      className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-2 border transition-all ${expression === expr ? "bg-[#ff00ff]/20 border-[#ff00ff] text-white" : "bg-[#151518] border-transparent text-gray-500 hover:border-white/20"}`}
                    >
                      <div className={`w-2 h-2 rounded-full ${expression === expr ? 'bg-[#ff00ff]' : 'bg-gray-700'}`} />
                      <span className="text-[10px] uppercase">{expr}</span>
                    </button>
                  ))}
                </div>
                
                {/* Z-INDEX BUMP FOR BUTTONS */}
                <div className="flex gap-4 mt-8 relative z-50">
                  <button 
                    onClick={() => setStep(2)} 
                    className="flex-1 py-4 border border-white/10 rounded-xl text-gray-400 hover:text-white flex items-center justify-center gap-2"
                  >
                    <ArrowLeft size={18}/> Back
                  </button>
                  
                  <button 
                    onClick={() => setStep(4)} 
                    className="flex-1 py-4 bg-white text-black font-bold rounded-xl hover:bg-[#fa8072] hover:text-white transition-colors flex items-center justify-center gap-2 shadow-lg"
                  >
                    Continue <ArrowRight size={18}/>
                  </button>
                </div>
              </div>
            )}

            {/* --- STEP 4: STYLE & DEVELOP --- */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase tracking-wider ml-1">Render Style</label>
                  <div className="grid grid-cols-2 gap-2">
                     {STYLES.map(s => (
                       <button 
                        key={s} 
                        onClick={() => setStyle(s)} 
                        className={`text-xs p-3 rounded-lg text-left border ${style === s ? 'border-[#fa8072] text-[#fa8072] bg-[#fa8072]/10' : 'border-white/5 text-gray-500'}`}
                       >
                         {s}
                       </button>
                     ))}
                  </div>
                </div>
                <div className="pt-4">
                   <button 
                    onClick={handleDevelop} 
                    className="w-full py-5 bg-gradient-to-r from-[#ff00ff] to-[#fa8072] text-black font-black text-lg tracking-[0.2em] rounded-xl shadow-[0_0_30px_rgba(255,0,255,0.4)] hover:shadow-[0_0_50px_rgba(255,0,255,0.6)] hover:scale-[1.01] transition-all active:scale-[0.98] uppercase flex items-center justify-center gap-3"
                  >
                    <Aperture className="animate-spin-slow" /> Generate Ultra-Prompt
                  </button>
                </div>
                
                {generatedPrompt && (
                  <div className="bg-black/80 border border-white/10 rounded-xl overflow-hidden mt-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="bg-[#121212] px-4 py-2 flex items-center justify-between border-b border-white/5">
                      <span className="text-[10px] font-mono text-[#fa8072]">ULTRA_PROMPT.TXT</span>
                      <button onClick={copyToClipboard} className="text-[10px] text-gray-400 hover:text-white flex items-center gap-1">
                        {isCopied ? "COPIED" : <><Copy size={10} /> COPY</>}
                      </button>
                    </div>
                    <textarea 
                      readOnly 
                      value={generatedPrompt} 
                      className="w-full bg-transparent text-[#fa8072] font-mono text-xs p-4 focus:outline-none resize-none h-48" 
                    />
                  </div>
                )}
                
                <div className="flex gap-4 mt-2">
                  <button onClick={() => setStep(3)} className="w-full py-3 text-xs text-gray-500 hover:text-white">Back to Expression</button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}