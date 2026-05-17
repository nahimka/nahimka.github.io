function getStyle(hit) {
  if (hit === true)  return { background: "#f0fdf4", border: "1px solid #4ade80", color: "#166534" };
  if (hit === false) return { background: "#fef2f2", border: "1px solid #fca5a5", color: "#991b1b" };
  return { background: "#f3f4f6", border: "1px solid #e5e7eb", color: "#9ca3af" };
}

const blueStyle   = { background: "#eff6ff", border: "1px solid #93c5fd",  color: "#1e40af" };
const purpleBorder = "2px solid #a21caf";

function RField({ label, value, hit, style: overrideStyle, warning }) {
  const baseStyle = overrideStyle ?? getStyle(hit);
  const finalStyle = warning
    ? { ...baseStyle, border: purpleBorder }
    : baseStyle;

  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] font-medium text-gray-500">{label}</label>
      <input
        readOnly
        value={value ?? ""}
        placeholder="—"
        style={finalStyle}
        className="w-full text-xs px-2.5 py-1.5 rounded-lg cursor-default outline-none transition-colors"
      />
    </div>
  );
}

export function IterationResults({ calc, hits, warnings }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-4">

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
          Итерация 1
        </p>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <RField label="По просмотрам"    value={calc.C11_DATE} hit={hits.C11_DATE} />
          <RField label="По 1-му скорингу" value={calc.C12_DATE} hit={hits.C12_DATE} />
          <RField label="По сроку жизни"   value={calc.C13_DATE} hit={hits.C13_DATE} />
        </div>
        <RField label="IT1_STARTING_DATE" value={calc.IT1_SD} hit={null} style={blueStyle} />
      </div>

      <div className="border-t border-gray-100 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">
          Итерация 2
        </p>
        <div className="grid grid-cols-3 gap-2 mb-2">
          <RField label="По просмотрам"    value={calc.C21_DATE} hit={hits.C21_DATE} warning={warnings.C21_DATE} />
          <RField label="По 1-му скорингу" value={calc.C22_DATE} hit={hits.C22_DATE} warning={warnings.C22_DATE} />
          <RField label="По сроку жизни"   value={calc.C23_DATE} hit={hits.C23_DATE} warning={warnings.C23_DATE} />
        </div>
        <RField label="IT2_STARTING_DATE" value={calc.IT2_SD} hit={null} style={blueStyle} />
      </div>

    </div>
  );
}