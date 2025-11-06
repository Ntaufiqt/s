import { InsightsGenerator } from './components/insights-generator';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          AI-Driven Ecological Insights
        </h2>
        <p className="text-muted-foreground">
          Provide planetary data to AXIOM.AI to generate ecological insights
          and recommendations.
        </p>
      </div>
      <InsightsGenerator />
    </div>
  );
}
