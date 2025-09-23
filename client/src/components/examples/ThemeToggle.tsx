import ThemeToggle from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="flex items-center justify-center p-8 space-x-4">
      <span className="text-sm text-muted-foreground">Toggle between light and dark themes:</span>
      <ThemeToggle />
    </div>
  );
}