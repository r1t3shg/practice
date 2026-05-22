"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { problems, TEST_HELPERS } from "../data/problems";

// Monaco needs to be client-only.
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-slate-900 text-sm text-slate-400">
      Loading editor…
    </div>
  ),
});

export default function Home() {
  const [screen, setScreen] = useState("start"); // 'start' | 'solve'
  const [current, setCurrent] = useState(0);

  // One editor buffer per problem, initialized to the starter code.
  const [code, setCode] = useState(() => problems.map((p) => p.starterCode));

  // Run state
  const [output, setOutput] = useState("");
  const [outputKind, setOutputKind] = useState("idle"); // 'idle'|'pass'|'fail'|'error'
  const [running, setRunning] = useState(false);

  // Track solved problems (this session only — resets on refresh)
  const [solved, setSolved] = useState(() => new Set());

  const problem = problems[current];
  const isSolved = solved.has(current);

  const stats = useMemo(
    () => ({ solved: solved.size, total: problems.length }),
    [solved]
  );

  function startSolving() {
    setScreen("solve");
    setCurrent(0);
    setOutput("");
    setOutputKind("idle");
  }

  function selectProblem(idx) {
    setCurrent(idx);
    setOutput("");
    setOutputKind("idle");
  }

  function resetCurrentCode() {
    setCode((prev) => {
      const next = [...prev];
      next[current] = problems[current].starterCode;
      return next;
    });
    setOutput("");
    setOutputKind("idle");
  }

  function updateCode(value) {
    setCode((prev) => {
      const next = [...prev];
      next[current] = value ?? "";
      return next;
    });
  }

  async function run({ withTests }) {
    if (running) return;
    setRunning(true);
    setOutput("Compiling & running on JetBrains Kotlin servers…");
    setOutputKind("idle");

    const userCode = code[current];
    const fullCode = withTests
      ? `${userCode}\n\n${TEST_HELPERS}\n\nfun main() {\n${problem.testCode}\n}\n`
      : userCode;

    try {
      const res = await fetch("/api/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: fullCode }),
      });
      const data = await res.json();

      if (!res.ok) {
        setOutput(
          `Could not reach the Kotlin compiler.\n${data?.error ?? ""}\n${data?.detail ?? ""}`.trim()
        );
        setOutputKind("error");
        return;
      }

      const { text, kind, allPassed } = formatResult(data, withTests);
      setOutput(text);
      setOutputKind(kind);
      if (withTests && allPassed) {
        setSolved((prev) => {
          const next = new Set(prev);
          next.add(current);
          return next;
        });
      }
    } catch (e) {
      setOutput(`Network error: ${e?.message ?? e}`);
      setOutputKind("error");
    } finally {
      setRunning(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {screen === "start" ? (
        <StartScreen total={problems.length} onStart={startSolving} />
      ) : (
        <SolveScreen
          problem={problem}
          problems={problems}
          current={current}
          onSelect={selectProblem}
          code={code[current]}
          onCodeChange={updateCode}
          onReset={resetCurrentCode}
          onRun={() => run({ withTests: false })}
          onTest={() => run({ withTests: true })}
          running={running}
          output={output}
          outputKind={outputKind}
          isSolved={isSolved}
          solvedSet={solved}
          stats={stats}
          onPrev={() => selectProblem(Math.max(0, current - 1))}
          onNext={() => selectProblem(Math.min(problems.length - 1, current + 1))}
          onHome={() => setScreen("start")}
        />
      )}
    </main>
  );
}

/* ----------------- Start Screen ----------------- */

function StartScreen({ total, onStart }) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-2xl items-center px-4 py-12">
      <div className="w-full animate-fade-in rounded-3xl bg-white p-8 shadow-xl ring-1 ring-indigo-100 sm:p-12">
        <div className="text-center">
          <div className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold text-white shadow-lg">
            Kt
          </div>
          <h1 className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
            Kotlin Practice
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            {total} hands-on coding problems. Write Kotlin in the editor, run it on real
            JetBrains servers, and watch hidden test cases tell you if you got it right.
          </p>
          <p className="mt-2 text-sm italic text-indigo-500">
            You've already aced the basics — time to write real code.
          </p>
          <button
            onClick={onStart}
            className="mt-8 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-500 hover:to-purple-500 hover:shadow-xl active:scale-[0.98] sm:w-auto sm:px-12"
          >
            Start Coding
          </button>
        </div>
      </div>
    </div>
  );
}

/* ----------------- Solve Screen ----------------- */

function SolveScreen({
  problem,
  problems,
  current,
  onSelect,
  code,
  onCodeChange,
  onReset,
  onRun,
  onTest,
  running,
  output,
  outputKind,
  isSolved,
  solvedSet,
  stats,
  onPrev,
  onNext,
  onHome,
}) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:py-8">
      {/* Top bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onHome}
          className="flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow">
            Kt
          </span>
          Kotlin Practice
        </button>
        <div className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-slate-700 shadow ring-1 ring-indigo-100">
          Solved <span className="font-bold text-indigo-600">{stats.solved}</span>
          <span className="text-slate-400"> / {stats.total}</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Left: problem panel */}
        <div className="flex flex-col gap-4">
          <ProblemPanel problem={problem} current={current} isSolved={isSolved} />
          <ProblemList
            problems={problems}
            current={current}
            solvedSet={solvedSet}
            onSelect={onSelect}
          />
        </div>

        {/* Right: editor + output */}
        <div className="flex flex-col gap-4">
          <EditorPanel
            code={code}
            onCodeChange={onCodeChange}
            onReset={onReset}
            onRun={onRun}
            onTest={onTest}
            running={running}
          />
          <OutputPanel output={output} kind={outputKind} />
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={onPrev}
              disabled={current === 0}
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              ← Previous
            </button>
            <span className="text-sm font-medium text-slate-500">
              Problem {current + 1} of {problems.length}
            </span>
            <button
              onClick={onNext}
              disabled={current === problems.length - 1}
              className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------- Problem Panel ----------------- */

function ProblemPanel({ problem, current, isSolved }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl ring-1 ring-indigo-100">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-600">
          #{current + 1}
        </span>
        <DifficultyBadge difficulty={problem.difficulty} />
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {problem.topic}
        </span>
        {isSolved && (
          <span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Solved
          </span>
        )}
      </div>
      <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">{problem.title}</h2>
      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700 sm:text-base">
        {problem.description}
      </p>

      {problem.examples?.length > 0 && (
        <div className="mt-4">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Examples
          </h3>
          <ul className="mt-2 space-y-2">
            {problem.examples.map((ex, i) => (
              <li
                key={i}
                className="rounded-xl bg-slate-50 p-3 font-mono text-xs text-slate-700 ring-1 ring-slate-100 sm:text-sm"
              >
                <span className="text-indigo-600">{ex.call}</span>
                <span className="text-slate-400"> → </span>
                <span className="text-purple-700">{ex.returns}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function DifficultyBadge({ difficulty }) {
  const map = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-800",
    "Medium-Hard": "bg-orange-100 text-orange-700",
    Hard: "bg-red-100 text-red-700",
  };
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        map[difficulty] ?? "bg-slate-100 text-slate-700"
      }`}
    >
      {difficulty}
    </span>
  );
}

/* ----------------- Problem List ----------------- */

function ProblemList({ problems, current, solvedSet, onSelect }) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-xl ring-1 ring-indigo-100">
      <h3 className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        All problems
      </h3>
      <div className="grid max-h-64 grid-cols-5 gap-2 overflow-y-auto sm:grid-cols-8 lg:max-h-48 lg:grid-cols-10">
        {problems.map((p, i) => {
          const isCurrent = i === current;
          const isDone = solvedSet.has(i);
          let cls =
            "flex aspect-square items-center justify-center rounded-lg text-xs font-bold transition ring-1";
          if (isCurrent) cls += " bg-indigo-600 text-white ring-indigo-600 shadow";
          else if (isDone) cls += " bg-green-100 text-green-700 ring-green-200 hover:bg-green-200";
          else cls += " bg-slate-50 text-slate-600 ring-slate-200 hover:bg-slate-100";
          return (
            <button key={p.id} onClick={() => onSelect(i)} className={cls} title={p.title}>
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------- Editor Panel ----------------- */

function EditorPanel({ code, onCodeChange, onReset, onRun, onTest, running }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-indigo-100">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Solution.kt
        </span>
        <button
          onClick={onReset}
          className="text-xs font-medium text-slate-500 transition hover:text-indigo-600"
        >
          Reset code
        </button>
      </div>
      <div className="h-[360px] sm:h-[420px]">
        <MonacoEditor
          height="100%"
          defaultLanguage="kotlin"
          value={code}
          theme="vs-dark"
          onChange={onCodeChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            tabSize: 4,
            insertSpaces: true,
            automaticLayout: true,
            wordWrap: "on",
          }}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3">
        <button
          onClick={onRun}
          disabled={running}
          className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow ring-1 ring-slate-200 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? "Running…" : "Run"}
        </button>
        <button
          onClick={onTest}
          disabled={running}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:from-indigo-500 hover:to-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {running ? "Testing…" : "Run Tests"}
        </button>
        <span className="ml-auto text-xs text-slate-400">
          Run = your code as-is · Run Tests = check against hidden cases
        </span>
      </div>
    </div>
  );
}

/* ----------------- Output Panel ----------------- */

function OutputPanel({ output, kind }) {
  const border = {
    pass: "ring-green-200",
    fail: "ring-red-200",
    error: "ring-red-300",
    idle: "ring-slate-200",
  }[kind];
  const header = {
    pass: { label: "All tests passed", color: "text-green-700 bg-green-50" },
    fail: { label: "Some tests failed", color: "text-red-700 bg-red-50" },
    error: { label: "Compile / runtime error", color: "text-red-700 bg-red-50" },
    idle: { label: "Output", color: "text-slate-600 bg-slate-50" },
  }[kind];

  return (
    <div className={`overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ${border}`}>
      <div
        className={`flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide ${header.color}`}
      >
        <span>{header.label}</span>
      </div>
      <pre className="max-h-72 overflow-auto whitespace-pre-wrap px-4 py-3 font-mono text-xs leading-relaxed text-slate-800 sm:text-sm">
        {output || "Press Run or Run Tests to see output here."}
      </pre>
    </div>
  );
}

/* ----------------- Output formatter ----------------- */

function formatResult(data, withTests) {
  // Compile errors
  const errorLines = [];
  if (data?.errors && typeof data.errors === "object") {
    for (const fileErrs of Object.values(data.errors)) {
      if (!Array.isArray(fileErrs)) continue;
      for (const e of fileErrs) {
        if (e?.severity === "ERROR") {
          const line = e?.interval?.start?.line;
          const lineNum = typeof line === "number" ? line + 1 : "?";
          errorLines.push(`Line ${lineNum}: ${e.message}`);
        }
      }
    }
  }

  // Program output (may contain <outStream> / <errStream> markers)
  const rawText = typeof data?.text === "string" ? data.text : "";
  const stdout = extractTag(rawText, "outStream");
  const stderr = extractTag(rawText, "errStream");

  const sections = [];
  if (errorLines.length) sections.push(["Errors", errorLines.join("\n")]);
  if (stdout.trim()) sections.push(["Output", stdout.replace(/\n$/, "")]);
  if (stderr.trim()) sections.push(["Stderr", stderr.replace(/\n$/, "")]);

  if (data?.exception) {
    const msg = data.exception?.message ?? "Unknown exception";
    const fullName = data.exception?.fullName ?? "Exception";
    sections.push(["Exception", `${fullName}: ${msg}`]);
  }

  let text;
  if (sections.length === 0) {
    text = "(no output)";
  } else if (sections.length === 1) {
    text = sections[0][1];
  } else {
    text = sections.map(([h, body]) => `── ${h} ──\n${body}`).join("\n\n");
  }

  // Classify result
  let kind = "idle";
  let allPassed = false;
  if (errorLines.length || data?.exception) {
    kind = "error";
  } else if (withTests) {
    allPassed = /All tests passed!/.test(stdout);
    kind = allPassed ? "pass" : "fail";
  }

  return { text, kind, allPassed };
}

function extractTag(text, tag) {
  const re = new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "g");
  let out = "";
  let m;
  while ((m = re.exec(text)) !== null) out += m[1];
  return out;
}
