import { useState, useEffect } from 'react';
import { 
  Sliders, 
  RotateCcw, 
  Sun, 
  Moon, 
  Palette,
  MousePointer,
  Settings,
  X,
  RefreshCw,
  Eye,
  Zap,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import WavyCubesBackground, { WaveParams } from './components/WavyCubesBackground';

/**
 * PRESETS CATALOG FOR WAVY CUBES BACKGROUND
 * Pre-configured visual themes optimized for different aesthetic atmospheres (Light, Dark, Solar, Cyberpunk, etc.)
 */
const PRESETS: Record<string, { name: string; desc: string; icon: string; params: WaveParams }> = {
  energia_light: {
    name: 'EnergIA Light (Fundo Claro)',
    desc: 'Otimizado para fundos claros/brancos. Cubos de porcelana translúcida com brilho verde-esmeralda e ciano.',
    icon: '✨',
    params: {
      gridSize: 36,
      speed: 1.2,
      frequency: 0.15,
      amplitude: 2.0,
      spacing: 1.1,
      themeName: 'energia_light',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.1,
      roughness: 0.25,
      colorShift: false,
      sparks: true
    }
  },
  energia_smart: {
    name: 'EnergIA Smart (Fundo Escuro)',
    desc: 'Esmeralda para Ciano vibrante com reflexos metálicos. Ideal para atmosferas cyberpunk e dark mode.',
    icon: '🔋',
    params: {
      gridSize: 36,
      speed: 1.3,
      frequency: 0.15,
      amplitude: 2.2,
      spacing: 1.1,
      themeName: 'energia',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.55,
      roughness: 0.20,
      colorShift: false,
      sparks: true
    }
  },
  solar_gold: {
    name: 'Geração Solar Fotovoltaica',
    desc: 'Gradiente Âmbar Solar para Esmeralda com reflexos intensos de iluminação.',
    icon: '☀️',
    params: {
      gridSize: 38,
      speed: 1.6,
      frequency: 0.18,
      amplitude: 2.5,
      spacing: 1.1,
      themeName: 'solar',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.8,
      roughness: 0.1,
      colorShift: true,
      sparks: true
    }
  },
  smart_grid_5g: {
    name: 'Rede Elétrica Inteligente 5G',
    desc: 'Ciano Elétrico e Azul Cobalto de alta frequência representando transmissão IoT de dados.',
    icon: '⚡',
    params: {
      gridSize: 40,
      speed: 2.4,
      frequency: 0.20,
      amplitude: 2.2,
      spacing: 1.05,
      themeName: 'smart_grid',
      interaction: 'repel',
      cameraType: 'perspective',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.85,
      roughness: 0.1,
      colorShift: false,
      sparks: true
    }
  },
  eco_efficiency: {
    name: 'Eficiência Eco (Cilindros)',
    desc: 'Verde Floresta e Menta com ondas suaves em formato de cilindros elegantes.',
    icon: '🌱',
    params: {
      gridSize: 32,
      speed: 0.9,
      frequency: 0.12,
      amplitude: 1.4,
      spacing: 1.2,
      themeName: 'eco_efficiency',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'cylinder',
      metalness: 0.3,
      roughness: 0.4,
      colorShift: false,
      sparks: true
    }
  },
  v2g_battery: {
    name: 'Bateria BESS & Veículo V2G',
    desc: 'Roxo Elétrico e Âmbar de alta densidade com pulso acelerado.',
    icon: '🏎️',
    params: {
      gridSize: 36,
      speed: 2.0,
      frequency: 0.16,
      amplitude: 3.0,
      spacing: 1.1,
      themeName: 'v2g_battery',
      interaction: 'ripple',
      cameraType: 'orthographic',
      wireframe: false,
      cubeShape: 'box',
      metalness: 0.85,
      roughness: 0.1,
      colorShift: true,
      sparks: true
    }
  },
  clean_hydro: {
    name: 'Bacia Hidrelétrica',
    desc: 'Azul Safira e Ciano Gelado simulando fluxo contínuo de água.',
    icon: '💧',
    params: {
      gridSize: 34,
      speed: 1.1,
      frequency: 0.14,
      amplitude: 1.8,
      spacing: 1.15,
      themeName: 'clean_hydro',
      interaction: 'orbit',
      cameraType: 'perspective',
      wireframe: false,
      cubeShape: 'cylinder',
      metalness: 0.5,
      roughness: 0.2,
      colorShift: false,
      sparks: true
    }
  }
};

/**
 * Main Application Component
 * Landing Page for EnergIA with Left-Aligned Hero Section & 3D Wavy Cubes Canvas Background
 */
export default function App() {
  // 3D Wave parameters state
  const [params, setParams] = useState<WaveParams>(PRESETS.energia_smart.params);
  const [activePreset, setActivePreset] = useState<string>('energia_smart');
  
  // Navigation & Control Panel state
  const [activeTab, setActiveTab] = useState<'tweak' | 'presets'>('tweak');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Helper to update individual 3D parameters
  const updateParam = <K extends keyof WaveParams>(key: K, value: WaveParams[K]) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  // Helper to apply preset configurations
  const applyPreset = (presetKey: string) => {
    if (PRESETS[presetKey]) {
      setParams(PRESETS[presetKey].params);
      setActivePreset(presetKey);
      if (presetKey === 'energia_light') {
        setTheme('light');
      } else {
        setTheme('dark');
      }
    }
  };

  // Reset to default dark mode preset
  const handleReset = () => {
    applyPreset('energia_smart');
  };

  // Toggle between Light and Dark mode
  const toggleTheme = () => {
    if (theme === 'dark') {
      applyPreset('energia_light');
    } else {
      applyPreset('energia_smart');
    }
  };

  return (
    <div className={`w-full min-h-screen font-sans transition-colors duration-500 overflow-x-hidden ${
      theme === 'dark' ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Top Header Navigation Bar - Fixed on Scroll */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full bg-slate-950/30 dark:bg-slate-950/50 backdrop-blur-md border-b border-white/10 dark:border-slate-800/30 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 py-3.5 sm:py-4 flex items-center justify-between">
          
          {/* Logo Brand: EnergIA · Smart Meter */}
          <div className="flex items-center gap-2">
            <a href="https://energiasm.online/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Zap size={20} className="fill-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                  EnergIA
                </span>
                <span className="text-xs font-extrabold text-slate-100 bg-slate-900/90 px-2.5 py-1 rounded-lg border border-slate-700/80 backdrop-blur-md shadow-md hidden sm:inline-block">
                  Smart Meter
                </span>
              </div>
            </a>
          </div>

          {/* Navigation Links & Action Buttons */}
          <nav className="flex items-center gap-3 sm:gap-4">
            
            {/* Nav links capsule for max legibility */}
            <div className="hidden md:flex items-center gap-5 px-4 py-2 rounded-2xl bg-slate-900/80 border border-slate-700/80 backdrop-blur-md shadow-md text-xs sm:text-sm font-extrabold text-slate-100">
              <a href="https://energiasm.online/" className="hover:text-emerald-400 transition-colors">
                Início
              </a>
              <span className="text-slate-600">•</span>
              <a href="https://energiasm.online/accounts/cadastro/" className="hover:text-emerald-400 transition-colors">
                Cadastre-se
              </a>
            </div>

            {/* Login Button (Entrar) */}
            <a
              href="https://energiasm.online/accounts/entrar/"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-md shadow-emerald-500/20 hover:opacity-95 active:scale-95 transition-all"
            >
              Entrar
            </a>

            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme} 
              className={`p-2 sm:px-3 sm:py-2 rounded-xl border backdrop-blur-md transition-all flex items-center gap-2 text-xs font-bold shadow-sm cursor-pointer ${
                theme === 'dark' 
                  ? 'bg-slate-900/80 border-slate-800 text-amber-400 hover:bg-slate-800' 
                  : 'bg-slate-900/80 border-slate-700 text-amber-400 hover:bg-slate-800'
              }`}
              title={theme === 'dark' ? 'Mudar para Modo Claro' : 'Mudar para Modo Escuro'}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              <span className="hidden sm:inline">{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
            </button>

            {/* 3D Settings Panel Toggle */}
            <button
              onClick={() => setIsPanelOpen(prev => !prev)}
              className={`p-2 sm:px-3.5 sm:py-2 rounded-xl border backdrop-blur-md transition-all flex items-center gap-1.5 text-xs font-bold shadow-sm cursor-pointer ${
                isPanelOpen
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                  : 'bg-slate-900/90 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
              title="Ajustar parâmetros 3D"
            >
              {isPanelOpen ? <X size={15} /> : <Settings size={15} />}
              <span className="hidden sm:inline">{isPanelOpen ? 'Fechar' : 'Ajustar 3D'}</span>
            </button>
          </nav>

        </div>
      </header>

      {/* SECTION 1: HERO SECTION WITH 3D CANVAS & LEFT-ALIGNED INSCRIPTIONS */}
      <section className="relative w-full h-screen min-h-[640px] overflow-hidden flex flex-col justify-between pt-20 pb-8 sm:pb-12">
        
        {/* 3D WebGL Canvas Layer - Strictly contained inside Hero */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <WavyCubesBackground params={params} />
        </div>

        {/* HERO MAIN CONTENT - SHIFTED TO THE LEFT */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex-1 flex flex-col justify-center items-start text-left my-auto pointer-events-none">
          
          <div className="pointer-events-auto max-w-2xl lg:max-w-2xl text-left items-start p-6 sm:p-8 lg:p-10 rounded-3xl bg-white/60 dark:bg-slate-950/50 border border-white/80 dark:border-slate-800/50 backdrop-blur-md shadow-2xl transition-all duration-300">
            
            {/* Live Monitoring Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-100/90 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400 border border-emerald-300/80 dark:border-emerald-500/30 backdrop-blur-md shadow-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Monitoramento IoT em tempo real</span>
            </div>

            {/* Fixed Main Headline as requested */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-5">
              Cansado de se surpreender com a <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">conta de luz?</span>
            </h1>

            {/* Subtitle / Description */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
              A conta de luz não precisa mais ser uma surpresa. Veja em tempo real quanto você está gastando e saiba o valor da fatura antes mesmo dela chegar.
            </p>

            {/* Action Buttons (CTAs) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              
              {/* Primary CTA Button */}
              <a
                href="https://energiasm.online/accounts/cadastro/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/35 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer text-center"
              >
                <span>Cadastre-se gratuitamente</span>
                <ArrowRight size={18} />
              </a>

              {/* Secondary CTA Button */}
              <a
                href="https://energiasm.online/accounts/entrar/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-md hover:bg-white dark:hover:bg-slate-800 hover:scale-[1.02] active:scale-95 transition-all duration-200 backdrop-blur-md cursor-pointer text-center"
              >
                <span>Já tenho conta — Entrar</span>
              </a>

              {/* Documentation Link */}
              <a
                href="https://energiasm.online/docs/"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
              >
                <BookOpen size={16} />
                <span>Documentação</span>
              </a>

            </div>

          </div>

        </div>

        {/* Hero Bottom Scroll Cue */}
        <div className="relative z-10 w-full flex justify-center pb-6 pointer-events-none">
          <a
            href="#conteudo-pagina"
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs font-bold shadow-lg backdrop-blur-md hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-400 dark:hover:bg-emerald-500 dark:hover:text-slate-950 transition-all duration-300 group"
          >
            <span>Rolar para baixo</span>
            <span className="inline-block transition-transform duration-300 group-hover:translate-y-0.5 font-bold text-sm text-emerald-600 dark:text-emerald-400 group-hover:text-slate-950">↓</span>
          </a>
        </div>

      </section>

      {/* Floating Collapsible Settings Panel */}
      {isPanelOpen && (
        <aside className={`fixed top-20 right-4 z-40 w-80 sm:w-96 max-h-[80vh] rounded-3xl border shadow-2xl backdrop-blur-2xl flex flex-col transition-all duration-300 overflow-hidden ${
          theme === 'dark' 
            ? 'bg-slate-950/90 border-slate-800/80 text-slate-200' 
            : 'bg-white/95 border-slate-200/80 text-slate-800'
        }`}>
          
          {/* Panel Header */}
          <div className={`p-4 border-b flex items-center justify-between ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/40' : 'border-slate-200/60 bg-slate-100/50'
          }`}>
            <div className="flex items-center gap-2">
              <Sliders size={16} className="text-emerald-500" />
              <h2 className="text-sm font-bold tracking-tight">Painel de Configuração 3D</h2>
            </div>
            <button 
              onClick={() => setIsPanelOpen(false)}
              className={`p-1 rounded-lg transition-colors ${
                theme === 'dark' ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-200 text-slate-600'
              }`}
            >
              <X size={16} />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className={`p-2 flex gap-1 border-b ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/20' : 'border-slate-200/60 bg-slate-50'
          }`}>
            <button
              onClick={() => setActiveTab('tweak')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'tweak'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Sliders size={13} />
              Parâmetros
            </button>
            <button
              onClick={() => setActiveTab('presets')}
              className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'presets'
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow'
                  : theme === 'dark' ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Palette size={13} />
              Presets
            </button>
          </div>

          {/* Tab Contents */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5 text-xs">
            
            {/* 1. TWEAK PARAMETERS */}
            {activeTab === 'tweak' && (
              <div className="space-y-5">
                
                {/* Element Shape */}
                <div>
                  <label className={`block text-xs font-bold mb-2 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}`}>
                    Formato dos Elementos
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['box', 'cylinder', 'sphere'] as const).map((shape) => (
                      <button
                        key={shape}
                        onClick={() => updateParam('cubeShape', shape)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-xl border transition-all capitalize ${
                          params.cubeShape === shape
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                            : theme === 'dark'
                              ? 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200'
                              : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {shape === 'box' ? 'Cubos' : shape === 'cylinder' ? 'Cilindros' : 'Esferas'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid Size & Spacing */}
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Densidade da Grade</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.gridSize} × {params.gridSize}</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="45"
                      step="1"
                      value={params.gridSize}
                      onChange={(e) => updateParam('gridSize', parseInt(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Espaçamento</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.spacing.toFixed(2)} px</span>
                    </div>
                    <input
                      type="range"
                      min="0.8"
                      max="1.8"
                      step="0.05"
                      value={params.spacing}
                      onChange={(e) => updateParam('spacing', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>
                </div>

                {/* Wave Dynamics */}
                <div className="space-y-3 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <RefreshCw size={13} className="text-emerald-500" />
                    Ondas e Animação
                  </h3>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Velocidade da Onda</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.speed.toFixed(1)} Hz</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="4.0"
                      step="0.1"
                      value={params.speed}
                      onChange={(e) => updateParam('speed', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Frequência Espacial</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.frequency.toFixed(3)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.04"
                      max="0.35"
                      step="0.01"
                      value={params.frequency}
                      onChange={(e) => updateParam('frequency', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Altura (Amplitude)</span>
                      <span className="text-emerald-500 font-mono font-bold">{params.amplitude.toFixed(1)} px</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="5.0"
                      step="0.1"
                      value={params.amplitude}
                      onChange={(e) => updateParam('amplitude', parseFloat(e.target.value))}
                      className="w-full accent-emerald-500 h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                    />
                  </div>
                </div>

                {/* Camera & Material */}
                <div className="space-y-3 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <Eye size={13} className="text-emerald-500" />
                    Câmera e Material
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => updateParam('cameraType', 'orthographic')}
                      className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all ${
                        params.cameraType === 'orthographic'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                          : theme === 'dark'
                            ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                            : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      📐 Isométrica
                    </button>
                    <button
                      onClick={() => updateParam('cameraType', 'perspective')}
                      className={`py-1.5 px-2 text-xs font-semibold rounded-xl border transition-all ${
                        params.cameraType === 'perspective'
                          ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                          : theme === 'dark'
                            ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                            : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      🎥 Perspectiva 3D
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Metalizado</span>
                        <span className="font-mono">{params.metalness.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.0"
                        max="1.0"
                        step="0.05"
                        value={params.metalness}
                        onChange={(e) => updateParam('metalness', parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 h-1 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className={theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}>Rugosidade</span>
                        <span className="font-mono">{params.roughness.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min="0.0"
                        max="1.0"
                        step="0.05"
                        value={params.roughness}
                        onChange={(e) => updateParam('roughness', parseFloat(e.target.value))}
                        className="w-full accent-emerald-500 h-1 rounded-lg appearance-none cursor-pointer bg-slate-700/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={params.sparks ?? true}
                        onChange={(e) => updateParam('sparks', e.target.checked)}
                        className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                      />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>⚡ Poeira 3D</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={params.wireframe}
                        onChange={(e) => updateParam('wireframe', e.target.checked)}
                        className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 h-4 w-4"
                      />
                      <span className={theme === 'dark' ? 'text-slate-300' : 'text-slate-700'}>Wireframe</span>
                    </label>
                  </div>
                </div>

                {/* Mouse Interaction */}
                <div className="space-y-2 pt-2 border-t border-slate-800/40">
                  <h3 className={`font-bold flex items-center gap-1.5 ${theme === 'dark' ? 'text-slate-300' : 'text-slate-800'}`}>
                    <MousePointer size={13} className="text-emerald-500" />
                    Interação do Cursor
                  </h3>

                  <div className="grid grid-cols-2 gap-1.5">
                    {(['ripple', 'repel', 'orbit', 'none'] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => updateParam('interaction', mode)}
                        className={`py-1.5 px-2 text-xs font-medium rounded-xl border transition-all ${
                          params.interaction === mode
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                            : theme === 'dark'
                              ? 'bg-slate-900/50 border-slate-800 text-slate-400'
                              : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        {mode === 'ripple' && '🌊 Ondas de Choque'}
                        {mode === 'repel' && '💥 Repulsão'}
                        {mode === 'orbit' && '🔄 Orbitar Câmera'}
                        {mode === 'none' && '🚫 Passivo'}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* 2. PRESETS CATALOG */}
            {activeTab === 'presets' && (
              <div className="space-y-3">
                {Object.entries(PRESETS).map(([key, item]) => (
                  <button
                    key={key}
                    onClick={() => applyPreset(key)}
                    className={`w-full p-3 rounded-2xl text-left border transition-all relative overflow-hidden group ${
                      activePreset === key
                        ? 'bg-emerald-500/10 border-emerald-500 shadow-md ring-1 ring-emerald-500/30'
                        : theme === 'dark'
                          ? 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/60 text-slate-300'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
                      <h4 className={`font-bold text-xs ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                        {item.name}
                      </h4>
                      {activePreset === key && (
                        <span className="ml-auto text-[9px] font-mono uppercase bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full font-bold">
                          Ativo
                        </span>
                      )}
                    </div>
                    <p className={`text-[11px] leading-relaxed ${theme === 'dark' ? 'text-slate-400' : 'text-slate-600'}`}>
                      {item.desc}
                    </p>
                  </button>
                ))}
              </div>
            )}

          </div>

          {/* Panel Footer */}
          <div className={`p-3 border-t flex items-center justify-between text-xs ${
            theme === 'dark' ? 'border-slate-800/60 bg-slate-900/40' : 'border-slate-200/60 bg-slate-100/50'
          }`}>
            <button
              onClick={handleReset}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-xl border font-medium transition-all ${
                theme === 'dark'
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              <RotateCcw size={12} />
              Resetar
            </button>
            <span className="text-[10px] font-mono text-emerald-500 font-bold">60 FPS WebGL</span>
          </div>

        </aside>
      )}

      {/* SECTION 2: PROVA DE DOR & TICKER DE TECNOLOGIAS */}
      <main id="conteudo-pagina" className="relative z-10 w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 py-20 sm:py-28 transition-colors border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* SEÇÃO PROVA DE DOR (Métricas de Impacto) */}
          <section className="text-center space-y-12">
            
            {/* Main Central Metric - 84% */}
            <div className="max-w-3xl mx-auto space-y-6">
              
              <div className="space-y-2">
                <div className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent leading-none drop-shadow-sm">
                  84%
                </div>
                
                {/* Visual Progress Indicator Bar */}
                <div className="max-w-md mx-auto h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-300/60 dark:border-slate-700/60 shadow-inner">
                  <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 rounded-full transition-all duration-1000 w-[84%]" />
                </div>
              </div>

              <p className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 max-w-2xl mx-auto leading-relaxed">
                dos brasileiros se surpreenderam com o valor da conta de luz em algum momento do último ano.
              </p>

              {/* Research Citation Pill with Custom Search SVG Icon */}
              <div className="pt-2 flex items-center justify-center">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-100/90 dark:bg-slate-900/90 border border-slate-300/80 dark:border-slate-800/90 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 shadow-sm transition-all hover:border-emerald-500/50">
                  <svg
                    className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 21l-4.35-4.35" />
                    <circle cx="11" cy="11" r="7" />
                    <path d="M11 8v3l2.5 1.5" />
                  </svg>
                  <span>Pesquisa Futuro da Energia · LUZ em parceria com Futuros Possíveis, 2025 (2.089 entrevistados)</span>
                </div>
              </div>
            </div>

            {/* 2 Sub-metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto pt-2">
              
              {/* Card 1: 96% */}
              <div className="p-8 rounded-2xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-300/80 dark:border-slate-800/80 shadow-sm hover:border-emerald-500/50 dark:hover:border-emerald-500/40 hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group">
                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-emerald-500 dark:group-hover:text-emerald-400 transition-colors">
                    96%
                  </span>
                  <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[96%]" />
                  </div>
                </div>
                <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-semibold leading-snug max-w-xs">
                  querem previsibilidade no custo da energia
                </span>
              </div>

              {/* Card 2: 13% */}
              <div className="p-8 rounded-2xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-300/80 dark:border-slate-800/80 shadow-sm hover:border-cyan-500/50 dark:hover:border-cyan-500/40 hover:shadow-md transition-all flex flex-col items-center justify-center space-y-4 group">
                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
                    13%
                  </span>
                  <div className="w-24 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full mx-auto overflow-hidden">
                    <div className="h-full bg-cyan-500 rounded-full w-[13%]" />
                  </div>
                </div>
                <span className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-semibold leading-snug max-w-xs">
                  monitoram o consumo ativamente
                </span>
              </div>

            </div>

          </section>

          {/* CARROSSEL / TICKER DE NOTÍCIAS DO SETOR ELÉTRICO */}
          <section className="pt-8 space-y-6">
            
            <div className="space-y-1 text-left sm:text-center max-w-3xl mx-auto">
              <div className="flex items-center gap-2 sm:justify-center">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  Notícias & Tendências do Setor Elétrico
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                  MERCADO
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                O cenário atual da energia no Brasil e por que o monitoramento inteligente se tornou indispensável.
              </p>
            </div>

            {/* Continuous News Ticker / Carousel */}
            <div className="relative w-full rounded-2xl bg-slate-100/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800/80 p-4 sm:p-5 overflow-hidden shadow-inner backdrop-blur-md">
              
              {/* Fade gradients on edges */}
              <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-slate-100 dark:from-slate-900 to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-slate-100 dark:from-slate-900 to-transparent z-10 pointer-events-none" />

              <div className="animate-marquee items-center gap-6 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
                
                {/* News Cards (Repeated twice for seamless infinite loop) */}
                {[
                  { tag: 'MERCADO', title: 'Conta de luz: 84% das famílias brasileiras relatam surpresas com a fatura mensal' },
                  { tag: 'ANEEL', title: 'Avanço dos Smart Meters acelera modernização da rede elétrica no Brasil' },
                  { tag: 'TARIFA', title: 'Bandeiras tarifárias aumentam o custo da energia em até 15% nos períodos de seca' },
                  { tag: 'CONSUMO', title: 'Aparelhos em Stand-by respondem por até 12% da conta de energia residencial' },
                  { tag: 'PREVISÃO', title: '96% dos consumidores colocam a previsibilidade do custo de energia como prioridade' },
                  { tag: 'TECNOLOGIA', title: 'IA e tecnologia NILM permitem identificar gastos por aparelho sem fios adicionais' },
                  // Duplicate set for seamless scrolling
                  { tag: 'MERCADO', title: 'Conta de luz: 84% das famílias brasileiras relatam surpresas com a fatura mensal' },
                  { tag: 'ANEEL', title: 'Avanço dos Smart Meters acelera modernização da rede elétrica no Brasil' },
                  { tag: 'TARIFA', title: 'Bandeiras tarifárias aumentam o custo da energia em até 15% nos períodos de seca' },
                  { tag: 'CONSUMO', title: 'Aparelhos em Stand-by respondem por até 12% da conta de energia residencial' },
                  { tag: 'PREVISÃO', title: '96% dos consumidores colocam a previsibilidade do custo de energia como prioridade' },
                  { tag: 'TECNOLOGIA', title: 'IA e tecnologia NILM permitem identificar gastos por aparelho sem fios adicionais' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 whitespace-nowrap px-4 py-2.5 rounded-xl bg-white/90 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/90 shadow-sm hover:border-emerald-500/50 transition-colors"
                  >
                    <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      {item.tag}
                    </span>
                    <span className="text-slate-800 dark:text-slate-100 font-medium">
                      {item.title}
                    </span>
                  </div>
                ))}

              </div>

            </div>

          </section>

          {/* SEÇÃO BENEFÍCIOS (Controle & Tecnologia EnergIA) */}
          <section id="beneficios" className="pt-12 sm:pt-16 space-y-12">
            
            {/* Section Title */}
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Controle & Tecnologia EnergIA</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Tudo o que você precisa para <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">entender, prever e dominar</span> seu consumo elétrico.
              </h2>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Sem adivinhações nem surpresas na fatura. Tecnologia de ponta ao seu alcance de forma simples e 100% previsível.
              </p>
            </div>

            {/* 3 Benefit Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              
              {/* Card 1: Real-time Smart Meter */}
              <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-800/80 shadow-sm hover:border-emerald-500/60 dark:hover:border-emerald-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 group relative overflow-hidden">
                <div className="space-y-5">
                  
                  {/* Bespoke SVG Icon 1: Smart Meter Real-Time Meter & Pulse */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/15 to-teal-500/5 dark:from-emerald-500/25 dark:to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500 dark:text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-md">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
                      <path d="M7 12A5 5 0 0 1 17 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M12 12L15 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M6 17H9L10.5 15L12 19L13.5 15L15 17H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="19" cy="5" r="1.5" fill="currentColor" />
                    </svg>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    Nunca mais leve um susto no fim do mês
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                    Acompanhe seu gasto dia a dia, em tempo real. Sem esperar a fatura pra descobrir quanto vai pagar.
                  </p>
                </div>

                {/* Footnote / Technical Tag */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Leitura a cada 5 segundos, via Smart Meter</span>
                  </div>
                </div>
              </div>

              {/* Card 2: AI Forecasting */}
              <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-800/80 shadow-sm hover:border-teal-500/60 dark:hover:border-teal-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 group relative overflow-hidden">
                <div className="space-y-5">
                  
                  {/* Bespoke SVG Icon 2: AI Crystal Prediction & Trend */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500/15 to-cyan-500/5 dark:from-teal-500/25 dark:to-cyan-500/10 border border-teal-500/30 flex items-center justify-center text-teal-500 dark:text-teal-400 group-hover:scale-110 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300 shadow-md">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 20H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M4 16L8 12L12 14L18 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M18 8H21V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 4L12.7 5.3L14 6L12.7 6.7L12 8L11.3 6.7L10 6L11.3 5.3L12 4Z" fill="currentColor" />
                      <circle cx="8" cy="12" r="1.5" fill="currentColor" />
                      <circle cx="12" cy="14" r="1.5" fill="currentColor" />
                      <circle cx="18" cy="8" r="1.5" fill="currentColor" />
                    </svg>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    Saiba quanto vai vir, antes de chegar
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                    Nossa IA projeta o valor da sua fatura com antecedência, pra você se planejar sem ansiedade.
                  </p>
                </div>

                {/* Footnote / Technical Tag */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-teal-500" />
                    <span>Modelo treinado com seu histórico de consumo</span>
                  </div>
                </div>
              </div>

              {/* Card 3: NILM Disaggregation */}
              <div className="p-7 sm:p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-300/80 dark:border-slate-800/80 shadow-sm hover:border-cyan-500/60 dark:hover:border-cyan-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-6 group relative overflow-hidden">
                <div className="space-y-5">
                  
                  {/* Bespoke SVG Icon 3: NILM Signature Waveform Scanner */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/15 to-blue-500/5 dark:from-cyan-500/25 dark:to-blue-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-500 dark:text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300 shadow-md">
                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
                      <path d="M7 12H9L10.5 8L12.5 16L14.5 10L16 12H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <circle cx="12.5" cy="16" r="1.5" fill="currentColor" />
                      <path d="M7 6H10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      <path d="M14 6H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
                    Descubra o que está pesando na conta
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                    Saiba exatamente qual aparelho consome mais, sem instalar nada extra em casa.
                  </p>
                </div>

                {/* Footnote / Technical Tag */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <span className="w-2 h-2 rounded-full bg-cyan-500" />
                    <span>Tecnologia NILM, identifica aparelhos pela assinatura de consumo</span>
                  </div>
                </div>
              </div>

            </div>

          </section>

          {/* SEÇÃO PROVA VISUAL */}
          <section id="prova-visual" className="pt-12 sm:pt-16 space-y-12">
            
            {/* Section Header */}
            <div className="text-center max-w-4xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span>Prova Visual · WhatsApp & Web Dashboard</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                Acompanhe tudo de onde estiver — <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">pelo WhatsApp</span> ou no seu computador.
              </h2>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Interaja naturalmente com a nossa IA por mensagem ou acesse análises completas e gráficos detalhados no Dashboard.
              </p>
            </div>

            {/* Grid 2 Columns: WhatsApp Chat + PC Dashboard Mockup */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* COLUMN 1: WhatsApp Chat Box (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden relative group">
                
                {/* WhatsApp Chat Header */}
                <div className="bg-[#075E54] dark:bg-[#00a884]/90 px-5 py-4 text-white flex items-center justify-between shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-emerald-600 border-2 border-white/80 flex items-center justify-center font-black text-sm text-white shadow-inner">
                        E
                      </div>
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm tracking-wide leading-tight text-white">
                        EnergIA Assistente
                      </h4>
                      <span className="text-[11px] text-emerald-100/90 font-medium flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                        online
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-emerald-100 text-xs font-semibold bg-black/20 px-2.5 py-1 rounded-full">
                    <span>IA Ativa 24/7</span>
                  </div>
                </div>

                {/* Chat Body Wallpaper & Messages */}
                <div className="p-5 space-y-4 bg-[#0b141a] min-h-[380px] flex flex-col justify-end text-xs sm:text-sm font-sans relative overflow-hidden">
                  
                  {/* Pattern background overlay */}
                  <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                  {/* Date badge */}
                  <div className="text-center my-1">
                    <span className="px-3 py-1 rounded-md bg-[#182229] text-[10px] text-slate-400 font-medium tracking-wide">
                      HOJE
                    </span>
                  </div>

                  {/* User Message 1 */}
                  <div className="flex justify-end">
                    <div className="bg-[#005c4b] text-slate-100 px-3.5 py-2 rounded-2xl rounded-tr-none max-w-[82%] shadow-sm space-y-1">
                      <p className="font-medium text-xs sm:text-sm">Quanto gastei hoje?</p>
                      <span className="text-[9px] text-emerald-200/70 block text-right">09:41 ✓✓</span>
                    </div>
                  </div>

                  {/* AI Response 1 */}
                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-slate-200 px-3.5 py-2.5 rounded-2xl rounded-tl-none max-w-[88%] shadow-sm space-y-1.5 border border-slate-800">
                      <p className="font-medium leading-relaxed text-xs sm:text-sm">
                        Você consumiu <span className="text-emerald-400 font-bold">R$ 12,50</span> hoje. O ar-condicionado foi responsável por <span className="text-emerald-400 font-bold">40%</span> desse valor. 💡
                      </p>
                      <span className="text-[9px] text-slate-400 block text-right">09:41</span>
                    </div>
                  </div>

                  {/* AI Warning / Alert Response 2 */}
                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-slate-200 px-3.5 py-2.5 rounded-2xl rounded-tl-none max-w-[88%] shadow-sm space-y-1.5 border-l-4 border-amber-500">
                      <p className="font-medium leading-relaxed text-xs sm:text-sm">
                        ⚠️ <span className="text-amber-400 font-bold">Bandeira Vermelha</span> ativa este mês. Reduza o uso entre 18h–21h para economizar.
                      </p>
                      <span className="text-[9px] text-slate-400 block text-right">09:42</span>
                    </div>
                  </div>

                  {/* User Message 2 */}
                  <div className="flex justify-end pt-1">
                    <div className="bg-[#005c4b] text-slate-100 px-3.5 py-2 rounded-2xl rounded-tr-none max-w-[82%] shadow-sm space-y-1">
                      <p className="font-medium text-xs sm:text-sm">Qual a previsão da próxima conta?</p>
                      <span className="text-[9px] text-emerald-200/70 block text-right">09:43 ✓✓</span>
                    </div>
                  </div>

                  {/* AI Response 3 */}
                  <div className="flex justify-start">
                    <div className="bg-[#202c33] text-slate-200 px-3.5 py-2.5 rounded-2xl rounded-tl-none max-w-[88%] shadow-sm space-y-1.5 border border-slate-800">
                      <p className="font-medium leading-relaxed text-xs sm:text-sm">
                        Sua fatura estimada está em <span className="text-cyan-400 font-bold">R$ 214,80</span> <span className="text-emerald-400 font-normal text-xs">(proj. economia de R$ 38,00 vs mês anterior)</span>. 📊
                      </p>
                      <span className="text-[9px] text-slate-400 block text-right">09:43</span>
                    </div>
                  </div>

                </div>

                {/* Input Footer */}
                <div className="p-3 bg-[#202c33] border-t border-slate-800 flex items-center gap-2 text-slate-400 text-xs">
                  <div className="flex-1 bg-[#2a3942] rounded-full px-4 py-2 text-slate-300 font-medium flex items-center justify-between">
                    <span>Digite sua mensagem...</span>
                    <span className="text-emerald-400 font-bold">🎤</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#00a884] text-white flex items-center justify-center font-bold text-xs shadow-md">
                    ➔
                  </div>
                </div>

              </div>

              {/* COLUMN 2: Desktop Dashboard Mockup (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="relative w-full mx-auto max-w-4xl rounded-2xl overflow-hidden shadow-2xl shadow-emerald-500/10 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/30">
                  
                  {/* Header da Janela / App Bar */}
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800/80">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                      <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400 font-medium hidden sm:inline-block">energia.app/dashboard</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        Ao Vivo (5s)
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 hidden md:inline-block">Residência Principal</span>
                    </div>
                  </div>

                  {/* Conteúdo Interno do Dashboard */}
                  <div className="p-4 sm:p-6 space-y-6">

                    {/* Topo: Grid de KPIs Principais */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      
                      {/* KPI 1: Consumo Atual */}
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 relative overflow-hidden group hover:border-emerald-500/40 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Consumo Instantâneo</span>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                            ↓ 14%
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">1.42</span>
                          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">kW</span>
                        </div>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Média usual: 1.65 kW</p>
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-500 to-cyan-500" />
                      </div>

                      {/* KPI 2: Previsão de Fatura */}
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 relative overflow-hidden group hover:border-violet-500/40 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Previsão Fatura (IA)</span>
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-600 dark:text-violet-400">
                            Meta R$ 200
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">R$ 184,50</span>
                        </div>
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1 font-medium">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                          Economia estimada: R$ 25,50
                        </p>
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                      </div>

                      {/* KPI 3: Tarifa & Eficiência */}
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 relative overflow-hidden group hover:border-cyan-500/40 transition-all duration-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Bandeira / Tarifa</span>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
                            Verde
                          </span>
                        </div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Fora de Ponta</span>
                        </div>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">Horário de Pico: 18:00–21:00</p>
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-emerald-500" />
                      </div>

                    </div>

                    {/* Gráfico Principal de Consumo em Tempo Real */}
                    <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/30 border border-slate-200 dark:border-slate-700/50">
                      
                      {/* Header do Gráfico */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white">Curva de Carga Inteligente</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Telemetria IoT a cada 5 segundos com detecção de picos</p>
                        </div>
                        <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800 self-start sm:self-auto">
                          <button className="px-2.5 py-1 text-xs font-semibold rounded-md bg-emerald-500 text-white shadow-sm">24h</button>
                          <button className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">7d</button>
                          <button className="px-2.5 py-1 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">30d</button>
                        </div>
                      </div>

                      {/* Visualização do Gráfico SVG Estilizado com Gradiente */}
                      <div className="relative h-44 sm:h-52 w-full pt-4">
                        
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 dark:opacity-10">
                          <div className="border-b border-slate-400 border-dashed w-full" />
                          <div className="border-b border-slate-400 border-dashed w-full" />
                          <div className="border-b border-slate-400 border-dashed w-full" />
                          <div className="border-b border-slate-400 border-dashed w-full" />
                        </div>

                        <svg className="w-full h-full overflow-visible" viewBox="0 0 500 150" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                            </linearGradient>
                            <linearGradient id="strokeGradient" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#10b981" />
                              <stop offset="50%" stopColor="#06b6d4" />
                              <stop offset="100%" stopColor="#8b5cf6" />
                            </linearGradient>
                          </defs>

                          <path d="M 0 120 Q 70 110, 120 70 T 240 90 T 360 30 T 500 65 L 500 150 L 0 150 Z" 
                                fill="url(#areaGradient)" />

                          <path d="M 0 120 Q 70 110, 120 70 T 240 90 T 360 30 T 500 65" 
                                fill="none" stroke="url(#strokeGradient)" strokeWidth="3" strokeLinecap="round" />

                          <g transform="translate(360, 30)">
                            <circle r="6" fill="#8b5cf6" className="animate-ping opacity-75" />
                            <circle r="5" fill="#8b5cf6" stroke="#ffffff" strokeWidth="2" />
                          </g>
                        </svg>

                        <div className="absolute top-1 right-[22%] sm:right-[26%] bg-slate-900 text-white text-[11px] px-2.5 py-1 rounded-lg shadow-lg border border-slate-700 pointer-events-none transform -translate-y-full">
                          <span className="font-bold text-violet-400">Pico: 2.8 kW</span>
                          <span className="text-slate-400 text-[10px] block">19:30 · Ar-Condicionado</span>
                        </div>

                      </div>

                      <div className="flex justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700/50">
                        <span>00:00</span>
                        <span>04:00</span>
                        <span>08:00</span>
                        <span>12:00</span>
                        <span>16:00</span>
                        <span className="text-violet-500 dark:text-violet-400 font-bold">19:30</span>
                        <span>23:59</span>
                      </div>
                    </div>

                    {/* Grid Inferior: Disagregação por Equipamento + Insights da IA */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Disagregação NILM (IA de Aparelhos) */}
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                            <span>🔍</span> Consumo por Aparelho (NILM)
                          </h5>
                          <span className="text-[10px] text-slate-400">Identificação Automática</span>
                        </div>

                        <div className="space-y-2.5">
                          <div>
                            <div className="flex justify-between text-xs font-medium mb-1">
                              <span className="text-slate-700 dark:text-slate-300">❄️ Ar-Condicionado</span>
                              <span className="text-slate-900 dark:text-white font-bold">42% <span className="text-slate-400 font-normal">(600W)</span></span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" style={{ width: '42%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-medium mb-1">
                              <span className="text-slate-700 dark:text-slate-300">🧊 Geladeira / Freezer</span>
                              <span className="text-slate-900 dark:text-white font-bold">28% <span className="text-slate-400 font-normal">(400W)</span></span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" style={{ width: '28%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-medium mb-1">
                              <span className="text-slate-700 dark:text-slate-300">🚿 Chuveiro Elétrico</span>
                              <span className="text-slate-900 dark:text-white font-bold">18% <span className="text-slate-400 font-normal">(250W avg)</span></span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" style={{ width: '18%' }} />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card de Recomendações da IA */}
                      <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-emerald-50/50 dark:from-slate-800/40 dark:to-emerald-950/20 border border-emerald-200 dark:border-emerald-500/30 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-sm">🤖</span>
                            <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Recomendação EnergIA</h5>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            Seu <strong className="text-emerald-600 dark:text-emerald-400">Ar-Condicionado</strong> operou por 6h em 20°C. Ajustar a temperatura para <strong className="text-slate-900 dark:text-white">23°C</strong> reduzirá seu gasto mensal em aproximadamente <strong className="text-emerald-600 dark:text-emerald-400">R$ 28,40</strong> sem perder o conforto.
                          </p>
                        </div>

                        <div className="mt-3 pt-3 border-t border-emerald-200/60 dark:border-emerald-500/20 flex items-center justify-between text-xs">
                          <span className="text-slate-500 dark:text-slate-400 font-medium">Economia em potencial:</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 rounded">~15.2 kWh / mês</span>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>
              </div>

            </div>

          </section>

          {/* SEÇÃO CTA FINAL */}
          <section id="cadastre-se" className="text-center pt-8 pb-12">
            <div className="max-w-3xl mx-auto">
              
              {/* Card Container with Unified Responsive Background */}
              <div className="relative p-8 sm:p-12 rounded-3xl overflow-hidden bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-emerald-500/10 space-y-8">
                
                {/* Content Inside Card */}
                <div className="relative z-10 space-y-3 max-w-2xl mx-auto">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    Comece agora gratuitamente.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    Cadastre-se em menos de 1 minuto. Cancele quando quiser.
                  </p>
                </div>

                {/* CTA Button Wrapper with Glowing Rectangle directly behind it */}
                <div className="relative z-10 max-w-md mx-auto pt-2 group flex items-center justify-center">
                  
                  {/* Glowing Green/Teal Rectangle Shape directly behind the button */}
                  <div className="absolute inset-0 -m-2 sm:-m-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400 opacity-70 dark:opacity-85 blur-xl group-hover:opacity-100 group-hover:blur-2xl transition-all duration-500 pointer-events-none" />

                  <a
                    href="https://energiasm.online/accounts/cadastro/"
                    className="relative z-10 w-full py-4 sm:py-5 px-8 rounded-2xl bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 font-extrabold text-base sm:text-lg shadow-xl shadow-emerald-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span>Criar minha conta gratuita</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>

                </div>

                {/* Micro-copy Benefits */}
                <div className="relative z-10 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-400 pt-6 border-t border-slate-200/80 dark:border-slate-800/80">
                  <span className="flex items-center gap-1.5">
                    <span className="text-emerald-500 font-bold">✓</span> Sem necessidade de cartão de crédito
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-emerald-500 font-bold">✓</span> Configuração em 60 segundos
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-emerald-500 font-bold">✓</span> Suporte total em português
                  </span>
                </div>

              </div>

            </div>
          </section>

        </div>
      </main>

    </div>
  );
}



