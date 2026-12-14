import { BookOpen, Compass, Eye, Flame, Flower2, Globe, Hourglass, Landmark, Scale, Sparkles, Sprout, type LucideProps } from "lucide-react";

const icons = { BookOpen, Compass, Eye, Flame, Flower2, Globe, Hourglass, Landmark, Scale, Sparkles, Sprout };

export function PathIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = icons[name as keyof typeof icons] ?? BookOpen;
  return <Icon {...props} />;
}
