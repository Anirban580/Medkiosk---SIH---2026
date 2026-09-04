import { Link } from "react-router-dom";
import { Stethoscope, ShieldCheck, Languages, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/70 bg-ink-950 text-ink-100">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display font-extrabold text-lg text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-white">
              <Stethoscope className="h-5 w-5" />
            </span>
            MediKiosk
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
            An AI-powered clinical history platform that lets patients tell
            their story once — by voice or touch — so physicians spend their
            time on care, not transcription.
          </p>
          <div className="mt-5 flex items-center gap-4 text-xs text-ink-300">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-teal-400" />
              DPDP &amp; ABDM aligned
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Languages className="h-4 w-4 text-teal-400" />
              Multilingual by design
            </span>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Platform</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-300">
            <li>
              <Link to="/kiosk" className="hover:text-white">
                Kiosk Demo
              </Link>
            </li>
            <li>
              <Link to="/hospitals" className="hover:text-white">
                For Hospitals
              </Link>
            </li>
            <li>
              <Link to="/ayush" className="hover:text-white">
                AYUSH Care Mode
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Company</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-300">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Request a Demo
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Privacy &amp; Consent
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Get in touch</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-300">
            <li className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-teal-400" />
              hello@medikiosk.health
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} MediKiosk. All rights reserved.</p>
          <p>Built for India&apos;s hospitals, in every Indian language.</p>
        </div>
      </div>
    </footer>
  );
}
