import { SimulationForm } from './components/simulation-form';

export default function SimulatorPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Environmental Intervention Simulator
        </h2>
        <p className="text-muted-foreground">
          Use AXIOM.AI to simulate the effects of environmental interventions
          and predict their outcomes.
        </p>
      </div>
      <SimulationForm />
    </div>
  );
}
