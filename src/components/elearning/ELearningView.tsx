import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Quiz, QuizQuestion, QuestionBankItem, CourseMaterial, OnlineMeeting, Assignment } from '../../types';
import confetti from 'canvas-confetti';
import {
  GraduationCap,
  HelpCircle,
  Video,
  FileText,
  UploadCloud,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Download,
  Eye,
  Check,
  AlertTriangle,
  Play,
  Share2,
  ChevronRight,
  Sparkles,
  Filter,
} from 'lucide-react';

export const ELearningView: React.FC = () => {
  const {
    quizzes,
    recordQuizResult,
    questionBank,
    meetings,
    materials,
    toggleMaterialOffline,
    assignments,
    submitAssignment,
    showToast,
    t,
    language,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'quizzes' | 'question_bank' | 'meetings' | 'materials' | 'assignments'>('quizzes');
  
  // Subject Filter (Requirement 8)
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  const availableSubjects = [
    { code: 'all', title: language === 'ar' ? 'جميع المقررات' : 'All Subjects' },
    { code: 'CS301', title: 'CS301 AI' },
    { code: 'SE302', title: 'SE302 Architecture' },
    { code: 'CS305', title: 'CS305 Database II' },
    { code: 'SE308', title: 'SE308 Mobile' },
    { code: 'NW304', title: 'NW304 Networks' },
  ];

  // --- QUIZ STATE ---
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [quizTimer, setQuizTimer] = useState<number>(0);
  const [isQuizSubmitted, setIsQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [reviewMistakesOnly, setReviewMistakesOnly] = useState(false);

  // Error Prevention for Incomplete Quiz Submission (Requirement 2)
  const [showIncompleteWarning, setShowIncompleteWarning] = useState(false);
  const [unansweredQuestionsCount, setUnansweredQuestionsCount] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval: any;
    if (activeQuiz && !isQuizSubmitted && quizTimer > 0) {
      interval = setInterval(() => {
        setQuizTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleAutoSubmitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [activeQuiz, isQuizSubmitted, quizTimer]);

  const startQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsQuizSubmitted(false);
    setQuizScore(0);
    setQuizTimer(quiz.durationMinutes * 60);
    setReviewMistakesOnly(false);
    setShowIncompleteWarning(false);
  };

  const handleSelectAnswer = (questionId: string, optionId: string) => {
    if (isQuizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleAutoSubmitQuiz = () => {
    if (!activeQuiz) return;
    calculateAndFinishQuiz(activeQuiz, selectedAnswers);
  };

  const handleManualSubmitQuizAttempt = () => {
    if (!activeQuiz) return;
    const unanswered = activeQuiz.questions.filter((q) => !selectedAnswers[q.id]);
    if (unanswered.length > 0) {
      setUnansweredQuestionsCount(unanswered.length);
      setShowIncompleteWarning(true);
      return;
    }
    calculateAndFinishQuiz(activeQuiz, selectedAnswers);
  };

  const confirmSubmitQuizAnyway = () => {
    setShowIncompleteWarning(false);
    if (!activeQuiz) return;
    calculateAndFinishQuiz(activeQuiz, selectedAnswers);
  };

  const calculateAndFinishQuiz = (quiz: Quiz, answers: Record<string, string>) => {
    let earned = 0;
    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.correctOptionId) {
        earned += q.marks;
      }
    });

    setQuizScore(earned);
    setIsQuizSubmitted(true);
    recordQuizResult(quiz.id, earned);

    showToast(
      language === 'ar'
        ? `تم تسجيل نتيجة الاختبار بنجاح: ${earned} من ${quiz.totalMarks}`
        : `Assessment submitted! Earned ${earned} / ${quiz.totalMarks} marks`,
      earned >= quiz.totalMarks * 0.6 ? 'success' : 'info'
    );

    if (earned / quiz.totalMarks >= 0.7) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    }
  };

  // --- QUESTION BANK PRACTICE MODE STATE ---
  const [isPracticingBank, setIsPracticingBank] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [bankQuestionIndex, setBankQuestionIndex] = useState(0);
  const [bankAnswerSelected, setBankAnswerSelected] = useState<string | null>(null);
  const [isBankAnswerRevealed, setIsBankAnswerRevealed] = useState(false);
  const [bankUserAnswers, setBankUserAnswers] = useState<{ id: string; isCorrect: boolean }[]>([]);
  const [isBankCompleted, setIsBankCompleted] = useState(false);

  // Filter pools by chosen subject
  const filteredQuizzes = quizzes.filter(
    (q) => selectedSubject === 'all' || q.courseCode === selectedSubject
  );

  const filteredQuestionBank = questionBank.filter(
    (q) => selectedSubject === 'all' || q.courseCode === selectedSubject
  );

  const filteredMaterials = materials.filter(
    (m) => selectedSubject === 'all' || m.courseCode === selectedSubject
  );

  const filteredMeetings = meetings.filter(
    (meet) => selectedSubject === 'all' || meet.courseCode === selectedSubject
  );

  const filteredAssignments = assignments.filter(
    (asg) => selectedSubject === 'all' || asg.courseCode === selectedSubject
  );

  const bankPool = filteredQuestionBank.filter(
    (q) => selectedTopic === 'All' || q.topic === selectedTopic
  );

  const startPracticeBank = (topic = 'All') => {
    setSelectedTopic(topic);
    setIsPracticingBank(true);
    setBankQuestionIndex(0);
    setBankAnswerSelected(null);
    setIsBankAnswerRevealed(false);
    setBankUserAnswers([]);
    setIsBankCompleted(false);
  };

  const handleBankSubmitAnswer = () => {
    if (!bankAnswerSelected) return;
    const currentQ = bankPool[bankQuestionIndex];
    const isCorrect = bankAnswerSelected === currentQ.correctOptionId;
    setIsBankAnswerRevealed(true);
    setBankUserAnswers((prev) => [...prev, { id: currentQ.id, isCorrect }]);
  };

  const handleBankNext = () => {
    if (bankQuestionIndex + 1 < bankPool.length) {
      setBankQuestionIndex((prev) => prev + 1);
      setBankAnswerSelected(null);
      setIsBankAnswerRevealed(false);
    } else {
      setIsBankCompleted(true);
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 } });
    }
  };

  // --- MATERIAL PREVIEW MODAL ---
  const [previewMaterial, setPreviewMaterial] = useState<CourseMaterial | null>(null);

  // --- ASSIGNMENT UPLOAD MODAL ---
  const [uploadingAsg, setUploadingAsg] = useState<Assignment | null>(null);
  const [asgFileName, setAsgFileName] = useState('');

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600" />
            {t.elearning}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {language === 'ar'
              ? 'المقررات، الاختبارات القصيرة، وبنك الأسئلة والمحاضرات'
              : 'Assessments, question bank & lecture resources'}
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs with ARIA tablist */}
      <div
        role="tablist"
        aria-label="E-Learning sections"
        className="flex p-1.5 bg-slate-100 dark:bg-[#0D1C42] rounded-2xl overflow-x-auto scrollbar-none border border-slate-300 dark:border-[#22396F]/50 gap-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quizzes'}
          onClick={() => {
            setActiveTab('quizzes');
            setActiveQuiz(null);
          }}
          className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-[#22396F] ${
            activeTab === 'quizzes'
              ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm'
              : 'text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#010736]'
          }`}
        >
          {t.quizzes} ({filteredQuizzes.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'question_bank'}
          onClick={() => {
            setActiveTab('question_bank');
            setIsPracticingBank(false);
          }}
          className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-[#22396F] ${
            activeTab === 'question_bank'
              ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm'
              : 'text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#010736]'
          }`}
        >
          {t.questionBank} ({filteredQuestionBank.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'materials'}
          onClick={() => setActiveTab('materials')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-[#22396F] ${
            activeTab === 'materials'
              ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm'
              : 'text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#010736]'
          }`}
        >
          {t.materials} ({filteredMaterials.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'meetings'}
          onClick={() => setActiveTab('meetings')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-[#22396F] ${
            activeTab === 'meetings'
              ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm'
              : 'text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#010736]'
          }`}
        >
          {t.meetings} ({filteredMeetings.length})
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'assignments'}
          onClick={() => setActiveTab('assignments')}
          className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl whitespace-nowrap transition-all focus-visible:ring-2 focus-visible:ring-[#22396F] ${
            activeTab === 'assignments'
              ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm'
              : 'text-slate-800 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-[#010736]'
          }`}
        >
          {t.assignments} ({filteredAssignments.length})
        </button>
      </div>

      {/* Subject Filter Bar (Requirement 8) */}
      {!activeQuiz && !isPracticingBank && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs px-1 text-slate-700 dark:text-slate-200 font-bold">
            <span className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
              {language === 'ar' ? 'تصفية حسب المادة الدراسية:' : 'Filter by Course Subject:'}
            </span>
            {selectedSubject !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedSubject('all')}
                className="text-xs font-bold text-[#22396F] dark:text-[#FCF1D0] hover:underline"
              >
                {language === 'ar' ? 'عرض الكل' : 'Clear Filter'}
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {availableSubjects.map((sub) => {
              const isSelected = selectedSubject === sub.code;
              return (
                <button
                  key={sub.code}
                  onClick={() => setSelectedSubject(sub.code)}
                  className={`py-1.5 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-300'
                  }`}
                >
                  {sub.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 1: QUIZZES */}
      {/* ========================================================= */}
      {activeTab === 'quizzes' && (
        <>
          {!activeQuiz ? (
            <div className="space-y-3">
              {filteredQuizzes.length === 0 ? (
                <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
                  <CheckCircle2 className="w-8 h-8 mx-auto text-blue-500 mb-2 opacity-50" />
                  <p>{language === 'ar' ? 'لا توجد اختبارات متاحة لهذه المادة حالياً' : 'No quizzes scheduled for this course.'}</p>
                </div>
              ) : (
                filteredQuizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                            {quiz.courseCode}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">
                            {quiz.durationMinutes} mins · {quiz.questions.length} questions
                          </span>
                        </div>
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-1">
                          {language === 'ar' ? quiz.titleAr : quiz.title}
                        </h3>
                      </div>

                      <div className="text-end">
                        <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 block">
                          {quiz.totalMarks} {language === 'ar' ? 'درجات' : 'Marks'}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {quiz.attemptsUsed} / {quiz.allowedAttempts} attempts
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <span>Deadline: {quiz.deadline}</span>
                      {quiz.lastScore !== undefined && (
                        <span className="font-bold text-blue-600 dark:text-blue-400">
                          Last: {quiz.lastScore} / {quiz.totalMarks} pts
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 pt-1">
                      {quiz.attemptsUsed > 0 ? (
                        <>
                          <button
                            onClick={() => {
                              startQuiz(quiz);
                              setIsQuizSubmitted(true);
                              setQuizScore(quiz.lastScore || 0);
                            }}
                            className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
                          >
                            {t.reviewQuiz}
                          </button>
                          {quiz.attemptsUsed < quiz.allowedAttempts && (
                            <button
                              onClick={() => startQuiz(quiz)}
                              className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>{t.retakeQuiz}</span>
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          onClick={() => startQuiz(quiz)}
                          className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition-all flex items-center justify-center gap-2"
                        >
                          <Play className="w-4 h-4 fill-white" />
                          <span>{t.startQuiz}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            /* ACTIVE QUIZ RUNNER OR REVIEW MODE */
            <div className="space-y-4">
              {/* Quiz Header Bar */}
              <div className="p-4 rounded-3xl bg-slate-900 text-white shadow-md space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest">
                      {activeQuiz.courseCode} · Assessment
                    </span>
                    <h3 className="text-sm font-bold text-white mt-0.5">
                      {language === 'ar' ? activeQuiz.titleAr : activeQuiz.title}
                    </h3>
                  </div>
                  {!isQuizSubmitted ? (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-300 font-mono text-xs font-extrabold">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span>
                        {Math.floor(quizTimer / 60)}:{(quizTimer % 60).toString().padStart(2, '0')}
                      </span>
                    </div>
                  ) : (
                    <div className="text-end">
                      <span className="text-xs text-blue-300 block">{t.quizResult}</span>
                      <span className="text-lg font-black text-emerald-400">
                        {quizScore} / {activeQuiz.totalMarks}
                      </span>
                    </div>
                  )}
                </div>

                {/* Question Bubbles Navigator */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {activeQuiz.questions.map((q, idx) => {
                    const isAnswered = Boolean(selectedAnswers[q.id]);
                    const isCorrect = selectedAnswers[q.id] === q.correctOptionId;
                    const isCurrent = currentQuestionIndex === idx;

                    return (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQuestionIndex(idx)}
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 transition-all ${
                          isCurrent ? 'ring-2 ring-blue-400 scale-110' : ''
                        } ${
                          isQuizSubmitted
                            ? isCorrect
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : isAnswered
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Review Filter Toggle when submitted */}
              {isQuizSubmitted && (
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    {language === 'ar' ? 'مراجعة نموذج الإجابة والشرح' : 'Answer Key & Detailed Explanations'}
                  </span>
                  <button
                    onClick={() => setReviewMistakesOnly(!reviewMistakesOnly)}
                    className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                      reviewMistakesOnly
                        ? 'bg-rose-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {t.mistakesOnly}
                  </button>
                </div>
              )}

              {/* Question Card */}
              {(() => {
                const q = activeQuiz.questions[currentQuestionIndex];
                const isSelected = selectedAnswers[q.id];
                const isCorrect = isSelected === q.correctOptionId;

                if (isQuizSubmitted && reviewMistakesOnly && isCorrect) {
                  return (
                    <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 text-xs text-slate-400">
                      <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500 mb-2" />
                      <span>{language === 'ar' ? 'هذا السؤال تمت الإجابة عليه بشكل صحيح!' : 'Question answered correctly.'}</span>
                    </div>
                  );
                }

                return (
                  <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>
                        {t.questionNumber} {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                      </span>
                      <span>{q.marks} Marks</span>
                    </div>

                    <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                      {language === 'ar' ? q.questionAr : q.question}
                    </h4>

                    {/* Options */}
                    <div className="space-y-2.5">
                      {q.options.map((opt) => {
                        const isChosen = isSelected === opt.id;
                        const isRightOpt = opt.id === q.correctOptionId;

                        let style = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';
                        if (isQuizSubmitted) {
                          if (isRightOpt) {
                            style = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                          } else if (isChosen && !isRightOpt) {
                            style = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 font-bold';
                          }
                        } else if (isChosen) {
                          style = 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-900 dark:text-blue-200 font-bold';
                        }

                        return (
                          <button
                            key={opt.id}
                            disabled={isQuizSubmitted}
                            onClick={() => handleSelectAnswer(q.id, opt.id)}
                            className={`w-full text-start p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 text-xs ${style}`}
                          >
                            <span>{language === 'ar' ? opt.textAr : opt.text}</span>
                            {isQuizSubmitted && isRightOpt && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            )}
                            {isQuizSubmitted && isChosen && !isRightOpt && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Feedback Box */}
                    {isQuizSubmitted && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs space-y-1">
                        <span className="font-bold text-amber-800 dark:text-amber-300 block flex items-center gap-1">
                          <HelpCircle className="w-3.5 h-3.5" />
                          {t.explanation}:
                        </span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {language === 'ar' ? q.explanationAr : q.explanation}
                        </p>
                      </div>
                    )}

                    {/* Bottom Navigation */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                      <button
                        disabled={currentQuestionIndex === 0}
                        onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                        className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-30"
                      >
                        {language === 'ar' ? 'السابق' : 'Previous'}
                      </button>

                      {currentQuestionIndex + 1 < activeQuiz.questions.length ? (
                        <button
                          onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                          className="py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                        >
                          {t.nextQuestion}
                        </button>
                      ) : !isQuizSubmitted ? (
                        <button
                          onClick={handleManualSubmitQuizAttempt}
                          className="py-2 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-all"
                        >
                          {t.submitQuiz}
                        </button>
                      ) : (
                        <button
                          onClick={() => setActiveQuiz(null)}
                          className="py-2 px-4 rounded-xl bg-slate-900 text-white text-xs font-bold"
                        >
                          {t.close}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Incomplete Quiz Error Prevention Confirmation Modal */}
          {showIncompleteWarning && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 text-center animate-in zoom-in-95">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 mx-auto flex items-center justify-center mb-3">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
                  {language === 'ar' ? 'تنبيه: أسئلة متبقية بدون إجابة!' : 'Warning: Unanswered Questions!'}
                </h3>
                <p className="text-xs text-slate-500 mb-4 leading-relaxed">
                  {language === 'ar'
                    ? `لديك عدد (${unansweredQuestionsCount}) أسئلة لم تقم بالإجابة عليها بعد. تسليم الاختبار الآن سيحسب هذه الأسئلة بدرجة صفر.`
                    : `You have ${unansweredQuestionsCount} unanswered question(s). Submitting now will grade unanswered questions as 0 marks.`}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowIncompleteWarning(false)}
                    className="flex-1 py-2 px-3 rounded-xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold text-xs"
                  >
                    {language === 'ar' ? 'الرجوع للإجابة' : 'Review Questions'}
                  </button>
                  <button
                    onClick={confirmSubmitQuizAnyway}
                    className="flex-1 py-2 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-xs"
                  >
                    {language === 'ar' ? 'تأكيد التسليم' : 'Submit Anyway'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* ========================================================= */}
      {/* TAB 2: QUESTION BANK PRACTICE MODE */}
      {/* ========================================================= */}
      {activeTab === 'question_bank' && (
        <div className="space-y-4">
          {!isPracticingBank ? (
            <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {t.practiceMode}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {language === 'ar'
                      ? 'تدريب فوري مع التغذية الراجعة والشرح لكل سؤال'
                      : 'Instant practice mode with answers and explanations'}
                  </p>
                </div>
              </div>

              {/* Topic Select */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {t.selectTopic}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {['All', 'Search & Knowledge Representation', 'Machine Learning Basics', 'Design Patterns'].map((topic) => (
                    <button
                      key={topic}
                      onClick={() => setSelectedTopic(topic)}
                      className={`p-3 rounded-2xl border text-start text-xs font-semibold transition-all ${
                        selectedTopic === topic
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => startPracticeBank(selectedTopic)}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>{language === 'ar' ? 'بدء جلسة التدريب الآن' : 'Start Question Bank Practice'}</span>
              </button>
            </div>
          ) : isBankCompleted ? (
            /* COMPLETION SCREEN */
            <div className="p-6 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t.congratulations}
              </h3>
              <p className="text-xs text-slate-500">
                {t.scoreSummary}:{' '}
                <strong className="text-emerald-600 text-sm">
                  {bankUserAnswers.filter((a) => a.isCorrect).length} / {bankPool.length} Correct
                </strong>
              </p>

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  onClick={() => startPracticeBank(selectedTopic)}
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                >
                  {t.retryAll}
                </button>
                <button
                  onClick={() => setIsPracticingBank(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold"
                >
                  {t.close}
                </button>
              </div>
            </div>
          ) : (
            /* 1-BY-1 QUESTION BANK CARD */
            (() => {
              const currentQ = bankPool[bankQuestionIndex];
              return (
                <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono">
                      {currentQ.courseCode} · {currentQ.topic}
                    </span>
                    <span className="font-semibold text-blue-600">
                      {bankQuestionIndex + 1} / {bankPool.length}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    {language === 'ar' ? currentQ.questionAr : currentQ.question}
                  </h4>

                  {/* Options */}
                  <div className="space-y-2">
                    {currentQ.options.map((opt) => {
                      const isSelected = bankAnswerSelected === opt.id;
                      const isCorrect = opt.id === currentQ.correctOptionId;

                      let optClass = 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200';
                      if (isBankAnswerRevealed) {
                        if (isCorrect) {
                          optClass = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                        } else if (isSelected && !isCorrect) {
                          optClass = 'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200 font-bold';
                        }
                      } else if (isSelected) {
                        optClass = 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-900 dark:text-blue-200 font-bold';
                      }

                      return (
                        <button
                          key={opt.id}
                          disabled={isBankAnswerRevealed}
                          onClick={() => setBankAnswerSelected(opt.id)}
                          className={`w-full text-start p-3.5 rounded-2xl border transition-all text-xs flex items-center justify-between gap-2 ${optClass}`}
                        >
                          <span>{language === 'ar' ? opt.textAr : opt.text}</span>
                          {isBankAnswerRevealed && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isBankAnswerRevealed && isSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate Explanation */}
                  {isBankAnswerRevealed && (
                    <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs space-y-1 animate-in fade-in">
                      <span className="font-bold text-blue-600 dark:text-blue-300 block">
                        {t.explanation}:
                      </span>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        {language === 'ar' ? currentQ.explanationAr : currentQ.explanation}
                      </p>
                    </div>
                  )}

                  {/* Action Controls */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setIsPracticingBank(false)}
                      className="py-1.5 px-3 rounded-xl text-xs text-slate-400 hover:text-slate-600 font-semibold"
                    >
                      {t.cancel}
                    </button>

                    {!isBankAnswerRevealed ? (
                      <button
                        disabled={!bankAnswerSelected}
                        onClick={handleBankSubmitAnswer}
                        className="py-2 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all disabled:opacity-40"
                      >
                        {t.submitAnswer}
                      </button>
                    ) : (
                      <button
                        onClick={handleBankNext}
                        className="py-2 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 transition-all"
                      >
                        <span>{t.nextQuestion}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 3: FILES & MATERIALS */}
      {/* ========================================================= */}
      {activeTab === 'materials' && (
        <div className="space-y-3">
          {filteredMaterials.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
              <FileText className="w-8 h-8 mx-auto text-blue-500 mb-2 opacity-50" />
              <p>{language === 'ar' ? 'لا توجد ملفات مرفوعة لهذه المادة' : 'No materials available for this subject.'}</p>
            </div>
          ) : (
            filteredMaterials.map((mat) => (
              <div
                key={mat.id}
                className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {mat.courseCode}
                      </span>
                      <span className="text-[10px] text-slate-400">Week {mat.week}</span>
                      {mat.isCachedOffline && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold flex items-center gap-0.5">
                          <Check className="w-2.5 h-2.5" /> {t.offlineSaved}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">
                      {mat.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 truncate">
                      {mat.topic} · {mat.size} · {mat.uploadDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => setPreviewMaterial(mat)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
                    title={t.previewFile}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      toggleMaterialOffline(mat.id);
                      showToast(
                        mat.isCachedOffline
                          ? (language === 'ar' ? 'تمت إزالة الملف من الذاكرة دون اتصال' : 'Removed from offline storage')
                          : (language === 'ar' ? 'تم حفظ الملف للوصول دون إنترنت' : 'Saved for offline access'),
                        'success'
                      );
                    }}
                    className={`p-2 rounded-xl transition-colors ${
                      mat.isCachedOffline
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600'
                    }`}
                    title={t.downloadPdf}
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 4: ONLINE MEETINGS */}
      {/* ========================================================= */}
      {activeTab === 'meetings' && (
        <div className="space-y-3">
          {filteredMeetings.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
              <Video className="w-8 h-8 mx-auto text-blue-500 mb-2 opacity-50" />
              <p>{language === 'ar' ? 'لا توجد جلسات بث مباشر لهذه المادة' : 'No online meetings found for this course.'}</p>
            </div>
          ) : (
            filteredMeetings.map((meet) => {
              const isLive = meet.status === 'live';

              return (
                <div
                  key={meet.id}
                  className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5">
                      <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 shrink-0">
                        <Video className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-slate-500">
                            {meet.courseCode}
                          </span>
                          {isLive && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white animate-pulse">
                              LIVE NOW
                            </span>
                          )}
                        </div>
                        <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                          {meet.title}
                        </h3>
                        <p className="text-[11px] text-slate-500">
                          {meet.instructor} · {meet.platform.toUpperCase()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1 font-mono">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {meet.date} · {meet.time} ({meet.duration})
                    </span>
                    {isLive ? (
                      <a
                        href={meet.joinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="py-1 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        <span>{t.joinLiveSession}</span>
                      </a>
                    ) : meet.recordingUrl ? (
                      <a
                        href={meet.recordingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
                      >
                        <Play className="w-3 h-3" />
                        <span>{t.watchRecording}</span>
                      </a>
                    ) : (
                      <span className="text-slate-400 font-medium">Scheduled</span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 5: ASSIGNMENTS */}
      {/* ========================================================= */}
      {activeTab === 'assignments' && (
        <div className="space-y-3">
          {filteredAssignments.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-400 text-xs">
              <UploadCloud className="w-8 h-8 mx-auto text-blue-500 mb-2 opacity-50" />
              <p>{language === 'ar' ? 'لا توجد تكليفات مطلوبة لهذه المادة' : 'No assignments listed for this subject.'}</p>
            </div>
          ) : (
            filteredAssignments.map((asg) => {
              const isGraded = asg.status === 'graded';
              const isSubmitted = asg.status === 'submitted';

              return (
                <div
                  key={asg.id}
                  className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono font-bold text-blue-600">
                        {asg.courseCode} · Max: {asg.maxScore} pts
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                        {language === 'ar' ? asg.titleAr : asg.title}
                      </h3>
                    </div>

                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                        isGraded
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : isSubmitted
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {asg.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {asg.instructions}
                  </p>

                  {isGraded && (
                    <div className="p-3 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 text-xs space-y-1">
                      <span className="font-bold text-blue-800 dark:text-blue-300">
                        {t.gradedScore}: {asg.earnedScore} / {asg.maxScore}
                      </span>
                      {asg.feedback && (
                        <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                          Feedback: {asg.feedback}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span>Deadline: {asg.deadline}</span>
                    {!isGraded && !isSubmitted && (
                      <button
                        onClick={() => {
                          setUploadingAsg(asg);
                          setAsgFileName(`solution_${asg.courseCode.toLowerCase()}.zip`);
                        }}
                        className="py-1 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
                      >
                        <UploadCloud className="w-3.5 h-3.5" />
                        <span>{t.uploadSubmission}</span>
                      </button>
                    )}
                    {isSubmitted && !isGraded && (
                      <span className="text-blue-600 font-semibold">
                        Submitted: {asg.submittedFileName}
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Material Preview Dialog */}
      {previewMaterial && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-blue-600">
                {previewMaterial.courseCode} · {previewMaterial.fileType.toUpperCase()}
              </span>
              <button
                onClick={() => setPreviewMaterial(null)}
                className="text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                {t.close}
              </button>
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {previewMaterial.title}
            </h3>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              <p>{previewMaterial.previewContent}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  toggleMaterialOffline(previewMaterial.id);
                  setPreviewMaterial(null);
                  showToast(
                    language === 'ar' ? 'تم تنزيل المحاضرة بنجاح' : 'Lecture file saved offline',
                    'success'
                  );
                }}
                className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t.downloadPdf}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Assignment Upload Dialog */}
      {uploadingAsg && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              {t.uploadSubmission}
            </h3>
            <p className="text-xs text-slate-500">
              {uploadingAsg.courseCode} - {uploadingAsg.title}
            </p>
            <input
              type="text"
              value={asgFileName}
              onChange={(e) => setAsgFileName(e.target.value)}
              placeholder="filename.zip"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono font-medium outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  if (!asgFileName.trim()) {
                    showToast(
                      language === 'ar' ? 'يرجى كتابة اسم الملف للرفع' : 'Please specify a filename',
                      'warning'
                    );
                    return;
                  }
                  submitAssignment(uploadingAsg.id, asgFileName || 'project_submission.zip');
                  setUploadingAsg(null);
                  showToast(
                    language === 'ar' ? 'تم تسليم التكليف بنجاح' : 'Assignment submitted successfully!',
                    'success'
                  );
                }}
                className="flex-1 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
              >
                {language === 'ar' ? 'تأكيد التسليم' : 'Submit File'}
              </button>
              <button
                onClick={() => setUploadingAsg(null)}
                className="py-2 px-3 text-xs text-slate-400 hover:text-slate-600"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
