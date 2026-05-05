import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import DataEntryForm from "../components/DataEntryForm";
import MetricCard from "../components/MetricCard";
import TimerProgressBar from "../components/TimerProgressBar";
import TypingHighlighter from "../components/TypingHighlighter";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  DATA_ENTRY_RECORDS,
  LOCAL_STORAGE_KEYS,
  PARAGRAPH_SAMPLES,
  TIME_OPTIONS,
} from "../utils/constants";
import {
  calculateDataEntryMetrics,
  calculateTextMetrics,
  validateDataEntryInput,
} from "../utils/metrics";

const emptyDataRecord = {
  name: "",
  address: "",
  phone: "",
};

function pickRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function TypingTestPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("typing");
  const [duration, setDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isRunning, setIsRunning] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [targetText, setTargetText] = useState(() => pickRandom(PARAGRAPH_SAMPLES));
  const [targetRecord, setTargetRecord] = useState(() => pickRandom(DATA_ENTRY_RECORDS));
  const [dataInput, setDataInput] = useState(emptyDataRecord);
  const [userName] = useLocalStorage(LOCAL_STORAGE_KEYS.userName, "Guest Typist");
  const [, setHistory] = useLocalStorage(LOCAL_STORAGE_KEYS.history, []);

  const typingInputRef = useRef(null);
  const nameInputRef = useRef(null);
  const addressInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const hasSubmittedRef = useRef(false);

  useEffect(() => {
    if (!isRunning) {
      setTimeLeft(duration);
    }
  }, [duration, isRunning]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    if (mode === "typing") {
      typingInputRef.current?.focus();
      return;
    }

    nameInputRef.current?.focus();
  }, [isRunning, mode]);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setTimeLeft((currentTimeLeft) => Math.max(0, currentTimeLeft - 1));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning]);

  const finishTest = useCallback(() => {
    if (hasSubmittedRef.current) {
      return;
    }

    hasSubmittedRef.current = true;
    const elapsedSeconds = duration;
    const coreMetrics =
      mode === "typing"
        ? calculateTextMetrics(targetText, typedText, elapsedSeconds)
        : calculateDataEntryMetrics(targetRecord, dataInput, elapsedSeconds);

    const validationErrors =
      mode === "data-entry"
        ? Object.values(validateDataEntryInput(dataInput)).filter(Boolean).length
        : 0;

    const result = {
      id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}`,
      userName: userName?.trim() || "Guest Typist",
      mode,
      duration,
      wpm: coreMetrics.wpm,
      accuracy: coreMetrics.accuracy,
      errors: coreMetrics.errors + validationErrors,
      createdAt: new Date().toISOString(),
    };

    setHistory((currentHistory) => [result, ...currentHistory].slice(0, 50));
    window.localStorage.setItem(LOCAL_STORAGE_KEYS.lastResult, JSON.stringify(result));
    setIsRunning(false);
    navigate("/result", { state: { result } });
  }, [dataInput, duration, mode, navigate, setHistory, targetRecord, targetText, typedText, userName]);

  useEffect(() => {
    if (isRunning && timeLeft === 0) {
      finishTest();
    }
  }, [finishTest, isRunning, timeLeft]);

  const liveElapsedSeconds = isRunning ? Math.max(1, duration - timeLeft) : 1;
  const validation = useMemo(() => validateDataEntryInput(dataInput), [dataInput]);
  const liveMetrics = useMemo(
    () =>
      mode === "typing"
        ? calculateTextMetrics(targetText, typedText, liveElapsedSeconds)
        : calculateDataEntryMetrics(targetRecord, dataInput, liveElapsedSeconds),
    [dataInput, liveElapsedSeconds, mode, targetRecord, targetText, typedText],
  );
  const validationErrorCount = useMemo(
    () => Object.values(validation).filter(Boolean).length,
    [validation],
  );
  const liveErrorCount = mode === "data-entry" ? liveMetrics.errors + validationErrorCount : liveMetrics.errors;

  const handleStartOrRestart = () => {
    hasSubmittedRef.current = false;
    setTimeLeft(duration);

    if (mode === "typing") {
      setTargetText(pickRandom(PARAGRAPH_SAMPLES));
      setTypedText("");
    } else {
      setTargetRecord(pickRandom(DATA_ENTRY_RECORDS));
      setDataInput(emptyDataRecord);
    }

    setIsRunning(true);
  };

  const handleModeChange = (nextMode) => {
    if (isRunning) {
      return;
    }

    setMode(nextMode);
    setTypedText("");
    setDataInput(emptyDataRecord);
  };

  const handleDataInputChange = (field, value) => {
    setDataInput((currentRecord) => ({
      ...currentRecord,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Typing Test</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Select a mode, pick a timer, and measure your speed with live performance metrics.
        </p>
      </header>

      <section className="surface-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Mode
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleModeChange("typing")}
                disabled={isRunning}
                className={`chip-button ${mode === "typing" ? "chip-button-active" : ""}`}
              >
                Paragraph Mode
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("data-entry")}
                disabled={isRunning}
                className={`chip-button ${mode === "data-entry" ? "chip-button-active" : ""}`}
              >
                Data Entry Mode
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Timer
            </p>
            <div className="flex flex-wrap gap-2">
              {TIME_OPTIONS.map((seconds) => (
                <button
                  key={seconds}
                  type="button"
                  disabled={isRunning}
                  onClick={() => setDuration(seconds)}
                  className={`chip-button ${duration === seconds ? "chip-button-active" : ""}`}
                >
                  {seconds}s
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleStartOrRestart}
              className="rounded-xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-500 dark:text-slate-950 dark:hover:bg-brand-400"
            >
              {isRunning ? "Restart Test" : "Start Test"}
            </button>
            <button
              type="button"
              onClick={finishTest}
              disabled={!isRunning}
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:border-brand-400 dark:hover:text-brand-300"
            >
              Finish Now
            </button>
          </div>
        </div>
      </section>

      <TimerProgressBar timeLeft={timeLeft} totalSeconds={duration} isRunning={isRunning} />

      <section className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="WPM" value={liveMetrics.wpm} helperText="Words per minute" tone="primary" />
        <MetricCard
          label="Accuracy"
          value={`${liveMetrics.accuracy}%`}
          helperText="Correct character ratio"
          tone="success"
        />
        <MetricCard label="Errors" value={liveErrorCount} helperText="Mistyped characters" tone="danger" />
      </section>

      {mode === "typing" ? (
        <section className="space-y-4">
          <article className="surface-card">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Reference Text</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Correct characters are green and mistakes are highlighted in red.
            </p>
            <div className="mt-4">
              <TypingHighlighter targetText={targetText} typedText={typedText} />
            </div>
          </article>

          <article className="surface-card">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Your Input</h2>
            <textarea
              ref={typingInputRef}
              className="input-shell mt-3 min-h-36 resize-y font-medium leading-6"
              value={typedText}
              onChange={(event) => setTypedText(event.target.value)}
              disabled={!isRunning}
              autoFocus={false}
              placeholder={
                isRunning
                  ? "Start typing the reference text..."
                  : "Press Start Test to enable typing input."
              }
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Typed Characters: {typedText.length}</span>
              <span>Target Length: {targetText.length}</span>
            </div>
          </article>
        </section>
      ) : (
        <DataEntryForm
          targetRecord={targetRecord}
          inputRecord={dataInput}
          validation={validation}
          onChange={handleDataInputChange}
          isRunning={isRunning}
          inputRefs={{
            name: nameInputRef,
            address: addressInputRef,
            phone: phoneInputRef,
          }}
        />
      )}
    </div>
  );
}

export default TypingTestPage;
