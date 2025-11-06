import { InsightsGenerator } from './components/insights-generator';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Gemini AI Insight & Coaching
        </h2>
        <p className="text-muted-foreground">
          Leverage Gemini AI to provide detailed insights, education, or guidance aligned with your preferences.
        </p>
      </div>
      <InsightsGenerator />
    </div>
  );
}
