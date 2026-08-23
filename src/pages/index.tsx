import React, { useState, useEffect, useRef } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import '../css/custom.css';

// ─── Feature data ────────────────────────────────────────────────────────────
const FEATURES = [
  {
    icon: '🚀',
    title: 'Startup Generator',
    desc: 'Scaffold a fresh Express + MongoDB server in seconds — app.js, db config, .env, package.json, .gitignore, all wired up.',
    tag: 'tekzee startup',
    href: '/docs/generators/startup',
  },
  {
    icon: '🔐',
    title: 'Auth Generator',
    desc: 'Complete JWT auth with bcrypt hashing, cookie-based tokens, protect middleware, and role-based access control.',
    tag: 'tekzee auth',
    href: '/docs/generators/auth',
  },
  {
    icon: '⚙️',
    title: 'CRUD Generator',
    desc: 'Interactive field builder — define your Mongoose schema on the fly and get a fully paginated REST API instantly.',
    tag: 'tekzee crud',
    href: '/docs/generators/crud',
  },
  {
    icon: '📧',
    title: 'Email Generator',
    desc: 'Responsive HTML templates + service layer for Nodemailer, Resend, or SendGrid. Welcome, reset, verify, and custom emails.',
    tag: 'tekzee email',
    href: '/docs/generators/email',
  },
  {
    icon: '📁',
    title: 'File Upload Generator',
    desc: 'Single & multi-file uploads with Multer. Choose Local Disk, Cloudinary CDN, or AWS S3 — delete endpoints included.',
    tag: 'tekzee upload',
    href: '/docs/generators/file-upload',
  },
  {
    icon: '🤖',
    title: 'AI Generator',
    desc: 'Chat with history, optional streaming, and a shared error handler. Supports OpenAI, Claude, Gemini, and Groq.',
    tag: 'tekzee ai',
    href: '/docs/generators/ai',
  },
  {
    icon: '🔌',
    title: 'Socket Generator',
    desc: 'Real-time server with rooms, private messaging, and online presence. Choose Socket.io or native ws.',
    tag: 'tekzee socket',
    href: '/docs/generators/socket',
  },
  {
    icon: '💳',
    title: 'Payment Generator',
    desc: 'One-time payments, subscriptions, refunds, and HMAC-verified webhooks for Stripe, Razorpay, and PayPal.',
    tag: 'tekzee payment',
    href: '/docs/generators/payment',
  },
];

// ─── Stats ────────────────────────────────────────────────────────────────────
const STATS = [
  { value: '8', label: 'Generators' },
  { value: '3+', label: 'AI Providers' },
  { value: '3+', label: 'Payment Gateways' },
  { value: '0', label: 'Boilerplate Hours' },
];

// ─── How It Works Steps ──────────────────────────────────────────────────────
const STEPS = [
  {
    number: '1',
    title: 'Run One Command',
    desc: 'Just type npx tekzee in your terminal. No install needed — it runs directly from npm.',
  },
  {
    number: '2',
    title: 'Pick What You Need',
    desc: 'Choose generators, providers, and features via interactive checkbox prompts. Select only what you need.',
  },
  {
    number: '3',
    title: 'Start Building',
    desc: 'Production-ready files are written to your project. Routes, controllers, models, services — all wired up.',
  },
];

// ─── IntersectionObserver hook for scroll animation ──────────────────────────
function useScrollAnimation() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('tz-visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// ─── Animated Section Wrapper ────────────────────────────────────────────────
function AnimatedSection({
  children,
  className = '',
  stagger = false,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
}) {
  const ref = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`tz-animate ${stagger ? 'tz-animate-stagger' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

// ─── npx Command Box ─────────────────────────────────────────────────────────
function NpxCommand() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('npx tekzee').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="npx-command-wrapper">
      <div
        className="npx-command-box"
        onClick={handleCopy}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleCopy()}
        aria-label="Copy npx tekzee command"
        id="npx-command-box"
      >
        <span className="prompt">$</span>
        <span className="cmd">npx tekzee</span>
        <button className="copy-btn" aria-label="Copy to clipboard" id="copy-npx-btn">
          {copied ? '✓' : '⎘'}
        </button>
        <span className={`copy-toast${copied ? ' show' : ''}`}>Copied!</span>
      </div>
    </div>
  );
}

// ─── Feature Card ─────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, tag, href }: typeof FEATURES[0]) {
  return (
    <Link to={href} className="feature-card" id={`feature-card-${tag.replace('tekzee ', '')}`}>
      <span className="feature-icon">{icon}</span>
      <div className="feature-title">{title}</div>
      <p className="feature-desc">{desc}</p>
      <span className="feature-tag">{tag}</span>
    </Link>
  );
}

// ─── Step Card ────────────────────────────────────────────────────────────────
function StepCard({ number, title, desc }: typeof STEPS[0]) {
  return (
    <div className="step-card">
      <div className="step-number">{number}</div>
      <div className="step-title">{title}</div>
      <p className="step-desc">{desc}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home(): React.ReactNode {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={`${siteConfig.title} — ${siteConfig.tagline}`}
      description="Tekzee is a Node.js CLI that scaffolds Express/MongoDB backends with auth, CRUD, email, file upload, AI chat, WebSockets, and payments in seconds."
    >
      <Head>
        <meta property="og:title" content="Tekzee — Node.js backend scaffolding CLI" />
        <meta
          property="og:description"
          content="Generate Express + MongoDB boilerplate with auth, CRUD, AI, payments, and more in one command."
        />
      </Head>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <header className="hero-section">
        {/* Floating orbs */}
        <div className="hero-orb hero-orb--1" aria-hidden="true" />
        <div className="hero-orb hero-orb--2" aria-hidden="true" />
        <div className="hero-orb hero-orb--3" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-badge">⚡ Node.js Backend Scaffolding</div>
          <h1 className="hero-title">
            Skip Setup.<br />
            <span className="hero-title-accent">Start Building.</span>
          </h1>
          <p className="hero-tagline">
            Generate production-ready Express + MongoDB boilerplate — auth, CRUD,
            emails, file uploads, AI, WebSockets, and payments — all from one command.
          </p>

          <NpxCommand />

          <div className="hero-cta-group">
            <Link className="btn-primary" to="/docs/intro" id="hero-get-started">
              Get Started →
            </Link>
            <Link
              className="btn-secondary"
              to="/docs/generators/auth"
              id="hero-explore-generators"
            >
              Explore Generators
            </Link>
          </div>
        </div>
      </header>

      {/* ── Stats Bar ─────────────────────────────────────────────────────── */}
      <AnimatedSection>
        <div className="stats-bar">
          {STATS.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </AnimatedSection>

      {/* ── How It Works ──────────────────────────────────────────────────── */}
      <section className="how-it-works">
        <AnimatedSection>
          <div className="how-it-works-header">
            <h2>How it works</h2>
            <p>Three steps. Zero boilerplate. Instant backend.</p>
          </div>
        </AnimatedSection>
        <AnimatedSection stagger>
          <div className="steps-grid">
            {STEPS.map((step) => (
              <StepCard key={step.number} {...step} />
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* ── Features ──────────────────────────────────────────────────────── */}
      <main>
        <section className="features-section">
          <AnimatedSection>
            <div className="features-section-header">
              <h2>Everything your backend needs</h2>
              <p>Pick exactly what you need — nothing more, nothing less.</p>
            </div>
          </AnimatedSection>
          <AnimatedSection stagger>
            <div className="features-grid">
              {FEATURES.map((f) => (
                <FeatureCard key={f.tag} {...f} />
              ))}
            </div>
          </AnimatedSection>
        </section>
      </main>

      {/* ── Footer CTA ────────────────────────────────────────────────────── */}
      <section className="footer-cta">
        <AnimatedSection>
          <div className="footer-cta-content">
            <h2>Start building in 30 seconds</h2>
            <p>
              One command. No config files. No boilerplate.
              Just production-ready code, instantly.
            </p>
            <Link className="btn-primary" to="/docs/intro" id="footer-cta-start">
              Get Started →
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </Layout>
  );
}
