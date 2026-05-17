import { useCalculator } from "./hooks/useCalculator";
import { LoanAppForm } from "./components/LoanAppForm";
import { IterationConfig } from "./components/IterationConfig";
import { IterationResults } from "./components/IterationResults";

export default function App() {
  const calc = useCalculator();

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-base font-semibold text-gray-700 mb-4">LoanApp Calculator</h1>

        <LoanAppForm loan={calc.loan} setL={calc.setL} />
        <IterationConfig
          it1cfg={calc.it1cfg} setI1={calc.setI1}
          it2cfg={calc.it2cfg} setI2={calc.setI2}
        />

        <div className="flex gap-2 mb-3">
          <button
            onClick={calc.createIteration}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-blue-50 text-blue-800 border border-blue-200 hover:bg-blue-100 active:scale-95 transition-all">
            Планирование
          </button>
          <button
            onClick={calc.runCalc}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:scale-95 transition-all">
            Расчёт
          </button>
          <button
            onClick={calc.clearAll}
            className="px-4 py-2 text-sm font-medium rounded-lg bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 active:scale-95 transition-all">
            Очистка
          </button>
        </div>

        <IterationResults calc={calc.calc} hits={calc.hits} warnings={calc.warnings} />
      </div>
    </div>
  );
}