import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dna, 
  Activity, 
  Brain, 
  Users, 
  Leaf, 
  Wallet, 
  Hourglass, 
  Zap, 
  ChevronRight, 
  CheckCircle,
  Hexagon,
  ArrowRight,
  Sparkles,
  Bot,
  Terminal as TerminalIcon,
  Loader2,
  ShieldCheck,
  Hash,
  Download,
  Share2,
  Facebook
} from 'lucide-react';

// --- CONFIGURATION ---
const GOOGLE_SHEET_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyAAZQn1a0SpmilDfEzniFyl47fiPh_sjb3zF-cPxkMV_sKkNYx4yDAWYXZU6GMHhb-/exec"; 

const DOMAINS = [
  { id: 'fitness', label: 'Fitness', icon: Activity, active: true },
  { id: 'nutrition', label: 'Nutrition', icon: Leaf, active: true },
  { id: 'mental', label: 'Recovery', icon: Brain, active: true },
  { id: 'finance', label: 'Finance', icon: Wallet, active: false },
  { id: 'longevity', label: 'Longevity', icon: Hourglass, active: false },
  { id: 'purpose', label: 'Purpose', icon: Zap, active: false },
  { id: 'environmental', label: 'Environment', icon: Leaf, active: false },
  { id: 'community', label: 'Community', icon: Users, active: true },
];

const SURVEY_QUESTIONS = [
  {
    id: 'fitness_level',
    domain: 'Fitness',
    type: 'choice',
    question: "How would you rate your current physical performance vs. your potential?",
    options: ["Running on Empty", "Maintenance Mode", "Peaking", "Autonomous & Optimized"]
  },
  {
    id: 'nutrition_habit',
    domain: 'Nutrition',
    type: 'choice',
    question: "What fuels your biological engine currently?",
    options: ["Standard Diet", "Conscious Eating", "Data-Driven/Macros", "Bio-Individual Protocol"]
  },
  {
    id: 'mental_state',
    domain: 'Recovery',
    type: 'choice',
    question: "How recovered from your day do you feel each morning?",
    options: [
      "Not at all - Brain fog & fatigue.",
      "Slightly - Need caffeine to function.",
      "Mostly - Ready after a warm-up.",
      "Fully - 100% Battery. Peak State."
    ]
  },
  {
    id: 'incentive_alignment',
    domain: 'Incentives',
    type: 'choice',
    question: "How aligned are your life incentives with getting healthy?",
    options: [
      "Misaligned - Society pays me to be unhealthy.",
      "Neutral - It relies entirely on willpower.",
      "Aligned - My environment supports it.",
      "Synergistic - Health is my wealth engine."
    ]
  },
  {
    id: 'open_feedback',
    domain: 'Future Self',
    type: 'input',
    question: "Define your outcomes.",
    fields: [
      { id: 'outcomes_2026', label: "Most important health outcome for 2026?", placeholder: "e.g., Reversing biological age..." },
      { id: 'blockers', label: "What is stopping you the most?", placeholder: "e.g., Time, Energy, Confusion..." },
      { id: 'commitment', label: "Commitment Scale (1-10)", type: "number", placeholder: "10" },
      { id: 'priority_domains', label: "Which 4 Domains are most important to you right now? (Select 4)", type: "domain_select", max: 4 }
    ]
  }
];

// --- HELPER COMPONENTS ---

const PixelTransition = ({ onMiddle, onComplete }) => {
  const cols = 12; 
  const rows = 12;
  const total = cols * rows;
  const originRow = 8;
  const originCol = 6;
  const [phase, setPhase] = useState('in');

  useEffect(() => {
    const middleTimer = setTimeout(() => { onMiddle(); setPhase('out'); }, 1200);
    const endTimer = setTimeout(() => { onComplete(); }, 2400); 
    return () => { clearTimeout(middleTimer); clearTimeout(endTimer); };
  }, [onMiddle, onComplete]);

  return (
    <div className="fixed inset-0 z-[100] grid grid-cols-12 grid-rows-12 pointer-events-none">
      {Array.from({ length: total }).map((_, i) => {
        const row = Math.floor(i / cols);
        const col = i % cols;
        const dist = Math.sqrt(Math.pow(row - originRow, 2) + Math.pow(col - originCol, 2));
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.1 }}
            animate={phase === 'in' ? { opacity: 1, scale: 1.05 } : { opacity: 0, scale: 0.1 }}
            transition={{ duration: 0.6, delay: dist * 0.06, ease: [0.33, 1, 0.68, 1] }}
            className="bg-slate-950 border border-cyan-900/20 w-full h-full relative"
          >
             <div className="absolute inset-1 bg-cyan-950/30"></div>
          </motion.div>
        );
      })}
    </div>
  );
};

const TerminalSequence = ({ onComplete }) => {
  const [lines, setLines] = useState(["> Initializing ASCEND8 Protocol..."]);
  const scrollRef = useRef(null);

  useEffect(() => {
    const sequence = [
      { text: "> Initializing Vitality Proofs...", delay: 800 },
      { text: "> Connection established: Secure.", delay: 1600 },
      { text: "> Installing domains...", delay: 2400 },
    ];
    DOMAINS.forEach((d, i) => {
      sequence.push({ text: `  [+] Installing module: ${d.label.toUpperCase()}`, delay: 3000 + (i * 200) });
    });
    sequence.push({ text: "> SYSTEM READY. Awaiting user input.", delay: 3000 + (DOMAINS.length * 200) + 500 });

    let timeouts = [];
    sequence.forEach(({ text, delay }) => {
      timeouts.push(setTimeout(() => {
        setLines(prev => [...prev, text]);
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }, delay));
    });
    timeouts.push(setTimeout(() => onComplete(), 3000 + (DOMAINS.length * 200) + 1500));
    return () => timeouts.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20, height: 0 }}
      animate={{ opacity: 1, y: 0, height: 'auto' }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full max-w-md mx-auto bg-slate-950 border border-cyan-500/30 rounded-lg overflow-hidden font-mono text-xs md:text-sm shadow-[0_0_30px_rgba(6,182,212,0.15)] mb-8"
    >
      <div className="bg-slate-900/80 px-4 py-2 flex items-center gap-2 border-b border-cyan-500/20">
        <TerminalIcon size={14} className="text-cyan-500" />
        <span className="text-slate-400">root@ascend8:~/setup</span>
      </div>
      <div ref={scrollRef} className="p-4 h-48 overflow-y-auto text-left space-y-1 text-cyan-400/90">
        {lines.map((line, i) => <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>{line}</motion.div>)}
        <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2 h-4 bg-cyan-500 inline-block align-middle ml-1" />
      </div>
    </motion.div>
  );
};

const RippleBackground = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden pointer-events-none z-0">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.8, borderWidth: "1px" }}
          animate={{ opacity: [0, 0.3, 0], scale: [0.8, 2.5], borderWidth: ["1px", "4px"] }}
          transition={{ duration: 8, repeat: Infinity, delay: i * 1.5, ease: "linear" }}
          className="absolute rounded-full border border-cyan-500/20 w-[400px] h-[400px]"
          style={{ filter: 'blur(2px)' }}
        />
      ))}
      <div className="absolute inset-0 bg-slate-950/80 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900/10 via-slate-950/80 to-slate-950"></div>
    </div>
  );
};

// Custom Hook for Radius Calculation
const useOrbitRadius = () => {
  const [radius, setRadius] = useState(170);
  useEffect(() => {
    const updateRadius = () => { if (typeof window !== 'undefined') setRadius(window.innerWidth < 768 ? 170 : 300); };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);
  return radius;
};

// Custom Hook for Responsive Button Sizing
const useResponsiveButton = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => { if (typeof window !== 'undefined') setIsMobile(window.innerWidth < 768); };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  return {
    idleWidth: isMobile ? "130px" : "160px",
    hoverWidth: isMobile ? "260px" : "320px",
    height: isMobile ? "48px" : "60px",
    fontSize: isMobile ? "text-xs" : "text-sm",
    initiateText: isMobile ? "< initiate >" : "< initiate >"
  };
};

const OrbitingDomains = () => {
  const radius = useOrbitRadius(); 
  return (
    <div className="absolute top-[280px] md:top-[350px] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} className="relative w-[10px] h-[10px] flex items-center justify-center">
        {DOMAINS.map((domain, index) => {
          const angle = (index / DOMAINS.length) * 360;
          return (
            <motion.div
              key={domain.id}
              className="absolute top-0 left-0 flex items-center justify-center"
              style={{
                transform: `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`, 
                width: '100px', height: '100px', marginLeft: '-50px', marginTop: '-50px',
              }}
            >
               <motion.div animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} className="group relative pointer-events-auto">
                 <div className="flex flex-col items-center justify-center w-20 h-24 md:w-24 md:h-28 p-2 rounded-xl border border-white/5 bg-slate-900/40 backdrop-blur-md shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] hover:border-cyan-500/40 hover:bg-slate-800/60 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] transition-all duration-300">
                   <div className="mb-1 md:mb-2 p-1.5 md:p-2 rounded-full bg-cyan-500/5 text-cyan-400 group-hover:text-cyan-300 group-hover:bg-cyan-500/10 group-hover:scale-110 transition-all duration-300">
                     <domain.icon size={18} strokeWidth={1.5} className="md:w-5 md:h-5" />
                   </div>
                   <span className="text-[8px] md:text-[9px] font-mono text-slate-400 uppercase tracking-widest text-center group-hover:text-cyan-200 transition-colors leading-tight">{domain.label}</span>
                   <div className="w-6 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent mt-2 md:mt-3 group-hover:via-cyan-400/50 transition-all"></div>
                 </div>
               </motion.div>
            </motion.div>
          );
        })}
        <div className="absolute rounded-full border border-dashed border-cyan-500/10" style={{ width: radius * 2, height: radius * 2 }} />
      </motion.div>
    </div>
  );
};

const CountdownTimer = () => {
  const calculateTimeLeft = () => {
    const difference = +new Date("2026-01-01") - +new Date();
    let timeLeft = {};
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  useEffect(() => {
    const timer = setTimeout(() => { setTimeLeft(calculateTimeLeft()); }, 1000);
    return () => clearTimeout(timer);
  });
  return (
    <div className="flex gap-4 md:gap-8 justify-center text-cyan-500/70 font-mono text-xs md:text-sm">
      {Object.keys(timeLeft).map((interval) => (
        <div key={interval} className="flex flex-col items-center">
          <span className="text-lg md:text-xl font-bold text-white/90 tabular-nums">
            {timeLeft[interval] !== undefined ? timeLeft[interval].toString().padStart(2, '0') : '00'}
          </span>
          <span className="text-[8px] uppercase tracking-widest opacity-60">{interval}</span>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [step, setStep] = useState('landing');
  const [landingPhase, setLandingPhase] = useState('initial');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [surveyData, setSurveyData] = useState({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isGeneratingHabit, setIsGeneratingHabit] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [fakeHash, setFakeHash] = useState('');
  
  // Ref for the card we want to capture
  const cardRef = useRef(null);
  
  // Open answer state
  const [openAnswers, setOpenAnswers] = useState({});

  const btnConfig = useResponsiveButton();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
      if (step === 'success') {
          // Generate fake hash
          const hash = "0x" + Array.from({length: 40}, () => "0123456789ABCDEF"[Math.floor(Math.random() * 16)]).join("");
          setFakeHash(hash);
      }
  }, [step]);

  const initiateProtocol = () => setLandingPhase('terminal');
  const onTerminalComplete = () => setLandingPhase('capture');

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email.includes('@') && firstName && lastName) setIsTransitioning(true);
  };

  const onTransitionMiddle = () => setStep('survey');
  const onTransitionComplete = () => setIsTransitioning(false);

  // Handle standard choice selection
  const handleChoiceAnswer = (answer) => {
    const currentQ = SURVEY_QUESTIONS[currentQuestionIndex];
    const newData = { ...surveyData, [currentQ.id]: answer };
    setSurveyData(newData);
    advanceSurvey(newData);
  };

  // Handle multi-input submission
  const handleInputSubmit = (e) => {
    e.preventDefault();
    const currentQ = SURVEY_QUESTIONS[currentQuestionIndex];
    // Merge open answers into survey data
    const newData = { ...surveyData, ...openAnswers };
    setSurveyData(newData);
    advanceSurvey(newData);
  };

  const handleDomainSelect = (domainId) => {
    const currentSelected = openAnswers['priority_domains'] || [];
    let newSelected;
    
    if (currentSelected.includes(domainId)) {
        newSelected = currentSelected.filter(id => id !== domainId);
    } else {
        if (currentSelected.length >= 4) return; // Max 4
        newSelected = [...currentSelected, domainId];
    }
    
    setOpenAnswers(prev => ({ ...prev, 'priority_domains': newSelected }));
  };

  const advanceSurvey = (dataSoFar) => {
    if (currentQuestionIndex < SURVEY_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      submitData(dataSoFar);
    }
  };

  const submitData = async (finalData) => {
    setStep('minting');
    setSurveyData(finalData);

    const payload = {
      firstName,
      lastName,
      email,
      ...finalData,
      timestamp: new Date().toISOString(),
      cohort: 'Cohort 1'
    };
    console.log("Submitting Payload to Sheet:", payload);

    const sheetPromise = (async () => {
        if (GOOGLE_SHEET_SCRIPT_URL && GOOGLE_SHEET_SCRIPT_URL !== "PASTE_YOUR_WEB_APP_URL_HERE") {
            try {
                await fetch(GOOGLE_SHEET_SCRIPT_URL, {
                    method: 'POST',
                    mode: 'no-cors',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
            } catch (err) { console.error("Sheet Error", err); }
        }
    })();

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    setStep('success');
  };

  const handleSaveCard = () => {
    // Only works if html2canvas is loaded
    if (!window.html2canvas) {
      // Dynamic load fallback
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      script.async = true;
      script.onload = () => captureCard();
      document.body.appendChild(script);
    } else {
      captureCard();
    }
  };

  const captureCard = () => {
    if (!cardRef.current) return;
    
    // Use onclone to flatten transforms before capture
    window.html2canvas(cardRef.current, {
        backgroundColor: '#020617',
        scale: 3, 
        useCORS: true, 
        logging: false,
        onclone: (clonedDoc) => {
            // Find the 3D element in the clone and strip its transform to ensure it renders flat
            const motionDiv = clonedDoc.querySelector('.perspective-1000 > div');
            if (motionDiv) {
                motionDiv.style.transform = 'none';
            }
        }
    }).then(canvas => {
        canvas.toBlob((blob) => {
            if (!blob) {
                console.error("Canvas is empty");
                return;
            }
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = `Ascend8_Confirmation_${firstName || 'User'}.jpg`;
            link.href = url;
            document.body.appendChild(link); 
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 'image/jpeg', 0.95);
    }).catch(err => console.error("Capture failed:", err));
  };

  const handleShareX = () => {
    const text = "I'm on the ASCEND8 waitlist! The team is building the future of health. Join me in the cohort:001 :";
    const url = "ascend8.vercel.app";
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const handleShareFB = () => {
    const url = "ascend8.vercel.app";
    // Facebook sharer primarily uses the URL. Quote/Text is often deprecated or limited, but we pass it just in case.
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
  };

  const currentQ = SURVEY_QUESTIONS[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-500 selection:text-black relative flex flex-col">
      
      {/* TRANSITION OVERLAY */}
      {isTransitioning && <PixelTransition onMiddle={onTransitionMiddle} onComplete={onTransitionComplete} />}

      {/* --- AMBIENT BACKGROUND --- */}
      <RippleBackground />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none z-0"></div>

      {/* --- HEADER --- */}
      <header className="relative z-50 flex justify-between items-center px-4 md:px-6 py-4 md:py-6 max-w-7xl mx-auto w-full shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-lg md:text-xl font-bold tracking-widest uppercase">Ascend<span className="text-cyan-400">8</span></span>
        </div>
        <div className="text-[10px] md:text-xs font-mono text-cyan-500 border border-cyan-500/30 px-3 py-1 rounded-full bg-cyan-950/30 backdrop-blur-md">
          PROTOCOL: BETA
        </div>
      </header>

      {/* --- MAIN CONTENT SWITCHER --- */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-start w-full px-4 pt-24 md:pt-32 pb-20">
        <AnimatePresence mode="wait">
          
          {/* STAGE 1: LANDING */}
          {step === 'landing' && (
            <div className="relative w-full flex flex-col items-center">
              <OrbitingDomains />

              <motion.div 
                key="landing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, filter: "blur(10px)" }}
                className="relative w-full flex flex-col items-center z-10"
              >
                <div className="pointer-events-auto max-w-4xl w-full text-center px-4 flex flex-col items-center">
                    
                    <div className="mb-3 md:mb-4 flex justify-center">
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 text-xs font-mono tracking-wider">
                        <Sparkles size={12} />
                        <span>LAUNCHING 2026</span>
                      </div>
                    </div>

                    <h1 className="flex flex-col gap-1 md:gap-2 font-black tracking-tighter mb-4 md:mb-6 drop-shadow-2xl">
                        <span className="text-sm md:text-3xl text-slate-400 font-light tracking-[0.2em] uppercase">The Future of Health is</span>
                        <span className="text-4xl md:text-8xl lg:text-9xl bg-clip-text text-transparent bg-gradient-to-b from-white via-cyan-100 to-slate-600">AUTONOMOUS</span>
                    </h1>
                    
                    <div className="text-sm md:text-lg text-slate-400 max-w-xl mx-auto mb-6 md:mb-8 leading-relaxed font-light px-4">
                      <p>Health shouldn't be siloed. Each domain of life deserves proactive & intelligent health-first systems.</p>
                      <p className="mt-4 text-cyan-500 font-mono text-xs uppercase tracking-widest">Now reviewing applicants for cohort:001</p>
                    </div>

                    {landingPhase !== 'capture' && (
                      <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-8">
                         <CountdownTimer />
                      </motion.div>
                    )}

                    <div className="min-h-[80px] md:min-h-[100px] flex flex-col justify-center items-center w-full">
                      <AnimatePresence mode="wait">
                        
                        {landingPhase === 'initial' && (
                          <motion.div key="init-btn" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }}>
                             <motion.button
                                onClick={initiateProtocol}
                                initial="idle"
                                whileHover="hover"
                                className="group relative flex items-center justify-center overflow-hidden rounded-full border border-cyan-500/50 bg-slate-950/80 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                                variants={{
                                  idle: { width: btnConfig.idleWidth, height: btnConfig.height },
                                  hover: { width: btnConfig.hoverWidth, height: btnConfig.height, borderColor: "rgba(6,182,212,1)", backgroundColor: "rgba(6,182,212,0.1)" }
                                }}
                                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                              >
                                <motion.div variants={{ idle: { opacity: 1, display: "flex" }, hover: { opacity: 0, display: "none" } }} className="absolute inset-0 flex items-center justify-center">
                                  <span className={`font-mono text-cyan-400 tracking-widest animate-pulse ${btnConfig.fontSize}`}>{btnConfig.initiateText}</span>
                                </motion.div>
                                <motion.div variants={{ idle: { opacity: 0, display: "none" }, hover: { opacity: 1, display: "flex" } }} className="absolute inset-0 flex items-center justify-center gap-2 md:gap-3 whitespace-nowrap px-4 md:px-6">
                                  <Zap size={16} className="text-cyan-400 fill-cyan-400/20 md:w-5 md:h-5" />
                                  <span className={`font-mono text-cyan-100 uppercase tracking-widest font-bold ${btnConfig.fontSize}`}>initiate ASCEND8 protocol</span>
                                </motion.div>
                              </motion.button>
                          </motion.div>
                        )}

                        {landingPhase === 'terminal' && <TerminalSequence onComplete={onTerminalComplete} />}

                        {landingPhase === 'capture' && (
                          <motion.div
                            key="capture-card"
                            initial={{ rotateX: 90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                            className="bg-slate-900/60 backdrop-blur-xl border border-cyan-500/30 rounded-2xl p-5 md:p-6 max-w-sm w-full shadow-2xl relative"
                          >
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">cohort:001</div>
                             <h3 className="text-lg md:text-xl font-bold text-white mb-2 uppercase">A NEW SYSTEM FOR YOU(TH)</h3>
                             <p className="text-slate-400 text-xs md:text-sm mb-4 leading-relaxed">Proactive. Incentive-aligned. Intelligent.<br/>Applications open.</p>
                             <form onSubmit={handleEmailSubmit} className="flex flex-col gap-3">
                                <div className="flex gap-3">
                                    <input type="text" placeholder="First Name" className="w-1/2 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" required value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                                    <input type="text" placeholder="Last Name" className="w-1/2 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" required value={lastName} onChange={(e) => setLastName(e.target.value)} />
                                </div>
                                <div className="flex">
                                    <input type="email" placeholder="Enter your email address..." className="flex-1 bg-slate-950 border border-slate-700 border-r-0 rounded-l-lg px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" required value={email} onChange={(e) => setEmail(e.target.value)} />
                                    <button type="submit" className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold px-6 py-2.5 rounded-r-lg transition-all shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center whitespace-nowrap gap-2">Apply</button>
                                </div>
                             </form>
                          </motion.div>
                        )}

                      </AnimatePresence>
                    </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* STAGE 2: SURVEY */}
          {step === 'survey' && (
            <motion.div 
              key="survey"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-2xl mx-auto flex flex-col justify-center min-h-[60vh]"
            >
              <div className="mb-4 md:mb-8 flex justify-between items-end shrink-0">
                <div>
                  <h3 className="text-cyan-400 text-xs md:text-sm font-mono mb-1 md:mb-2">INITIALIZING PROFILE...</h3>
                  <h2 className="text-2xl md:text-3xl font-bold">Domain: {currentQ.domain}</h2>
                </div>
                <span className="text-slate-500 font-mono text-xs md:text-sm">0{currentQuestionIndex + 1} / 0{SURVEY_QUESTIONS.length}</span>
              </div>

              <div className="w-full h-1 bg-slate-900 rounded-full mb-6 md:mb-8 overflow-hidden shrink-0">
                <motion.div initial={{ width: 0 }} animate={{ width: `${((currentQuestionIndex + 1) / SURVEY_QUESTIONS.length) * 100}%` }} className="h-full bg-cyan-500" />
              </div>

              <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col">
                <h3 className="text-lg md:text-xl mb-6 font-light leading-relaxed text-slate-200">
                  {currentQ.question}
                </h3>

                {currentQ.type === 'choice' && (
                  <div className="grid grid-cols-1 gap-3 md:gap-4">
                    {currentQ.options.map((option, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleChoiceAnswer(option)}
                        className="group flex items-center justify-between p-4 md:p-5 rounded-xl border border-slate-700 hover:border-cyan-500/50 bg-slate-950/50 hover:bg-cyan-950/20 transition-all text-left"
                      >
                        <span className="text-sm md:text-base text-slate-300 group-hover:text-white transition-colors">{option}</span>
                        <ChevronRight className="text-slate-700 group-hover:text-cyan-400 transition-colors opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </div>
                )}

                {currentQ.type === 'input' && (
                  <form onSubmit={handleInputSubmit} className="flex flex-col gap-4">
                    {currentQ.fields.map((field) => (
                      <div key={field.id} className="flex flex-col gap-2">
                        <label className="text-xs text-cyan-500 font-mono uppercase">{field.label}</label>
                        {field.type === 'number' ? (
                           <div className="flex items-center gap-4">
                              <input 
                                type="range" 
                                min="1" max="10" 
                                className="flex-1 accent-cyan-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                                value={openAnswers[field.id] || 5}
                                onChange={(e) => setOpenAnswers(prev => ({ ...prev, [field.id]: e.target.value }))}
                                style={{ background: `linear-gradient(to right, #06b6d4 ${((openAnswers[field.id] || 5) - 1) / 9 * 100}%, #1e293b ${((openAnswers[field.id] || 5) - 1) / 9 * 100}%)` }}
                              />
                              <span className="text-xl font-bold w-8 text-center text-white">{openAnswers[field.id] || 5}</span>
                           </div>
                        ) : field.type === 'domain_select' ? (
                            <div className="grid grid-cols-4 gap-2">
                                {DOMAINS.map((domain) => {
                                    const isSelected = (openAnswers['priority_domains'] || []).includes(domain.id);
                                    return (
                                        <button
                                            key={domain.id}
                                            type="button"
                                            onClick={() => handleDomainSelect(domain.id)}
                                            className={`
                                                flex flex-col items-center justify-center p-2 rounded-lg border transition-all
                                                ${isSelected 
                                                    ? 'border-cyan-500 bg-cyan-950/60 shadow-[0_0_10px_rgba(6,182,212,0.4)]' 
                                                    : 'border-slate-700 bg-slate-900/50 opacity-60 hover:opacity-100 hover:border-cyan-500/30'
                                                }
                                            `}
                                        >
                                            <domain.icon size={20} className={isSelected ? 'text-cyan-400' : 'text-slate-400'} />
                                            <span className="text-[9px] mt-1 font-mono uppercase text-center leading-tight">{domain.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                          <textarea 
                            rows={field.id === 'outcomes_2026' ? 3 : 2}
                            placeholder={field.placeholder}
                            className="w-full bg-slate-950/80 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-cyan-500 resize-none transition-colors"
                            value={openAnswers[field.id] || ''}
                            onChange={(e) => setOpenAnswers(prev => ({ ...prev, [field.id]: e.target.value }))}
                            required={field.type !== 'domain_select'} 
                          />
                        )}
                      </div>
                    ))}
                    <button type="submit" className="mt-4 bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]">
                      Submit Proof
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          )}

          {/* STAGE 3: MINTING (LOADING) */}
          {step === 'minting' && (
            <motion.div 
              key="minting"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-center relative z-20 min-h-[60vh]"
            >
               {/* 3D Cube Spinner CSS simulation */}
              <div className="relative w-32 h-32 mb-8 perspective-1000">
                <motion.div 
                   animate={{ rotateX: 360, rotateY: 360 }}
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                   className="w-full h-full border-2 border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.5)] flex items-center justify-center"
                   style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="w-16 h-16 bg-cyan-400/20 backdrop-blur-sm"></div>
                </motion.div>
              </div>
              
              <h2 className="text-2xl font-bold mb-2">Analyzing Proof of Vitality...</h2>
              <p className="text-slate-400 font-mono text-sm animate-pulse">OPTIMIZING PROTOCOL</p>
            </motion.div>
          )}

          {/* STAGE 4: SUCCESS / NFT */}
          {step === 'success' && (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-lg w-full text-center relative z-20 min-h-[60vh] flex flex-col justify-center"
            >
              {/* THE 3D ENGRAVED CARD */}
              <div ref={cardRef} className="perspective-1000 mb-8 group bg-slate-950 p-2 rounded-3xl"> 
                {/* Wrapped in a stable div for capture consistency */}
                <motion.div 
                  initial={{ rotateY: 180 }}
                  animate={{ rotateY: 0 }}
                  transition={{ type: "spring", stiffness: 50, damping: 20, delay: 0.2 }}
                  className="relative w-full aspect-[3/4] rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 border border-slate-600/50 shadow-[0_0_50px_rgba(6,182,212,0.2),inset_0_0_20px_rgba(0,0,0,0.8)] p-8 flex flex-col items-center justify-between overflow-hidden"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Glowing Edge Beams */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-cyan-500/20 blur-[2px] z-20"></div>
                  <div className="absolute inset-0 rounded-2xl border border-cyan-400/10 opacity-50 z-20"></div>

                  {/* Liquid Metal Texture Overlay */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,_rgba(255,255,255,0.1),_transparent_60%)] z-10 pointer-events-none mix-blend-overlay"></div>

                  
                  {/* Card Content Top */}
                  <div className="w-full flex justify-between items-start z-30">
                    <Hexagon className="text-cyan-500 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" size={32} />
                    <div className="text-right">
                       <div className="text-[10px] font-mono text-cyan-500 tracking-widest">LIMITED EDITION</div>
                       <div className="text-[8px] font-mono text-slate-500">SERIES: GENESIS</div>
                    </div>
                  </div>

                  {/* Engraved ASCEND8 Title */}
                  <div className="z-30 w-full text-center mt-8">
                     <h3 className="text-4xl font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-b from-slate-200 to-slate-600 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]" style={{ textShadow: '-1px -1px 0 rgba(255,255,255,0.1)' }}>
                       ASCEND8
                     </h3>
                  </div>

                  {/* Main Data Block */}
                  <div className="w-full z-30 flex-1 flex flex-col justify-center gap-6 mt-4">
                     <div className="text-center">
                        <div className="text-xs text-cyan-500/60 font-mono mb-1 uppercase tracking-widest">Identity Verified</div>
                        <div className="text-xl text-white font-bold tracking-wide drop-shadow-md">
                           {firstName} {lastName}
                        </div>
                     </div>

                     <div className="text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                           <ShieldCheck size={12} /> Proof of Vitality Submitted
                        </div>
                     </div>

                     {/* Fake Hash */}
                     <div className="text-center">
                        <div className="text-[8px] text-slate-500 font-mono mb-1 uppercase">Block Hash</div>
                        <div className="font-mono text-[9px] text-slate-400 break-all leading-tight opacity-70">
                           {fakeHash || "Generating Hash..."}
                        </div>
                     </div>
                  </div>

                  {/* Footer Message */}
                  <div className="w-full z-30 pt-6 border-t border-slate-700/50">
                     <p className="text-cyan-400 text-[10px] font-mono tracking-[0.2em] text-center font-bold">
                        WAITLIST ENTRY RECORDED SUCCESSFULLY
                     </p>
                  </div>
                </motion.div>
              </div>

              {/* SAVE BUTTON */}
              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 mb-6 w-full">
                 <button 
                   onClick={handleSaveCard}
                   className="w-full flex items-center justify-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors py-2"
                 >
                    <Download size={16} /> SAVE WAITLIST CONFIRMATION
                 </button>
              </div>

              <div className="flex gap-4 justify-center">
                {/* SHARE ON X */}
                <button 
                   onClick={handleShareX}
                   className="text-slate-500 hover:text-white transition-colors text-xs font-mono flex items-center gap-2"
                >
                   <Share2 size={12} /> SHARE ON X
                </button>

                {/* SHARE ON FACEBOOK */}
                <button 
                   onClick={handleShareFB}
                   className="text-slate-500 hover:text-white transition-colors text-xs font-mono flex items-center gap-2"
                >
                   <Facebook size={12} /> SHARE ON FACEBOOK
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
      
      {/* FOOTER */}
      <footer className="relative z-10 py-8 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Ascend8. Health First Living.</p>
      </footer>
    </div>
  );
}