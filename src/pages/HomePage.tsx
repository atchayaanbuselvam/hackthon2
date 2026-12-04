import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Users,
  TrendingDown,
  Leaf,
  UtensilsCrossed,
  BellRing,
  MapPin,
  BarChart3,
  HeartHandshake,
  Truck,
  Send,
  Loader2,
  Globe2,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { supabase } from '../lib/supabase';

const aboutImg =
  'https://images.pexels.com/photos/6591154/pexels-photo-6591154.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const impactImg =
  'https://images.pexels.com/photos/6590931/pexels-photo-6590931.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

const features = [
  {
    icon: Sparkles,
    title: 'Smart Surplus Matching',
    text: 'Our matching engine pairs each donation with the nearest community partner that needs it most — cutting food miles and delivery time.',
    accent: 'bg-primary-100 text-primary-700',
  },
  {
    icon: BellRing,
    title: 'Real-Time Alerts',
    text: 'Volunteers and shelters get instant notifications the moment fresh surplus is posted nearby, so food never waits.',
    accent: 'bg-accent-100 text-accent-700',
  },
  {
    icon: MapPin,
    title: 'Pickup Routing',
    text: 'Optimized pickup routes help drivers rescue up to 40% more food per shift with less fuel and fewer hours on the road.',
    accent: 'bg-sky-100 text-sky-700',
  },
  {
    icon: BarChart3,
    title: 'Impact Analytics',
    text: 'Dashboards show meals rescued, CO2 kept out of the atmosphere, and money saved for charities — numbers you can show your board.',
    accent: 'bg-emerald-100 text-emerald-700',
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Compliance',
    text: 'Built-in food safety checklists and digital records keep every donation compliant with local food-handling rules.',
    accent: 'bg-rose-100 text-rose-700',
  },
  {
    icon: Smartphone,
    title: 'Works Everywhere',
    text: 'A responsive web app that works on any phone, tablet, or laptop — no installs needed for staff or volunteers.',
    accent: 'bg-violet-100 text-violet-700',
  },
];

const services = [
  {
    icon: UtensilsCrossed,
    title: 'For Restaurants & Caterers',
    text: 'Post surplus in under a minute. We handle matching, pickup, and receipts for your tax-deductible donation records.',
  },
  {
    icon: HeartHandshake,
    title: 'For Shelters & Food Banks',
    text: 'Set your needs, browse nearby surplus, and claim what fits. Arrivals are coordinated automatically with donors.',
  },
  {
    icon: Truck,
    title: 'For Volunteer Drivers',
    text: 'Grab rescue missions on your schedule. Turn-by-turn routes and proof-of-delivery tracking included.',
  },
  {
    icon: Globe2,
    title: 'For Cities & Corporates',
    text: 'Sustainability reporting, ESG-ready impact data, and city-wide food waste insights to hit your climate goals.',
  },
];

const steps = [
  {
    title: 'Post your surplus',
    text: 'Snap the details of what you have — quantity, category, and pickup window. Thirty seconds, done.',
  },
  {
    title: 'We match instantly',
    text: 'Nearby partners that need exactly what you have get alerted and claim the donation.',
  },
  {
    title: 'Food gets rescued',
    text: 'A volunteer or staff driver picks it up and delivers it while it is still fresh. Everyone sees the impact.',
  },
];

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <Services />
      <HowItWorks />
      <Contact />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-accent-200/40 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
              <Leaf className="h-4 w-4" />
              Fighting food waste, one plate at a time
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
              Turn Surplus Into{' '}
              <span className="bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
                Smiles
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
              One third of all food produced is wasted while millions go hungry.
              RescuePlate connects businesses with extra food to the communities
              that need it — in real time, with real impact.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/30 transition-all hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/40"
              >
                Get Started
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-6 py-3 font-semibold text-neutral-700 transition-all hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700"
              >
                See How It Works
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-neutral-600">
              {['12,400+ meals rescued', '3,800 kg CO2 saved', '150+ partners'].map(
                (stat) => (
                  <span key={stat} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary-600" />
                    {stat}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:150ms]">
            <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary-900/20">
              <img
                src={aboutImg}
                alt="Volunteers packing food donations"
                className="h-[420px] w-full object-cover"
                loading="eager"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 flex animate-float items-center gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-neutral-900/10 sm:left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-neutral-900">
                  +248 meals
                </p>
                <p className="text-xs text-neutral-500">rescued today</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={impactImg}
                alt="Volunteer organizing fresh produce donations"
                className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <SectionTag>About Us</SectionTag>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Good food should never go to waste
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-600">
              RescuePlate started as a hackathon project with a simple belief:
              the technology to end food waste already exists — it just needs to
              connect the right people. We built the bridge between kitchens with
              surplus and communities with need.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-600">
              Every rescued meal means fewer greenhouse gases in landfills,
              stronger local charities, and a neighbor eating a warm dinner
              tonight.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: UtensilsCrossed, label: 'Meals rescued', value: '12,400+' },
                { icon: TrendingDown, label: 'Waste reduced', value: '38%' },
                { icon: Leaf, label: 'CO2 avoided', value: '3,800 kg' },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4 transition-colors hover:border-primary-200"
                >
                  <Icon className="h-5 w-5 text-primary-600" />
                  <p className="mt-2 font-display text-xl font-bold text-neutral-900">
                    {value}
                  </p>
                  <p className="text-xs text-neutral-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag align="center">Features</SectionTag>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Built to rescue food at speed
          </h2>
          <p className="mt-4 text-neutral-600">
            Every feature exists because food has a deadline. We make sure it
            never misses one.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text, accent }) => (
            <article
              key={title}
              className="group rounded-3xl border border-neutral-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-primary-900/5"
            >
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent} transition-transform group-hover:scale-110`}
              >
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-neutral-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag align="center">Services</SectionTag>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            One platform, every role
          </h2>
          <p className="mt-4 text-neutral-600">
            Whether you cook it, need it, drive it, or govern it — RescuePlate
            has a lane for you.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 text-white transition-all hover:-translate-y-1 hover:shadow-2xl"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary-500/20 blur-2xl transition-opacity group-hover:opacity-100"
              />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <Icon className="h-6 w-6 text-primary-300" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 bg-neutral-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <SectionTag align="center">How It Works</SectionTag>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Three steps to zero waste
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="relative text-center">
              {i < steps.length - 1 && (
                <div
                  aria-hidden
                  className="absolute left-[calc(50%+3rem)] top-7 hidden h-0.5 w-[calc(100%-6rem)] bg-gradient-to-r from-primary-300 to-neutral-200 md:block"
                />
              )}
              <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 font-display text-xl font-bold text-white shadow-lg shadow-primary-600/30">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-neutral-900">
                {step.title}
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-neutral-600">
                {step.text}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/30 transition-all hover:-translate-y-0.5 hover:bg-primary-700"
          >
            Start Rescuing Food
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SectionTag({
  children,
  align = 'left',
}: {
  children: string;
  align?: 'left' | 'center';
}) {
  return (
    <span
      className={`inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-primary-700 ${
        align === 'center' ? 'mx-auto' : ''
      }`}
    >
      {children}
    </span>
  );
}

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Please enter a valid email address.';
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (form.message.trim().length < 10)
      next.message = 'Message should be at least 10 characters.';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const field =
    'w-full rounded-xl border bg-white px-4 py-3 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20';

  return (
    <section id="contact" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionTag>Contact</SectionTag>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
              Let&apos;s rescue food together
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-neutral-600">
              Questions, partnerships, or a demo for your city? Send us a
              message — we reply within one business day.
            </p>
            <div className="mt-8 space-y-4">
              {[
                {
                  icon: 'mailto:hello@rescueplate.org',
                  title: 'hello@rescueplate.org',
                  sub: 'Email us anytime',
                },
                {
                  icon: 'location',
                  title: 'Hackathon HQ',
                  sub: 'Remote-first, worldwide',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-700">
                    {item.icon === 'location' ? (
                      <MapPin className="h-5 w-5" />
                    ) : (
                      <Send className="h-5 w-5" />
                    )}
                  </span>
                  <div>
                    <p className="font-semibold text-neutral-900">{item.title}</p>
                    <p className="text-sm text-neutral-500">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-neutral-100 bg-neutral-50 p-6 shadow-sm sm:p-8">
            {status === 'sent' ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-primary-600" />
                <h3 className="mt-4 font-display text-xl font-bold text-neutral-900">
                  Message sent!
                </h3>
                <p className="mt-2 max-w-xs text-sm text-neutral-600">
                  Thanks for reaching out. Our team will get back to you within
                  one business day.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-semibold text-primary-700 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                      Name
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className={`${field} ${
                        errors.name ? 'border-rose-400' : 'border-neutral-200'
                      }`}
                      placeholder="Jane Doe"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className={`${field} ${
                        errors.email ? 'border-rose-400' : 'border-neutral-200'
                      }`}
                      placeholder="jane@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                    Subject
                  </label>
                  <input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className={`${field} ${
                      errors.subject ? 'border-rose-400' : 'border-neutral-200'
                    }`}
                    placeholder="Partnership opportunity"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.subject}</p>
                  )}
                </div>
                <div className="mt-4">
                  <label className="mb-1.5 block text-sm font-medium text-neutral-700">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${field} resize-none ${
                      errors.message ? 'border-rose-400' : 'border-neutral-200'
                    }`}
                    placeholder="Tell us how you'd like to help..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                  )}
                </div>
                {status === 'error' && (
                  <p className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    Something went wrong sending your message. Please try again.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-6 py-3 font-semibold text-white shadow-lg shadow-primary-600/25 transition-all hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
