import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Clapperboard, 
  Tv, 
  X, 
  RotateCw, 
  Download, 
  LogIn, 
  ArrowRight,
  Info,
  Check,
  Share2
} from 'lucide-react';
import logo from '@/assets/logo.png';

interface StreamLink {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  icon: React.ComponentType<any>;
}

export default function App() {
  const [activeStream, setActiveStream] = useState<StreamLink | null>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [copied, setCopied] = useState(false);
  
  // PWA Install Prompt State
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Detect PWA mode
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
    ) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
      if (isIOS) {
        setShowIOSInstructions(true);
      } else {
        alert('Para baixar o aplicativo Viva TV:\n\n1. Clique no menu de opções do seu navegador (três pontos ou botão de compartilhar).\n2. Selecione "Adicionar à tela inicial" ou "Instalar aplicativo".');
      }
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const reloadIframe = () => {
    setIframeKey(prev => prev + 1);
  };

  const links: StreamLink[] = [
    {
      id: 'jogos',
      title: 'JOGOS DO DIA',
      subtitle: 'Assista aos jogos ao vivo',
      url: 'https://apk.futemais.net/app2/',
      icon: Trophy
    },
    {
      id: 'tv-filmes',
      title: 'TV, FILMES E SÉRIES',
      subtitle: 'Filmes e séries grátis',
      url: 'https://redecanais.ee/',
      icon: Clapperboard
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#000000] text-white flex flex-col items-center justify-between overflow-hidden font-sans select-none">
      
      {/* Background Subtle Gradient Glow (Clean, Professional, not over-saturated) */}
      <div className="absolute top-0 inset-x-0 h-full pointer-events-none overflow-hidden">
        {/* Soft, dark purple-plum radial gradient centered near the top/middle */}
        <div 
          className="absolute top-[-25%] left-1/2 -translate-x-1/2 w-[180%] md:w-[120%] h-[80%] rounded-full opacity-35 blur-[120px]" 
          style={{
            background: 'radial-gradient(circle, rgba(127, 0, 255, 0.15) 0%, rgba(255, 78, 80, 0.08) 50%, rgba(0,0,0,0) 100%)'
          }} 
        />
      </div>

      {/* Top Header Navigation (Contains Download PWA on Left, and login on Right) */}
      <header className="relative z-20 w-full max-w-md mx-auto px-6 pt-6 flex items-center justify-between">
        {/* Always visible "Baixar" / PWA Install Button on Top Left */}
        <button
          onClick={handleInstallClick}
          id="top-download-btn"
          className="flex items-center gap-1.5 py-1.5 px-3.5 rounded-full bg-neutral-900/40 hover:bg-neutral-900/70 border border-neutral-800/60 text-xs font-medium text-neutral-300 hover:text-white hover:border-neutral-700 active:scale-95 transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-neutral-400" />
          <span>Baixar</span>
        </button>

        {/* Dynamic "Entrar" Button on Top Right (Exact Match to user picture) */}
        <button
          onClick={() => alert('O login de administrador estará disponível em breve.')}
          id="top-login-btn"
          className="flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-[#1a161d]/50 hover:bg-[#1a161d]/80 border border-neutral-800/60 text-xs font-normal text-neutral-200 transition-all cursor-pointer"
        >
          <LogIn className="w-3.5 h-3.5 text-neutral-400" />
          <span>Entrar</span>
        </button>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-md mx-auto px-6 py-4 flex-1 flex flex-col items-center justify-center">
        
        {/* Header Section */}
        <div className="text-center mb-10 w-full">
          {/* Logo Wrapper */}
          <div className="relative inline-block mb-6">
            <div className="relative bg-transparent p-1.5 rounded-full">
              <img 
                src={logo} 
                alt="Viva TV Logo" 
                className="w-40 h-40 md:w-44 md:h-44 object-contain pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Subtitle / Bio Description (Exact matching to user picture) */}
          <p className="text-neutral-400/80 text-[14px] md:text-[15px] font-light tracking-wide leading-relaxed mt-2">
            Seus atalhos para diversão
          </p>
        </div>

        {/* Buttons / Links Section */}
        <div className="w-full space-y-4 mb-8">
          {links.map((link) => {
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveStream(link);
                }}
                id={`link-btn-${link.id}`}
                className="w-full relative group flex items-center justify-between p-5 rounded-2xl bg-neutral-900/25 hover:bg-neutral-900/50 backdrop-blur-md transition-all duration-300 overflow-hidden cursor-pointer"
                style={{ minHeight: '84px' }}
              >
                {/* Micro Border Gradient Layer (Ciano to Pink/Orange gradient outline) */}
                <div className="absolute inset-0 p-[1.2px] rounded-2xl bg-gradient-to-r from-[#00F2FE] via-[#7F00FF] to-[#FF4E50] opacity-90" />
                
                {/* Content Inner Area to preserve border outline */}
                <div className="absolute inset-[1.2px] rounded-[15px] bg-[#000000] z-0" />

                {/* Left Text and Details */}
                <div className="relative z-10 flex flex-col items-start text-left pl-3">
                  <h2 className="font-sans font-bold text-[15px] md:text-[16px] tracking-wider text-white">
                    {link.title}
                  </h2>
                  <p className="text-[12px] text-neutral-400 font-light mt-1">
                    {link.subtitle}
                  </p>
                </div>

                {/* Right Arrow (Exact thin arrow matches picture) */}
                <div className="relative z-10 pr-3">
                  <ArrowRight className="w-4 h-4 text-neutral-300 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Share Button (Convenient link generator) */}
        <div className="w-full">
          <button
            onClick={handleCopyLink}
            id="btn-share-viva"
            className="w-full py-3 px-4 rounded-xl bg-neutral-950/40 hover:bg-neutral-900/30 border border-neutral-900 hover:border-neutral-800 text-neutral-500 hover:text-neutral-300 flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-xs text-emerald-400">Link copiado!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span className="text-xs font-normal">Compartilhar Viva TV</span>
              </>
            )}
          </button>
        </div>

      </main>

      {/* Footer Area (Exact match copyright style in photo) */}
      <footer className="relative z-10 w-full text-center py-6">
        <p className="text-[12px] text-neutral-600 font-light tracking-wide">
          &copy; 2026 VivaTV
        </p>
      </footer>

      {/* FULL-SCREEN IN-APP STREAM PLAYER (MODAL) */}
      <AnimatePresence>
        {activeStream && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#000000] flex flex-col"
          >
            {/* Header Control Bar */}
            <div className="bg-neutral-950 border-b border-neutral-900 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center p-0.5">
                  <img src={logo} alt="Viva TV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[8px] bg-red-500/20 text-red-400 font-extrabold px-1.5 py-0.2 rounded tracking-widest">VIVATV</span>
                    <h3 className="text-xs font-bold text-neutral-100 tracking-wider uppercase font-display">{activeStream.title}</h3>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={reloadIframe}
                  title="Recarregar player"
                  className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white transition-all cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" />
                </button>

                <button 
                  onClick={() => {
                    setActiveStream(null);
                  }}
                  title="Fechar Player"
                  className="p-2 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Smart Frame Container (Safe, allows ads natively as requested) */}
            <div className="flex-1 relative bg-black flex flex-col justify-center items-center">
              
              {/* The Sandboxed IFrame with popup capability for ads */}
              <iframe
                key={`${activeStream.id}-${iframeKey}`}
                src={activeStream.url}
                title={activeStream.title}
                /*
                  ADS ARE ALLOWED TO LOAD AND OPEN NATIVELY AS REQUESTED.
                  - allow-scripts & allow-same-origin: essential for video players and ads.
                  - allow-popups: lets advertisement tabs open in external tabs normally, leaving the viewer active here.
                  - OMITTING 'allow-top-navigation': guarantees that ad page redirects do not overwrite the main Viva TV site.
                */
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 relative z-10"
              />

              {/* Loader behind Iframe while starting */}
              <div className="absolute inset-0 flex flex-col items-center justify-center -z-10 bg-[#020202]">
                <div className="w-12 h-12 rounded-full border-2 border-neutral-800 border-t-cyan-500 animate-spin mb-4" />
                <p className="text-xs text-neutral-400 font-light tracking-wider">Carregando Viva TV...</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* iOS MANUAL PWA INSTALL MODAL */}
      <AnimatePresence>
        {showIOSInstructions && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl relative"
            >
              <button 
                onClick={() => setShowIOSInstructions(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-black border border-neutral-800 p-1 mb-4 shadow-xl">
                  <img src={logo} alt="Viva TV App" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-lg font-bold font-display text-white mb-1">Como instalar no seu iPhone / iPad</h3>
                <p className="text-xs text-neutral-400 font-light mb-6">Siga estes simples passos para adicionar o Viva TV à sua tela inicial:</p>

                <div className="w-full space-y-4 text-left">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">1</div>
                    <p className="text-xs text-neutral-300">
                      Toque no botão de <span className="font-bold text-white">Compartilhar</span> na barra do Safari (ícone com um quadrado e uma seta para cima).
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">2</div>
                    <p className="text-xs text-neutral-300">
                      Role a tela de opções para baixo e clique em <span className="font-bold text-white">"Adicionar à Tela de Início"</span>.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-xs font-bold text-white shrink-0 mt-0.5">3</div>
                    <p className="text-xs text-neutral-300">
                      Toque em <span className="font-bold text-cyan-400">"Adicionar"</span> no canto superior direito para confirmar. Pronto!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowIOSInstructions(false)}
                  className="w-full mt-6 py-2.5 bg-gradient-to-r from-[#00F2FE] to-[#7F00FF] hover:from-[#00F2FE]/90 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/20 active:scale-95 transition-all"
                >
                  Entendi
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
