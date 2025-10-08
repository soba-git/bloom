import Button from "@/components/ui/button";

export default function PracticePage() {
  return (
    <div>
      <h1 className="text-xl font-semibold">Practice</h1>
      (
    <section className="max-w-4xl mx-auto py-10 px-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-900">
        Button Variants Showcase
      </h2>

      {/* Variants */}
      <div className="space-y-8">
        <div>
          <h3 className="font-medium mb-3 text-gray-700">Variants</h3>
          <div className="flex flex-wrap gap-3">
            <Button >Default</Button>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondaryOutline">Secondary Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button disabled>Disabled</Button>
          </div>
        </div>

        {/* Sizes */}
        <div>
          <h3 className="font-medium mb-3 text-gray-700">Sizes</h3>
          <div className="flex flex-wrap gap-3 items-center">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" variant="outline">
              ⚙️
            </Button>
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}


