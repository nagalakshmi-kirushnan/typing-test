const dataFields = [
  { id: "name", label: "Name", type: "text", placeholder: "Type full name" },
  {
    id: "address",
    label: "Address",
    type: "text",
    placeholder: "Type full address",
  },
  { id: "phone", label: "Phone", type: "tel", placeholder: "Type 10-digit phone number" },
];

function getInputStateClass(targetValue, inputValue) {
  if (!inputValue) {
    return "border-slate-300 dark:border-slate-700";
  }

  if (targetValue === inputValue) {
    return "border-emerald-400 ring-2 ring-emerald-200 dark:border-emerald-500 dark:ring-emerald-900/50";
  }

  return "border-rose-400 ring-2 ring-rose-200 dark:border-rose-500 dark:ring-rose-900/40";
}

function DataEntryForm({
  targetRecord,
  inputRecord,
  validation,
  onChange,
  isRunning,
  inputRefs,
}) {
  const handleFieldKeyDown = (event, fieldIndex) => {
    if (event.key !== "Enter") {
      return;
    }

    event.preventDefault();
    const nextField = dataFields[fieldIndex + 1];
    if (!nextField) {
      return;
    }

    inputRefs[nextField.id]?.current?.focus();
  };

  return (
    <section className="space-y-4">
      <div className="surface-card">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Reference Data
        </h3>
        <div className="mt-3 grid gap-2 text-sm text-slate-700 dark:text-slate-300">
          <p>
            <span className="font-semibold">Name:</span> {targetRecord.name}
          </p>
          <p>
            <span className="font-semibold">Address:</span> {targetRecord.address}
          </p>
          <p>
            <span className="font-semibold">Phone:</span> {targetRecord.phone}
          </p>
        </div>
      </div>

      <div className="surface-card">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
          Enter Data
        </h3>
        <div className="mt-4 space-y-3">
          {dataFields.map((field, index) => (
            <label key={field.id} className="block">
              <span className="mb-1 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                {field.label}
              </span>
              <input
                ref={inputRefs[field.id]}
                type={field.type}
                className={[
                  "input-shell",
                  getInputStateClass(targetRecord[field.id], inputRecord[field.id]),
                ].join(" ")}
                value={inputRecord[field.id]}
                onChange={(event) => onChange(field.id, event.target.value)}
                onKeyDown={(event) => handleFieldKeyDown(event, index)}
                disabled={!isRunning}
                placeholder={field.placeholder}
                autoComplete="off"
              />
              {validation[field.id] ? (
                <span className="mt-1 block text-xs text-rose-600 dark:text-rose-300">
                  {validation[field.id]}
                </span>
              ) : null}
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DataEntryForm;
