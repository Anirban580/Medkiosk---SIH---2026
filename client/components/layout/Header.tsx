import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Stethoscope,
  ArrowRight,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/kiosk", label: "Kiosk Demo" },
  { to: "/hospitals", label: "For Hospitals" },
  { to: "/ayush", label: "AYUSH Care" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-lg">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display font-extrabold text-lg text-foreground"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-glow">
            <Stethoscope className="h-5 w-5" />
          </span>

          MediKiosk
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-4 py-2 text-sm font-medium text-foreground/70 transition-colors hover:bg-secondary hover:text-foreground",
                  isActive && "bg-secondary text-foreground",
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Login + Request Demo */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            asChild
            variant="outline"
            size="icon"
            className="h-9 w-9 rounded-full"
            title="Login"
          >
            <Link to="/email-login" aria-label="Login">
              <UserRound className="h-4 w-4" />
            </Link>
          </Button>

          <Button asChild size="sm" className="rounded-full px-5">
            <Link to="/contact">
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          className="grid h-10 w-10 place-items-center rounded-lg text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t border-border/70 bg-background lg:hidden">
          <nav className="container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/80 hover:bg-secondary",
                    isActive && "bg-secondary text-foreground",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Mobile Login */}
            <Button
              asChild
              variant="outline"
              className="mt-2 rounded-full"
            >
              <Link
                to="/email-login"
                onClick={() => setOpen(false)}
              >
                <UserRound className="h-4 w-4" />
                Login
              </Link>
            </Button>

            {/* Mobile Request Demo */}
            <Button asChild className="mt-2 rounded-full">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
              >
                Request a Demo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
