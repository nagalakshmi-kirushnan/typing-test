function getCharClass(targetChar, typedChar, isActive) {
  if (typedChar == null) {
    return isActive
      ? "bg-brand-100 text-brand-800 dark:bg-brand-900/40 dark:text-brand-200"
      : "text-slate-500 dark:text-slate-400";
  }

  if (typedChar === targetChar) {
    return "text-emerald-600 dark:text-emerald-300";
  }

  return "rounded-sm bg-rose-100 text-rose-600 dark:bg-rose-900/30 dark:text-rose-300";
}

function TypingHighlighter({ targetText, typedText }) {
  return (
    <p className="whitespace-pre-wrap break-words rounded-xl border border-slate-200 bg-slate-50/90 p-4 font-medium leading-7 dark:border-slate-700 dark:bg-slate-900">
      {Array.from(targetText).map((character, index) => (
        <span
          key={`${character}-${index}`}
          className={getCharClass(character, typedText[index], index === typedText.length)}
        >
          {character}
        </span>
      ))}
    </p>
  );
}

export default TypingHighlighter;
