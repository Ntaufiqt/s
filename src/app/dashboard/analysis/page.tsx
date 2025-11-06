import { AnalysisTool } from "./components/analysis-tool";

export default function AnalysisPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Celestial Data Analysis
        </h2>
        <p className="text-muted-foreground">
          Leverage AXIOM.AI to analyze complex environmental data and receive
          tailored recommendations.
        </p>
      </div>
      <AnalysisTool />
    </div>
  );
}
