import { createFileRoute } from "@tanstack/react-router";
import { DemoComponents } from "~/components/DemoComponents";
import { ThemeToggle } from "~/components/ThemeToggle";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <main className="container mx-auto p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            TanStack Themes Demo
          </h1>
          <p className="text-muted-foreground mt-2 ml-2">
            Explore dynamic theming across all UI components
          </p>
        </div>
        <ThemeToggle />
      </div>

      <DemoComponents />
    </main>
  );
}
