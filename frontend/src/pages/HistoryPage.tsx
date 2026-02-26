import { YearCandleChart } from "../components/charts/YearCandleChart";

const sampleData = [
  { label: "January", income: 1000, expense: 800 },
  { label: "February", income: 1200, expense: 950 },
  { label: "March", income: 900, expense: 1000 },
  { label: "April", income: 1500, expense: 1100 },
  // ועוד חודשים...
];
export default function HistoryPage() {
  return (
    <div style={{ width: "100%", height: "500px" }}>
      <YearCandleChart data={sampleData} />
    </div>
  );
}