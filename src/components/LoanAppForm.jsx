const inp = "w-full text-sm px-2.5 py-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-800 outline-none focus:border-blue-400 focus:bg-white transition-colors";

export function LoanAppForm({ loan, setL }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 mb-3">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-gray-400 mb-3">Заявка</p>

      <div className="grid grid-cols-3 gap-x-4 gap-y-3 mb-3">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Дата создания заявки</label>
          <input type="datetime-local" className={inp} value={loan.CREATED}
            onChange={e => setL("CREATED", e.target.value)} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Дата завершения заявки</label>
          <input type="datetime-local" className={inp} value={loan.EOL}
            onChange={e => setL("EOL", e.target.value)} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Текущее время</label>
          <input
            type="datetime-local"
            value={loan.CurrentTime}
            onChange={e => setL("CurrentTime", e.target.value)}
            style={{ background: "#eff6ff", border: "1px solid #93c5fd", color: "#1e40af" }}
            className="w-full text-sm px-2.5 py-1.5 rounded-lg outline-none focus:border-blue-500 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-x-4 gap-y-3">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Текущее кол-во просмотров</label>
          <input type="number" className={inp} min="0" value={loan.CURR_VC}
            onChange={e => setL("CURR_VC", e.target.value)} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Глубина ретеншна</label>
          <select className={inp} value={loan.DEPTH} onChange={e => setL("DEPTH", e.target.value)}>
            <option>0</option>
            <option>1</option>
            <option>2</option>
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-gray-500">Часовой пояс Клиента (0–10)</label>
          <input type="number" className={inp} min="0" max="10" value={loan.TZ}
            onChange={e => setL("TZ", e.target.value)} />
        </div>
      </div>
    </div>
  );
}