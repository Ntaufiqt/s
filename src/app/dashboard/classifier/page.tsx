import { WasteClassifierTool } from "./components/classifier-tool";

export default function ClassifierPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">
          Waste Sorting Visual Classifier
        </h2>
        <p className="text-muted-foreground">
          Upload an image of a waste item to get local Malaysian recycling guidance.
        </p>
      </div>
      <WasteClassifierTool />
    </div>
  );
}
