import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, UtensilsCrossed, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/#about' },
  { label: 'Features', to: '/#features' },
  { label: 'Services', to: '/#services' },
  { label: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { session, signOut } = useAuth();
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/');
    requestAnimationFrame(() => window.scrollTo(0, 0));
  };

  const handleNav = (to: string) => {
    setOpen(false);
    if (to.startsWith('/#')) {
      const id = to.slice(2);
      if (window.location.pathname !== '/') {
        navigate('/');
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(to);
      window.scrollTo(0, 0);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    goHome();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/85 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={goHome} className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-md shadow-primary-600/25">
            <UtensilsCrossed className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold text-neutral-900">
            Rescue<span className="text-primary-600">Plate</span>
          </span>
        </button>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) =>
            link.to === '/' ? (
              <NavLink
                key={link.label}
                to="/"
                onClick={() => window.scrollTo(0, 0)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-primary-700'
                      : 'text-neutral-600 hover:text-primary-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ) : (
              <button
                key={link.label}
                onClick={() => handleNav(link.to)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-primary-700"
              >
                {link.label}
              </button>
            )
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {session ? (
            <>
              <button
                onClick={() => {
                  navigate('/dashboard');
                  window.scrollTo(0, 0);
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-primary-700"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </button>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:text-error-600"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => window.scrollTo(0, 0)}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-neutral-700 transition-colors hover:text-primary-700"
              >
                Log In
              </Link>
              <Link
                to="/signup"
                onClick={() => window.scrollTo(0, 0)}
                className="rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary-600/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-neutral-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) =>
              link.to === '/' ? (
                <NavLink
                  key={link.label}
                  to="/"
                  onClick={() => {
                    setOpen(false);
                    window.scrollTo(0, 0);
                  }}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-neutral-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ) : (
                <button
                  key={link.label}
                  onClick={() => handleNav(link.to)}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-neutral-600"
                >
                  {link.label}
                </button>
              )
            )}
            <div className="my-2 h-px bg-neutral-100" />
            {session ? (
              <>
                <button
                  onClick={() => {
                    setOpen(false);
                    navigate('/dashboard');
                    window.scrollTo(0, 0);
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-neutral-700"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => {
                    setOpen(false);
                    handleSignOut();
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-neutral-600"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-neutral-700"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="mt-1 rounded-xl bg-primary-600 px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
