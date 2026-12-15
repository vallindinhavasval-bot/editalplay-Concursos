import React, { useState, useEffect, useMemo } from 'react';
import {
  Crown, ShieldCheck, Layers, BookOpen, Swords, BarChart3, User,
  Lock, Play, ChevronDown, ChevronUp, Heart, CheckCircle2, XCircle,
  Zap, Award, RotateCcw, ArrowLeft, Smartphone
} from 'lucide-react';
import { getEnrichedDisciplines, drawStageQuestions } from './data/syllabusData';

const STORAGE_KEY = 'editalplay_concursos_blindado_v1';

export default function App() {
  const disciplines = useMemo(() => getEnrichedDisciplines(), []);

  const [showSplash, setShowSplash] = useState(true);
  const [splashProgress, setSplashProgress] = useState(0);

  const [activeTab, setActiveTab] = useState('fases');
  const [selectedDiscId, setSelectedDiscId] = useState(disciplines[0].id);
  const [expandedSummaryId, setExpandedSummaryId] = useState(null);

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      userName: 'Concurseiro(a) Blindado',
      xp: 0,
      completedStages: {},
      wrongQuestions: [],
      stats: { answered: 0, correct: 0 }
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  useEffect(() => {
    if (!showSplash) return;
    const interval = setInterval(() => {
      setSplashProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 5);
      });
    }, 60);
    return () => clearInterval(interval);
  }, [showSplash]);

  const [activeQuiz, setActiveQuiz] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallGuide, setShowInstallGuide] = useState(false);

  useEffect(() => {
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setShowInstallGuide(true);
    }
  };

  const selectedDisc = disciplines.find((d) => d.id === selectedDiscId) || disciplines[0];
  const level = Math.floor(progress.xp / 300) + 1;

  const isStageUnlocked = (disc, stageIndex) => {
    if (stageIndex === 0) return true;
    const prevStage = disc.stages[stageIndex - 1];
    return Boolean(progress.completedStages[prevStage.id]);
  };

  const getUnlockedCount = (disc) => disc.stages.filter((_, idx) => isStageUnlocked(disc, idx)).length;

  const startStage = (disc, stage) => {
    const drawn = drawStageQuestions(stage.questionBank, 15);
    setActiveQuiz({
      stage,
      discColor: disc.color,
      discName: disc.name,
      questions: drawn,
      currentIndex: 0,
      lives: 4,
      selectedOption: null,
      isAnswered: false,
      score: 0,
      finished: null,
      isReviewMode: false
    });
  };

  const startReviewMode = () => {
    if (progress.wrongQuestions.length === 0) return;
    const drawn = drawStageQuestions(progress.wrongQuestions, Math.min(15, progress.wrongQuestions.length));
    setActiveQuiz({
      stage: { id: 'review', number: 'R', title: 'Revisão de Questões Erradas' },
      discColor: '#F59E0B',
      discName: 'Caderno de Revisão Geral',
      questions: drawn,
      currentIndex: 0,
      lives: 4,
      selectedOption: null,
      isAnswered: false,
      score: 0,
      finished: null,
      isReviewMode: true
    });
  };

  const handleSelectAnswer = (optionIdx) => {
    if (!activeQuiz || activeQuiz.isAnswered || activeQuiz.finished) return;
    const currentQ = activeQuiz.questions[activeQuiz.currentIndex];
    const isRight = optionIdx === currentQ.correta;
    const nextLives = isRight ? activeQuiz.lives : activeQuiz.lives - 1;
    const nextScore = isRight ? activeQuiz.score + 1 : activeQuiz.score;

    setProgress((prev) => {
      const updatedWrong = isRight
        ? prev.wrongQuestions.filter((q) => q.id !== currentQ.id)
        : prev.wrongQuestions.some((q) => q.id === currentQ.id)
          ? prev.wrongQuestions
          : [...prev.wrongQuestions, currentQ];

      return {
        ...prev,
        xp: isRight ? prev.xp + 20 : prev.xp,
        wrongQuestions: updatedWrong,
        stats: {
          answered: prev.stats.answered + 1,
          correct: prev.stats.correct + (isRight ? 1 : 0)
        }
      };
    });

    setActiveQuiz((prev) => ({
      ...prev,
      selectedOption: optionIdx,
      isAnswered: true,
      lives: nextLives,
      score: nextScore
    }));
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;

    if (activeQuiz.lives <= 0) {
      setActiveQuiz((prev) => ({ ...prev, finished: 'gameover' }));
      return;
    }

    if (activeQuiz.currentIndex + 1 >= activeQuiz.questions.length) {
      if (!activeQuiz.isReviewMode) {
        setProgress((prev) => ({
          ...prev,
          xp: prev.xp + 150,
          completedStages: { ...prev.completedStages, [activeQuiz.stage.id]: true }
        }));
      }
      setActiveQuiz((prev) => ({ ...prev, finished: 'victory' }));
      return;
    }

    setActiveQuiz((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex + 1,
      selectedOption: null,
      isAnswered: false
    }));
  };

  if (showSplash) {
    return (
      <div className="min-h-screen bg-[#070913] bg-grid-pattern flex flex-col justify-between px-6 py-8 relative overflow-hidden">
        <div className="flex justify-end z-10">
          <button
            onClick={() => setShowSplash(false)}
            className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700/70 text-xs font-bold tracking-wider text-slate-200 hover:border-amber-400 transition flex items-center gap-1.5"
          >
            ENTRAR AGORA <span className="text-amber-400">⏭</span>
          </button>
        </div>

        <div className="flex flex-col items-center text-center max-w-md mx-auto my-auto z-10">
          <div className="relative mb-5">
            <div className="absolute -inset-3 rounded-full bg-blue-500/20 blur-2xl animate-pulse" />
            <img
              src="/images/blindado-logo-full.jpg"
              alt="Blindado Concursos"
              className="relative w-44 h-44 object-contain rounded-3xl border border-amber-400/35 shadow-[0_0_40px_rgba(59,130,246,0.35)]"
            />
          </div>

          <p className="text-xs font-black tracking-[0.22em] text-amber-400 uppercase mb-3">
            BLINDADO CONCURSOS APRESENTA
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 text-[11px] font-bold tracking-wider uppercase mb-4">
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            PREPARAÇÃO GAMIFICADA DE ALTA PERFORMANCE
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
            <span className="text-white">EditalPlay </span>
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-400 bg-clip-text text-transparent">
              CONCURSOS
            </span>
          </h1>

          <p className="text-base font-bold text-slate-200 mb-2">
            Domine as matérias mais cobradas. Vença o desafio. Conquiste sua vaga.
          </p>
          <p className="text-xs text-slate-400 leading-relaxed mb-8">
            Cada fase representa um assunto do edital com 15 questões aleatórias sem repetição e 4 vidas. Vença a fase atual para desbloquear a próxima.
          </p>

          <div className="w-full mb-6">
            <div className="flex justify-between text-[11px] font-bold tracking-wider uppercase mb-2">
              <span className="text-slate-400">
                {splashProgress < 100 ? 'CARREGANDO DISCIPLINAS DO EDITAL...' : 'PRONTO PARA CONQUISTAR SUA VAGA.'}
              </span>
              <span className="text-amber-400">{splashProgress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-400 transition-all duration-150"
                style={{ width: `${splashProgress}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setShowSplash(false)}
            className="w-full py-4 rounded-2xl font-black text-sm tracking-wider uppercase text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_25px_rgba(245,158,11,0.45)] hover:brightness-110 active:scale-[0.99] transition flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-slate-950" /> ENTRAR NO JOGO
          </button>
        </div>

        <div className="text-center text-[11px] text-slate-500 z-10">
          Blindado Concursos • EditalPlay Concursos • Todas as Áreas
        </div>
      </div>
    );
  }

  if (activeQuiz) {
    const currentQ = activeQuiz.questions[activeQuiz.currentIndex];

    return (
      <div className="min-h-screen bg-[#070913] text-slate-100 flex flex-col max-w-xl mx-auto px-4 py-5">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setActiveQuiz(null)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: activeQuiz.discColor }}>
              {activeQuiz.discName} • FASE {activeQuiz.stage.number}
            </span>
            <p className="text-xs text-slate-400 font-semibold">
              Questão {activeQuiz.currentIndex + 1} de {activeQuiz.questions.length}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
            {[1, 2, 3, 4].map((h) => (
              <Heart
                key={h}
                className={`w-4 h-4 transition-all ${
                  h <= activeQuiz.lives ? 'text-rose-500 fill-rose-500 scale-100' : 'text-slate-700 scale-90'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden mb-5">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${((activeQuiz.currentIndex + 1) / activeQuiz.questions.length) * 100}%`,
              backgroundColor: activeQuiz.discColor
            }}
          />
        </div>

        {activeQuiz.finished ? (
          <div className="my-auto bg-[#0c1020] border border-slate-800 rounded-3xl p-6 text-center">
            {activeQuiz.finished === 'victory' ? (
              <>
                <div className="w-20 h-20 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">FASE VENCIDA!</h2>
                <p className="text-sm text-slate-300 mb-4">
                  Você concluiu <span className="font-bold text-white">{activeQuiz.stage.title}</span> ({activeQuiz.score}/{activeQuiz.questions.length} acertos) e desbloqueou a próxima fase!
                </p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 font-bold text-sm mb-6">
                  <Zap className="w-4 h-4" /> +150 XP de Vitória
                </div>
              </>
            ) : (
              <>
                <div className="w-20 h-20 rounded-full bg-rose-500/15 border border-rose-500/40 flex items-center justify-center mx-auto mb-4">
                  <XCircle className="w-10 h-10 text-rose-400" />
                </div>
                <h2 className="text-2xl font-black text-white mb-2">FIM DAS VIDAS!</h2>
                <p className="text-sm text-slate-300 mb-6">
                  Você perdeu as 4 vidas desta fase. Estude o resumo e tente novamente para vencer e desbloquear a próxima fase.
                </p>
              </>
            )}

            <button
              onClick={() => setActiveQuiz(null)}
              className="w-full py-3.5 rounded-2xl font-bold text-sm text-white transition"
              style={{ backgroundColor: activeQuiz.discColor }}
            >
              Voltar para as Fases
            </button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="bg-[#0c1020] border border-slate-800/90 rounded-2xl p-5 mb-4">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-800 text-blue-300 mb-3">
                BLINDADO CONCURSOS • QUESTÃO DE PROVA
              </span>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
                {currentQ.enunciado}
              </p>
            </div>

            <div className="space-y-2.5 mb-4">
              {currentQ.alternativas.map((alt, idx) => {
                const letters = ['A', 'B', 'C', 'D', 'E'];
                let styleClass = 'bg-[#0c1020] border-slate-800 text-slate-200 hover:border-slate-600';

                if (activeQuiz.isAnswered) {
                  if (idx === currentQ.correta) {
                    styleClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-200';
                  } else if (idx === activeQuiz.selectedOption) {
                    styleClass = 'bg-rose-500/15 border-rose-500 text-rose-200';
                  } else {
                    styleClass = 'bg-[#0c1020]/50 border-slate-800/50 text-slate-500';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(idx)}
                    disabled={activeQuiz.isAnswered}
                    className={`w-full text-left p-3.5 rounded-2xl border transition flex items-start gap-3 ${styleClass}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-slate-800/90 flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                      {letters[idx]}
                    </span>
                    <span className="text-xs sm:text-sm leading-snug">{alt}</span>
                  </button>
                );
              })}
            </div>

            {activeQuiz.isAnswered && (
              <div className="mt-auto space-y-3">
                <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-500/30">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-blue-300 mb-1">
                    Gabarito Comentado
                  </p>
                  <p className="text-xs text-slate-200 leading-relaxed">{currentQ.comentario}</p>
                </div>

                <button
                  onClick={handleNextQuestion}
                  className="w-full py-3.5 rounded-2xl font-extrabold text-sm text-white shadow-lg transition"
                  style={{ backgroundColor: activeQuiz.discColor }}
                >
                  {activeQuiz.lives <= 0
                    ? 'Ver Resultado'
                    : activeQuiz.currentIndex + 1 >= activeQuiz.questions.length
                      ? 'Concluir Fase'
                      : 'Próxima Questão →'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 pb-24">
      <header className="sticky top-0 z-30 bg-[#070913]/95 backdrop-blur-md border-b border-slate-800/80 px-4 py-3">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/blindado-shield.jpg"
              alt="Blindado"
              className="w-9 h-9 rounded-xl object-cover border border-amber-400/40"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-sm tracking-tight text-white">EDITALPLAY</span>
                <span className="font-black text-sm tracking-tight text-amber-400">CONCURSOS</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold">Blindado Concursos</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1.5 text-xs font-bold text-slate-200">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Nível {level}
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-1 text-xs font-extrabold text-amber-400">
              <Zap className="w-3.5 h-3.5" />
              {progress.xp} XP
            </div>
            <button
              onClick={() => setActiveTab('conta')}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white transition"
            >
              Conta
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 pt-5 space-y-5">
        {activeTab === 'fases' && (
          <>
            <section className="bg-[#0c1020] border border-slate-800/90 rounded-3xl p-4 sm:p-5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1.5">
                <Crown className="w-3.5 h-3.5" /> BLINDADO CONCURSOS • EDITALPLAY CONCURSOS
              </div>
              <h2 className="text-xl font-black text-white mb-1">Escolha sua Disciplina</h2>
              <p className="text-xs text-slate-400 mb-4">
                Cada fase é um assunto do edital • <span className="text-cyan-400 font-semibold">15 questões aleatórias • 4 vidas</span>
              </p>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#070913] border border-slate-800 mb-4">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    MATRIZ NACIONAL • PRINCIPAIS BANCAS
                  </p>
                  <p className="text-xs sm:text-sm font-extrabold text-white">
                    FGV • Cebraspe • FCC • Vunesp • Cesgranrio
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                {disciplines.map((disc) => {
                  const isSelected = disc.id === selectedDisc.id;
                  const unlocked = getUnlockedCount(disc);

                  return (
                    <button
                      key={disc.id}
                      onClick={() => setSelectedDiscId(disc.id)}
                      style={
                        isSelected
                          ? {
                              backgroundColor: disc.color,
                              borderColor: disc.color,
                              boxShadow: `0 8px 25px -5px ${disc.color}66`
                            }
                          : {}
                      }
                      className={`text-left p-3.5 rounded-2xl border transition-all flex flex-col justify-between min-h-[112px] ${
                        isSelected
                          ? 'text-white scale-[1.01]'
                          : 'bg-[#090d1a] border-slate-800/90 text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2.5">
                        <div
                          className="w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs"
                          style={{
                            backgroundColor: isSelected ? 'rgba(255,255,255,0.22)' : `${disc.color}22`,
                            color: isSelected ? '#ffffff' : disc.color
                          }}
                        >
                          {disc.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span
                          className={`text-[11px] font-extrabold px-2 py-0.5 rounded-lg ${
                            isSelected ? 'bg-black/25 text-white' : 'bg-slate-800/90 text-slate-300'
                          }`}
                        >
                          {unlocked}/{disc.stages.length}
                        </span>
                      </div>

                      <div>
                        <p className="font-extrabold text-xs sm:text-sm leading-tight mb-1 line-clamp-1">
                          {disc.name}
                        </p>
                        <p className={`text-[10px] line-clamp-1 ${isSelected ? 'text-white/85' : 'text-slate-400'}`}>
                          {disc.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="bg-[#0c1020] border border-slate-800/90 rounded-3xl p-4 sm:p-5">
              <div className="flex items-start gap-3.5 mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-white shrink-0 shadow-lg"
                  style={{ backgroundColor: selectedDisc.color }}
                >
                  {selectedDisc.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md"
                    style={{ backgroundColor: `${selectedDisc.color}22`, color: selectedDisc.color }}
                  >
                    {selectedDisc.badge}
                  </span>
                  <h3 className="text-lg font-black text-white mt-1">{selectedDisc.name}</h3>
                  <p className="text-xs text-slate-400">
                    Vença a fase atual para desbloquear a próxima •{' '}
                    <strong className="text-slate-200">
                      {getUnlockedCount(selectedDisc)}/{selectedDisc.stages.length} liberadas
                    </strong>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('resumos')}
                className="w-full py-3 rounded-2xl bg-indigo-950/60 border border-indigo-500/30 text-indigo-200 text-xs font-bold flex items-center justify-center gap-2 hover:bg-indigo-900/50 transition mb-5"
              >
                <BookOpen className="w-4 h-4" /> Abrir Resumos Detalhados
              </button>

              <div className="space-y-3">
                {selectedDisc.stages.map((stage, idx) => {
                  const unlocked = isStageUnlocked(selectedDisc, idx);
                  const completed = Boolean(progress.completedStages[stage.id]);

                  return (
                    <div
                      key={stage.id}
                      className={`p-4 rounded-2xl border transition ${
                        unlocked
                          ? 'bg-[#090d1a] border-slate-800'
                          : 'bg-[#090d1a]/50 border-slate-800/50 opacity-70'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-base shrink-0"
                          style={
                            unlocked
                              ? { backgroundColor: selectedDisc.color, color: '#ffffff' }
                              : { backgroundColor: '#1e293b', color: '#64748b' }
                          }
                        >
                          {stage.number}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                              FASE {stage.number} • 15 QUESTÕES • 4 VIDAS
                            </span>
                            {completed && (
                              <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                                <CheckCircle2 className="w-3.5 h-3.5" /> Vencida
                              </span>
                            )}
                          </div>

                          <h4 className="font-extrabold text-sm sm:text-base text-white mt-0.5 flex items-center gap-1.5">
                            {!unlocked && <Lock className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
                            <span>{stage.title}</span>
                          </h4>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{stage.subtitle}</p>

                          <div className="flex flex-wrap items-center gap-2 mt-3.5">
                            <button
                              onClick={() => {
                                setExpandedSummaryId(stage.id);
                                setActiveTab('resumos');
                              }}
                              className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-bold text-slate-200 hover:border-slate-500 flex items-center gap-1.5"
                            >
                              <BookOpen className="w-3.5 h-3.5" /> Resumo
                            </button>

                            <span className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-300">
                              {stage.difficulty} {completed ? '✓' : ''}
                            </span>

                            {unlocked ? (
                              <button
                                onClick={() => startStage(selectedDisc, stage)}
                                style={{ backgroundColor: selectedDisc.color }}
                                className="ml-auto px-4 py-2 rounded-xl text-xs font-extrabold text-white shadow-md hover:brightness-110 transition"
                              >
                                Jogar &gt;
                              </button>
                            ) : (
                              <span className="ml-auto px-4 py-2 rounded-xl bg-slate-800/80 text-xs font-bold text-slate-500 flex items-center gap-1">
                                <Lock className="w-3 h-3" /> Bloqueada
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activeTab === 'resumos' && (
          <section className="space-y-4">
            <div className="bg-[#0c1020] border border-slate-800 rounded-3xl p-5">
              <h2 className="text-xl font-black text-white mb-1">Resumos por Assunto do Edital</h2>
              <p className="text-xs text-slate-400 mb-4">
                Selecione uma disciplina e abra qualquer fase para ler o resumo e o bizu de prova.
              </p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                {disciplines.map((disc) => {
                  const active = disc.id === selectedDisc.id;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => setSelectedDiscId(disc.id)}
                      style={active ? { backgroundColor: disc.color } : {}}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap border transition ${
                        active
                          ? 'text-white border-transparent shadow-md'
                          : 'bg-[#090d1a] border-slate-800 text-slate-300'
                      }`}
                    >
                      {disc.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {selectedDisc.stages.map((stage) => {
                const isOpen = expandedSummaryId === stage.id;
                return (
                  <div key={stage.id} className="bg-[#0c1020] border border-slate-800 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedSummaryId(isOpen ? null : stage.id)}
                      className="w-full p-4 flex items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white shrink-0"
                          style={{ backgroundColor: selectedDisc.color }}
                        >
                          {stage.number}
                        </div>
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            FASE {stage.number}
                          </p>
                          <h3 className="font-extrabold text-sm text-white">{stage.title}</h3>
                        </div>
                      </div>
                      {isOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-3 text-xs leading-relaxed">
                        <div className="p-3.5 rounded-xl bg-[#090d1a] border border-slate-800">
                          <p className="font-extrabold text-blue-400 uppercase tracking-wider text-[10px] mb-1">
                            Explicação Completa
                          </p>
                          <p className="text-slate-200">{stage.summary.explicacaoCompleta}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-[#090d1a] border border-slate-800">
                          <p className="font-extrabold text-emerald-400 uppercase tracking-wider text-[10px] mb-1">
                            Exemplo Prático de Prova
                          </p>
                          <p className="text-slate-200">{stage.summary.exemploPratico}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-[#090d1a] border border-slate-800">
                          <p className="font-extrabold text-purple-400 uppercase tracking-wider text-[10px] mb-1">
                            Explicação Simplificada
                          </p>
                          <p className="text-slate-200">{stage.summary.explicacaoSimplificada}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                          <p className="font-extrabold text-amber-400 uppercase tracking-wider text-[10px] mb-1">
                            Bizu de Prova
                          </p>
                          <p className="text-amber-100">{stage.summary.bizuBanca}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {activeTab === 'revisar' && (
          <section className="bg-[#0c1020] border border-slate-800 rounded-3xl p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center mx-auto mb-4 text-amber-400">
              <Swords className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-black text-white mb-2">Revisar Questões Erradas</h2>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-6">
              Questões que você errar nas fases ficam salvas aqui para você revisar e dominar.
            </p>
            <div className="p-4 rounded-2xl bg-[#090d1a] border border-slate-800 mb-6">
              <p className="text-3xl font-black text-amber-400">{progress.wrongQuestions.length}</p>
              <p className="text-xs text-slate-400 font-semibold mt-1">Questões pendentes de revisão</p>
            </div>
            <button
              onClick={startReviewMode}
              disabled={progress.wrongQuestions.length === 0}
              className="w-full py-3.5 rounded-2xl font-extrabold text-sm bg-amber-500 text-slate-950 disabled:opacity-40 hover:brightness-110 transition"
            >
              {progress.wrongQuestions.length > 0 ? 'Revisar Agora' : 'Nenhuma questão errada pendente'}
            </button>
          </section>
        )}

        {activeTab === 'status' && (
          <section className="bg-[#0c1020] border border-slate-800 rounded-3xl p-5">
            <h2 className="text-xl font-black text-white mb-4">Status e Desempenho</h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[#090d1a] border border-slate-800">
                <p className="text-xs text-slate-400">Fases Vencidas</p>
                <p className="text-2xl font-black text-emerald-400 mt-1">
                  {Object.keys(progress.completedStages).length} / {disciplines.reduce((acc, d) => acc + d.stages.length, 0)}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#090d1a] border border-slate-800">
                <p className="text-xs text-slate-400">Aproveitamento</p>
                <p className="text-2xl font-black text-blue-400 mt-1">
                  {progress.stats.answered > 0
                    ? `${Math.round((progress.stats.correct / progress.stats.answered) * 100)}%`
                    : '0%'}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#090d1a] border border-slate-800">
                <p className="text-xs text-slate-400">Questões Respondidas</p>
                <p className="text-2xl font-black text-white mt-1">{progress.stats.answered}</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#090d1a] border border-slate-800">
                <p className="text-xs text-slate-400">XP Acumulado</p>
                <p className="text-2xl font-black text-amber-400 mt-1">{progress.xp}</p>
              </div>
            </div>
          </section>
        )}

        {activeTab === 'conta' && (
          <section className="bg-[#0c1020] border border-slate-800 rounded-3xl p-5 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/blindado-logo-full.jpg"
                alt="Blindado Concursos"
                className="w-16 h-16 rounded-2xl object-cover border border-amber-400/40"
              />
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                  BLINDADO CONCURSOS
                </span>
                <h2 className="text-lg font-black text-white">{progress.userName}</h2>
                <p className="text-xs text-slate-400">EditalPlay Concursos • Núcleo Comum e Específico</p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">Nome do(a) Candidato(a)</label>
              <input
                type="text"
                value={progress.userName}
                onChange={(e) => setProgress((prev) => ({ ...prev, userName: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[#090d1a] border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#090d1a] border border-blue-500/30 space-y-2.5">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-extrabold uppercase tracking-wider">
                <Smartphone className="w-4 h-4" /> Instalar no Celular
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Adicione o <strong className="text-white">EditalPlay Concursos</strong> na tela inicial do seu celular para acessar como aplicativo.
              </p>
              <button
                type="button"
                onClick={handleInstallClick}
                className="w-full py-2.5 rounded-xl bg-blue-500 text-slate-950 text-xs font-black hover:brightness-110 transition"
              >
                {deferredPrompt ? 'Instalar Aplicativo Agora' : 'Como Instalar no Celular (Android / iPhone)'}
              </button>
            </div>

            {showInstallGuide && (
              <div className="p-4 rounded-2xl bg-[#090d1a] border border-amber-400/40 space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="font-black text-amber-400">Passo a passo para instalar</span>
                  <button
                    type="button"
                    onClick={() => setShowInstallGuide(false)}
                    className="text-[11px] font-bold text-slate-400 hover:text-white"
                  >
                    Fechar
                  </button>
                </div>
                <p><strong className="text-white">Android (Chrome):</strong> toque nos 3 pontinhos no canto superior e escolha <em>"Instalar aplicativo"</em> ou <em>"Adicionar à tela inicial"</em>.</p>
                <p><strong className="text-white">iPhone (Safari):</strong> toque no botão de <em>Compartilhar</em> (quadrado com seta) e escolha <em>"Adicionar à Tela de Início"</em>.</p>
              </div>
            )}

            <button
              onClick={() => {
                if (window.confirm('Deseja zerar todo o seu progresso e recomeçar?')) {
                  setProgress({
                    userName: progress.userName,
                    xp: 0,
                    completedStages: {},
                    wrongQuestions: [],
                    stats: { answered: 0, correct: 0 }
                  });
                }
              }}
              className="w-full py-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center justify-center gap-2 hover:bg-rose-500/20 transition"
            >
              <RotateCcw className="w-4 h-4" /> Reiniciar Progresso
            </button>
          </section>
        )}
      </main>

      <nav className="fixed bottom-0 inset-x-0 z-30 bg-[#070913]/95 backdrop-blur-md border-t border-slate-800/90">
        <div className="max-w-xl mx-auto grid grid-cols-5 py-2">
          {[
            { id: 'fases', label: 'Fases', icon: Layers },
            { id: 'resumos', label: 'Resumos', icon: BookOpen },
            { id: 'revisar', label: 'Revisar', icon: Swords },
            { id: 'status', label: 'Status', icon: BarChart3 },
            { id: 'conta', label: 'Conta', icon: User }
          ].map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
                  active ? 'text-blue-400' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'text-blue-400' : ''}`} />
                <span className="text-[11px] font-bold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
