import { useState } from "react";

const DT_DEFAULT = {
  CREATED:     "2026-05-01T10:00",
  EOL:         "2026-05-06T10:00",
  CURR_VC:     "",
  DEPTH:       "2",
  TZ:          "0",
  CurrentTime: "2026-05-02T10:00",
};

const IT1_DEFAULT = {
  IT1_ON: true,
  C11_VC: "10",
  HC11:   "72",
  HC12:   "72",
  HC13:   "72",
};

const IT2_DEFAULT = {
  IT2_ON: true,
  C21_VC: "20",
  HC21:   "96",
  HC22:   "96",
  HC23:   "96",
};

const CALC_INIT = {
  C11_DATE: "", C12_DATE: "", C13_DATE: "", IT1_SD: "",
  C21_DATE: "", C22_DATE: "", C23_DATE: "", IT2_SD: "",
};

const HITS_INIT = {
  C11_DATE: null, C12_DATE: null, C13_DATE: null,
  C21_DATE: null, C22_DATE: null, C23_DATE: null,
};

const WARNINGS_INIT = {
  C21_DATE: false,
  C22_DATE: false,
  C23_DATE: false,
};

const addH = (d, h) => new Date(d.getTime() + h * 3_600_000);
const subH = (d, h) => new Date(d.getTime() - h * 3_600_000);

const fmt = (d) => {
  if (!d || isNaN(d)) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}.${p(d.getMonth()+1)}.${d.getFullYear()} `
       + `${p(d.getHours())}:${p(d.getMinutes())}`;
};

const parseFmt = (s) => {
  if (!s) return null;
  if (s.includes(".")) {
    const [datePart, timePart] = s.split(" ");
    const [dd, mm, yyyy] = datePart.split(".");
    const [hh, min] = (timePart || "00:00").split(":");
    const d = new Date(+yyyy, +mm - 1, +dd, +hh, +min);
    return isNaN(d.getTime()) ? null : d;
  }
  const normalized = s.trim().replace(" ", "T");
  const d = new Date(normalized);
  return isNaN(d.getTime()) ? null : d;
};

export function useCalculator() {
  const [loan,     setLoan]     = useState(DT_DEFAULT);
  const [it1cfg,   setIt1cfg]   = useState(IT1_DEFAULT);
  const [it2cfg,   setIt2cfg]   = useState(IT2_DEFAULT);
  const [calc,     setCalc]     = useState(CALC_INIT);
  const [hits,     setHits]     = useState(HITS_INIT);
  const [warnings, setWarnings] = useState(WARNINGS_INIT);

  const setL  = (k, v) => setLoan  ((p) => ({ ...p, [k]: v }));
  const setI1 = (k, v) => setIt1cfg((p) => ({ ...p, [k]: v }));
  const setI2 = (k, v) => setIt2cfg((p) => ({ ...p, [k]: v }));

  const createIteration = () => {
    const cr    = new Date(loan.CREATED);
    const eol   = new Date(loan.EOL);
    const depth = parseInt(loan.DEPTH);
    const it1   = it1cfg.IT1_ON;
    const it2   = it2cfg.IT2_ON;

    let do1 = false;
    let do2 = false;

    if (depth === 2) {
      do1 = it1;
      do2 = it2;
    } else if (depth === 1) {
      if (!it1 && it2) { do2 = true; }
      else             { do1 = it1;  }
    }

    const next = { ...CALC_INIT };

    if (do1) {
      next.C11_DATE = fmt(addH(cr,  parseInt(it1cfg.HC11)));
      next.C12_DATE = fmt(addH(cr,  parseInt(it1cfg.HC12)));
      next.C13_DATE = fmt(subH(eol, parseInt(it1cfg.HC13)));
    }
    if (do2) {
      next.C21_DATE = fmt(addH(cr,  parseInt(it2cfg.HC21)));
      next.C22_DATE = fmt(addH(cr,  parseInt(it2cfg.HC22)));
      next.C23_DATE = fmt(subH(eol, parseInt(it2cfg.HC23)));
    }

    // Проверка пурпурных предупреждений
    const newWarnings = { ...WARNINGS_INIT };
    if (do1 && do2) {
      const d11 = parseFmt(next.C11_DATE);
      const d12 = parseFmt(next.C12_DATE);
      const d13 = parseFmt(next.C13_DATE);
      const d21 = parseFmt(next.C21_DATE);
      const d22 = parseFmt(next.C22_DATE);
      const d23 = parseFmt(next.C23_DATE);

      if (d11 && d21 && d11 >= d21) newWarnings.C21_DATE = true;
      if (d12 && d22 && d12 >= d22) newWarnings.C22_DATE = true;
      if (d13 && d23 && d13 >= d23) newWarnings.C23_DATE = true;
    }

    setCalc(next);
    setHits(HITS_INIT);
    setWarnings(newWarnings);
  };

  const runCalc = () => {
    const ct  = new Date(loan.CurrentTime);
    const tz  = parseInt(loan.TZ) || 0;
    const it1 = it1cfg.IT1_ON;
    const it2 = it2cfg.IT2_ON;

    const C11 = parseFmt(calc.C11_DATE);
    const C12 = parseFmt(calc.C12_DATE);
    const C13 = parseFmt(calc.C13_DATE);
    const C21 = parseFmt(calc.C21_DATE);
    const C22 = parseFmt(calc.C22_DATE);
    const C23 = parseFmt(calc.C23_DATE);

    const newCalc = {
      C11_DATE: calc.C11_DATE,
      C12_DATE: calc.C12_DATE,
      C13_DATE: calc.C13_DATE,
      C21_DATE: calc.C21_DATE,
      C22_DATE: calc.C22_DATE,
      C23_DATE: calc.C23_DATE,
      IT1_SD: "",
      IT2_SD: "",
    };

    const newHits = { ...HITS_INIT };

    let it1sd = null;
    if (it1) {
      const c1 = C11 ? ct > C11 : null;
      const c2 = C12 ? ct > C12 : null;
      const c3 = C13 ? ct > C13 : null;

      if (C11) newHits.C11_DATE = c1;
      if (C12) newHits.C12_DATE = c2;
      if (C13) newHits.C13_DATE = c3;

      if (c1 || c2 || c3) {
        it1sd = fmt(addH(ct, tz));
        newCalc.IT1_SD = it1sd;
      }
    }

    const it1Done = (it1 && it1sd !== null) || !it1;
    if (it1Done && it2) {
      const c4 = C21 ? ct > C21 : null;
      const c5 = C22 ? ct > C22 : null;
      const c6 = C23 ? ct > C23 : null;

      if (C21) newHits.C21_DATE = c4;
      if (C22) newHits.C22_DATE = c5;
      if (C23) newHits.C23_DATE = c6;

      if (c4 || c5 || c6) {
        newCalc.IT2_SD = fmt(addH(ct, tz));
      }
    }

    setCalc(newCalc);
    setHits(newHits);
  };

  const clearAll = () => {
    setCalc(CALC_INIT);
    setHits(HITS_INIT);
    setWarnings(WARNINGS_INIT);
  };

  return {
    loan,   setL,
    it1cfg, setI1,
    it2cfg, setI2,
    calc,   hits,   warnings,
    createIteration, runCalc, clearAll,
  };
}