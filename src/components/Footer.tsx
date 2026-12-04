import { Link } from 'react-router-dom';
import { UtensilsCrossed, Mail, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Rescue<span className="text-primary-400">Plate</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              Turning surplus food into community impact. We connect restaurants,
              caterers, and grocers with the people who need good food most.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-neutral-500">
              <Heart className="h-4 w-4 text-accent-500" />
              Built for a hackathon, meant for the world.
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ['Home', '/'],
                ['About Us', '/#about'],
                ['Features', '/#features'],
                ['Services', '/#services'],
                ['Contact', '/#contact'],
              ].map(([label, to]) => (
                <li key={label}>
                  {to === '/' ? (
                    <Link to="/" className="transition-colors hover:text-primary-400">
                      {label}
                    </Link>
                  ) : (
                    <a
                      href={`#${to.slice(2)}`}
                      className="transition-colors hover:text-primary-400"
                    >
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Get Involved
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/signup" className="transition-colors hover:text-primary-400">
                  Create an account
                </Link>
              </li>
              <li>
                <Link to="/login" className="transition-colors hover:text-primary-400">
                  Log in
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="transition-colors hover:text-primary-400">
                  Your dashboard
                </Link>
              </li>
            </ul>
            <p className="mt-6 flex items-center gap-2 text-sm text-neutral-500">
              <Mail className="h-4 w-4" />
              hello@rescueplate.org
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} RescuePlate. Every plate rescued is a
          story of hope.
        </div>
      </div>
    </footer>
  );
}
