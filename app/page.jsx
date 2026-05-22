"use client";

import { useState } from "react";
import { questions, TOPICS } from "../data/questions";

export default function Home() {
  // Screen: 'start' | 'quiz' | 'result'
  const [screen, setScreen] = useState("start");

  // Quiz progress state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null); // option chosen
  const [locked, setLocked] = useState(false);              // answer committed?
  const [score, setScore] = useState(0);

  // Per-question correctness for the topic breakdown on the result screen
  // each entry: { topic, correct: boolean }
  const [answers, setAnswers] = useState([]);

  // Small animation key so each new question fades in
  const [fadeKey, setFadeKey] = useState(0);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];

  function startQuiz() {
    setScreen("quiz");
    setCurrentIndex(0);
    setSelectedIndex(null);
    setLocked(false);
    setScore(0);
    setAnswers([]);
    setFadeKey((k) => k + 1);
  }

  function chooseOption(optionIndex) {
    if (locked) return; // already answered
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    setSelectedIndex(optionIndex);
    setLocked(true);
    if (isCorrect) setScore((s) => s + 1);
    setAnswers((prev) => [
      ...prev,
      { topic: currentQuestion.topic, correct: isCorrect }
    ]);
  }

  function nextQuestion() {
    if (currentIndex + 1 >= total) {
      setScreen("result");
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedIndex(null);
    setLocked(false);
    setFadeKey((k) => k + 1);
  }

  function restart() {
    setScreen("start");
    setCurrentIndex(0);
    setSelectedIndex(null);
    setLocked(false);
    setScore(0);
    setAnswers([]);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 py-8 sm:py-12">
      <div className="mx-auto w-full max-w-2xl">
        {screen === "start" && <StartScreen onStart={startQuiz} />}
        {screen === "quiz" && (
          <QuizScreen
            key={fadeKey}
            question={currentQuestion}
            index={currentIndex}
            total={total}
            selectedIndex={selectedIndex}
            locked={locked}
            score={score}
            answeredCount={answers.length}
            onChoose={chooseOption}
            onNext={nextQuestion}
          />
        )}
        {screen === "result" && (
          <ResultScreen score={score} total={total} answers={answers} onRestart={restart} />
        )}
      </div>
    </main>
  );
}

/* ---------------- Start Screen ---------------- */

function StartScreen({ onStart }) {
  return (
    <div className="animate-fade-in rounded-3xl bg-white p-8 shadow-xl ring-1 ring-indigo-100 sm:p-12">
      <div className="text-center">
        <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold text-white shadow-lg">
          Kt
        </div>
        <h1 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
          Kotlin Practice Quiz
        </h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">
          100 beginner Kotlin questions — pick the right answer for each.
        </p>
        <p className="mt-2 text-sm italic text-indigo-500">
          You've got this. One question at a time.
        </p>
        <button
          onClick={onStart}
          className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-500 hover:to-purple-500 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:px-12"
        >
          Start Quiz
        </button>
      </div>
    </div>
  );
}

/* ---------------- Quiz Screen ---------------- */

function QuizScreen({
  question,
  index,
  total,
  selectedIndex,
  locked,
  score,
  answeredCount,
  onChoose,
  onNext
}) {
  const progress = ((index + (locked ? 1 : 0)) / total) * 100;
  const correctIndex = question.correctIndex;

  return (
    <div className="animate-fade-in">
      {/* Top bar: progress + score */}
      <div className="mb-4 flex items-center justify-between text-sm font-medium text-slate-700">
        <span>
          Question <span className="text-indigo-600">{index + 1}</span> of {total}
        </span>
        <span className="rounded-full bg-white px-3 py-1 shadow ring-1 ring-indigo-100">
          Score:{" "}
          <span className="font-bold text-indigo-600">{score}</span>
          <span className="text-slate-400">/{answeredCount}</span>
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-indigo-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question card */}
      <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-indigo-100 sm:p-8">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          {question.topic}
        </span>
        <h2 className="mt-3 text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
          {question.question}
        </h2>

        {/* Options */}
        <div className="mt-6 space-y-3">
          {question.options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i); // A, B, C, D
            const isSelected = selectedIndex === i;
            const isCorrect = i === correctIndex;

            // Default styles
            let styles =
              "border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50";
            let letterStyles = "bg-slate-100 text-slate-600";

            if (locked) {
              if (isCorrect) {
                styles = "border-green-400 bg-green-50";
                letterStyles = "bg-green-500 text-white";
              } else if (isSelected && !isCorrect) {
                styles = "border-red-400 bg-red-50";
                letterStyles = "bg-red-500 text-white";
              } else {
                styles = "border-slate-200 bg-white opacity-60";
              }
            }

            return (
              <button
                key={i}
                onClick={() => onChoose(i)}
                disabled={locked}
                className={`flex w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-medium text-slate-800 transition disabled:cursor-not-allowed sm:text-base ${styles}`}
              >
                <span
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${letterStyles}`}
                >
                  {letter}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation + Next button */}
        {locked && (
          <div className="animate-fade-in mt-6">
            <div
              className={`rounded-2xl p-4 text-sm ${
                selectedIndex === correctIndex
                  ? "bg-green-50 text-green-900 ring-1 ring-green-200"
                  : "bg-red-50 text-red-900 ring-1 ring-red-200"
              }`}
            >
              <p className="mb-1 font-semibold">
                {selectedIndex === correctIndex ? "Correct!" : "Not quite."}
              </p>
              <p className="leading-relaxed">{question.explanation}</p>
            </div>
            <button
              onClick={onNext}
              className="mt-4 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-500 hover:to-purple-500 active:scale-[0.98]"
            >
              {index + 1 === total ? "See Results" : "Next Question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Result Screen ---------------- */

function ResultScreen({ score, total, answers, onRestart }) {
  const pct = Math.round((score / total) * 100);

  let tier;
  if (pct >= 90) tier = { title: "Kotlin Pro!", note: "You crushed it. Seriously impressive." };
  else if (pct >= 70) tier = { title: "Great job!", note: "Strong understanding — a little more polish and you're a pro." };
  else if (pct >= 50) tier = { title: "Solid start, keep practicing!", note: "Good foundation. Review the misses and run it again." };
  else tier = { title: "Don't worry, review and try again!", note: "Every expert started here. Read the explanations and retry — you'll level up fast." };

  // Build per-topic breakdown
  const breakdown = TOPICS.map((topic) => {
    const forTopic = answers.filter((a) => a.topic === topic);
    const right = forTopic.filter((a) => a.correct).length;
    return { topic, right, total: forTopic.length };
  });

  return (
    <div className="animate-fade-in rounded-3xl bg-white p-6 shadow-xl ring-1 ring-indigo-100 sm:p-10">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-700">You scored</h2>
        <p className="mt-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-6xl font-extrabold text-transparent sm:text-7xl">
          {score} <span className="text-3xl text-slate-400 sm:text-4xl">/ {total}</span>
        </p>
        <p className="mt-2 text-lg font-semibold text-indigo-600">{pct}%</p>

        <h3 className="mt-6 text-xl font-bold text-slate-900 sm:text-2xl">{tier.title}</h3>
        <p className="mt-2 text-slate-600">{tier.note}</p>
      </div>

      {/* Topic breakdown */}
      <div className="mt-8">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Breakdown by topic
        </h4>
        <ul className="mt-3 space-y-2">
          {breakdown.map((row) => {
            const rowPct = row.total > 0 ? (row.right / row.total) * 100 : 0;
            return (
              <li
                key={row.topic}
                className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-100"
              >
                <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                  <span>{row.topic}</span>
                  <span className="tabular-nums">
                    <span className="font-bold text-indigo-600">{row.right}</span>
                    <span className="text-slate-400"> / {row.total}</span>
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                    style={{ width: `${rowPct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <button
        onClick={onRestart}
        className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-500 hover:to-purple-500 active:scale-[0.98]"
      >
        Restart Quiz
      </button>
    </div>
  );
}
