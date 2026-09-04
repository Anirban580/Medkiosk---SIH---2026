import { Link } from "react-router-dom";
import { LucideIcon, Sparkles, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export default function PlaceholderPage({
  title,
  description,
  icon: Icon = Sparkles,
}: PlaceholderPageProps) {
  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700">
          <Icon className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-extrabold text-foreground">
          {title}
        </h1>
        <p className="mt-3 text-muted-foreground">{description}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          This page is a placeholder — keep prompting to describe what should
          live here and it'll be built out.
        </p>
        <Button asChild className="mt-8 rounded-full">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </Button>
      </div>
    </div>
  );
}
