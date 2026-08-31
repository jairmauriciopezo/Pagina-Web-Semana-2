import React, { useState } from 'react';
import { conclusionsData, officialResources, quizQuestions } from '../data/quizData';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Award, 
  RotateCcw, 
  ExternalLink, 
  ShieldCheck, 
  Zap, 
  Layers, 
  Users,
  BookOpen
} from 'lucide-react';

export default function ConclusionsQuiz() {
  // Quiz State
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const currentQ = quizQuestions[currentQuestionIdx];

  const iconMap = {
    ShieldCheck: <ShieldCheck className="w-6 h-6 text-spring-500" />,
    Zap: <Zap className="w-6 h-6 text-amber-500" />,
    Layers: <Layers className="w-6 h-6 text-teal-500" />,
    Users: <Users className="w-6 h-6 text-cyan-500" />
  };

  const handleSelectOption = (index) => {
    if (!isAnswerSubmitted) {
      setSelectedOption(index);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    setIsAnswerSubmitted(true);

    const isCorrect = selectedOption === currentQ.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx + 1 < quizQuestions.length) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setQuizFinished(true);
      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <section id="quiz" className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Conclusions Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-300/60 dark:border-emerald-800">
              Módulo 6 • Síntesis & Conclusiones
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Conclusiones del Ecosistema Spring
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
              ¿Por qué Spring Framework y Spring Boot continúan dominando el desarrollo de servicios empresariales a nivel mundial?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {conclusionsData.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg hover:border-spring-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4">
                    {iconMap[item.icon]}
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Audience Quiz */}
        <div className="mb-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden max-w-4xl mx-auto">
          <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 text-white border-b border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-spring-400 mb-1">
                  <Award className="w-4 h-4" />
                  Evaluación Interactiva para la Audiencia
                </div>
                <h3 className="text-2xl sm:text-3xl font-black">
                  Spring Master Quiz
                </h3>
              </div>

              {!quizFinished && (
                <div className="flex items-center gap-2 text-xs font-mono bg-slate-800/80 px-3.5 py-1.5 rounded-full border border-slate-700">
                  <span className="text-slate-400">Pregunta:</span>
                  <span className="text-spring-400 font-bold">{currentQuestionIdx + 1} de {quizQuestions.length}</span>
                </div>
              )}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {!quizFinished ? (
              <div>
                {/* Question */}
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-6 leading-snug">
                  {currentQ.question}
                </h4>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {currentQ.options.map((option, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = isAnswerSubmitted && idx === currentQ.correctAnswer;
                    const isWrong = isAnswerSubmitted && isSelected && idx !== currentQ.correctAnswer;

                    let optionClasses = "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300";

                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        optionClasses = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/30";
                      } else if (isWrong) {
                        optionClasses = "border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200";
                      }
                    } else if (isSelected) {
                      optionClasses = "border-spring-500 bg-spring-50 dark:bg-spring-950/40 text-slate-900 dark:text-white ring-2 ring-spring-500/20";
                    }

                    return (
                      <div
                        key={idx}
                        onClick={() => handleSelectOption(idx)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-start gap-3.5 text-xs sm:text-sm font-medium ${optionClasses}`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1 leading-relaxed">{option}</span>
                        {isAnswerSubmitted && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        )}
                        {isAnswerSubmitted && isWrong && (
                          <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation feedback */}
                {isAnswerSubmitted && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 mb-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed animate-in fade-in">
                    <span className="font-bold text-spring-600 dark:text-spring-400 block mb-1">
                      💡 Explicación Técnica:
                    </span>
                    {currentQ.explanation}
                  </div>
                )}

                {/* Controls */}
                <div className="flex items-center justify-between pt-2">
                  <div className="text-xs text-slate-500 font-semibold">
                    Puntos acumulados: <span className="text-spring-600 dark:text-spring-400 font-bold">{score}</span>
                  </div>

                  {!isAnswerSubmitted ? (
                    <button
                      onClick={handleSubmitAnswer}
                      disabled={selectedOption === null}
                      className="px-6 py-2.5 rounded-xl bg-spring-600 hover:bg-spring-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-all shadow-md"
                    >
                      Confirmar Respuesta
                    </button>
                  ) : (
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-spring-600 dark:hover:bg-spring-500 text-white font-bold text-xs sm:text-sm transition-all shadow-md"
                    >
                      {currentQuestionIdx + 1 < quizQuestions.length ? 'Siguiente Pregunta' : 'Ver Resultados'}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Quiz Finished View */
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 rounded-full bg-spring-100 dark:bg-spring-950 text-spring-600 dark:text-spring-400 flex items-center justify-center mx-auto shadow-inner">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-2xl font-black text-slate-900 dark:text-white">
                    ¡Quiz Completado!
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
                    Has respondido correctamente a <span className="font-bold text-spring-600 dark:text-spring-400">{score}</span> de {quizQuestions.length} preguntas.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-spring-50 dark:bg-spring-950/40 border border-spring-200 dark:border-spring-800 max-w-md mx-auto text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {score >= 4 ? (
                    <span>🎉 ¡Excelente dominio de los conceptos arquitectónicos de Spring y Spring Boot!</span>
                  ) : (
                    <span>📚 ¡Buen intento! Repasa los módulos de Inyección de Dependencias y Starters para consolidar el conocimiento.</span>
                  )}
                </div>

                <button
                  onClick={handleRestartQuiz}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-spring-600 hover:bg-spring-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reiniciar Cuestionario
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Official Resources Links */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-spring-500" />
              Recursos y Documentación Oficial
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Fuentes primarias verificadas
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {officialResources.map((res, idx) => (
              <a
                key={idx}
                href={res.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-spring-500/60 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-spring-600 dark:group-hover:text-spring-400 transition-colors">
                      {res.name}
                    </h4>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-spring-500 transition-colors" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {res.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-spring-600 dark:text-spring-400 truncate">
                  {res.url}
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
