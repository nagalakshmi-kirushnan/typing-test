function safeRound(value, decimals = 1) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function compareCharacters(targetText = "", typedText = "") {
  let correctChars = 0;
  let errorChars = 0;

  Array.from(typedText).forEach((character, index) => {
    if (targetText[index] === character) {
      correctChars += 1;
    } else {
      errorChars += 1;
    }
  });

  return {
    correctChars,
    errorChars,
    totalTypedChars: typedText.length,
  };
}

export function calculateTextMetrics(targetText, typedText, elapsedSeconds) {
  const safeTime = Math.max(elapsedSeconds, 1);
  const { correctChars, errorChars, totalTypedChars } = compareCharacters(
    targetText,
    typedText,
  );

  const wordsTyped = correctChars / 5;
  const wpm = safeRound((wordsTyped * 60) / safeTime, 1);
  const accuracy = totalTypedChars
    ? safeRound((correctChars / totalTypedChars) * 100, 1)
    : 0;

  return {
    wpm,
    accuracy,
    errors: errorChars,
    correctChars,
    totalTypedChars,
  };
}

export function flattenRecord(record) {
  return `${record.name}|${record.address}|${record.phone}`;
}

export function calculateDataEntryMetrics(targetRecord, typedRecord, elapsedSeconds) {
  const targetText = flattenRecord(targetRecord);
  const typedText = flattenRecord(typedRecord);
  const baseMetrics = calculateTextMetrics(targetText, typedText, elapsedSeconds);
  return baseMetrics;
}

export function validateDataEntryInput(record) {
  const validations = {
    name: "",
    address: "",
    phone: "",
  };

  if (record.name.trim().length < 3) {
    validations.name = "Name should be at least 3 characters.";
  }

  if (record.address.trim().length < 8) {
    validations.address = "Address should be at least 8 characters.";
  }

  if (!/^\d{10}$/.test(record.phone.trim())) {
    validations.phone = "Phone number must be 10 digits.";
  }

  return validations;
}

export function calculateAverage(values) {
  if (!values.length) {
    return 0;
  }

  const total = values.reduce((sum, currentValue) => sum + currentValue, 0);
  return safeRound(total / values.length, 1);
}
