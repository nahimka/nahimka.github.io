const inp = "w-full text-sm px-2.5 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:bg-white transition-colors disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-default";

function IterBlock({ title, on, onToggle, onId, vcId, h1Id, h2Id, h3Id, vcLabel, h1L, h2L, h3L, cfg, setI }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-2">{title}</p>
      <label className="flex items-center gap-2 mb-3 cursor-pointer">
        <input type="checkbox" className="w-3.5 h-3.5 accent-blue-600" checked={on} onChange={e => onToggle(e.target.checked)} />
        <span className="text-xs text-gray-700">Итерация включена</span>
      </label>
      <div className="flex flex-col gap-2.5">
        {[
          [vcId, vcLabel, cfg[vcId]],
          [h1Id, h1L, cfg[h1Id]],
          [h2Id, h2L, cfg[h2Id]],
          [h3Id, h3L, cfg[h3Id]],
        ].map(([k, label, val]) => (
          <div key={k} className="flex flex-col gap-1">
            <label className="text-[11px] font-medium text-gray-500">{label}</label>
            <input type="number" className={inp} min="0" disabled={!on} value={val} onChange={e => setI(k, e.target.value)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function IterationConfig({ it1cfg, setI1, it2cfg, setI2 }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-3">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Конфигурационные параметры</p>
      <div className="grid grid-cols-2 gap-6">
        <IterBlock
          title="Итерация 1" on={it1cfg.IT1_ON}
          onToggle={v => setI1("IT1_ON", v)}
          vcId="C11_VC" vcLabel="Количество просмотров"
          h1Id="HC11" h1L="Часов по просмотрам"
          h2Id="HC12" h2L="Часов с 1-го скоринга"
          h3Id="HC13" h3L="Часов до окончания срока жизни"
          cfg={it1cfg} setI={setI1}
        />
        <IterBlock
          title="Итерация 2" on={it2cfg.IT2_ON}
          onToggle={v => setI2("IT2_ON", v)}
          vcId="C21_VC" vcLabel="Количество просмотров"
          h1Id="HC21" h1L="Часов по просмотрам"
          h2Id="HC22" h2L="Часов с 1-го скоринга"
          h3Id="HC23" h3L="Часов до окончания срока жизни"
          cfg={it2cfg} setI={setI2}
        />
      </div>
    </div>
  );
}