import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Stethoscope, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="container flex min-h-[70vh] items-center justify-center py-20">
      <div className="mx-auto max-w-md text-center">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700">
          <Stethoscope className="h-8 w-8" />
        </div>
        <h1 className="mt-6 font-display text-4xl font-extrabold text-foreground">
          404
        </h1>
        <p className="mt-3 text-muted-foreground">
          This page doesn&apos;t exist. Let&apos;s get you back on track.
        </p>
        <Button asChild className="mt-8 rounded-full">
          <Link to="/">
            <ArrowLeft className="h-4 w-4" />
            Return to home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
