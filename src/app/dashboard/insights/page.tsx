import { InsightsGenerator } from './components/insights-generator';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          AI Project Insights
        </h2>
        <p className="text-muted-foreground">
          Leverage Gemini AI to provide detailed insights, education, or guidance for your project tasks.
        </p>
      </div>
      <InsightsGenerator />
    </div>
  );
}
