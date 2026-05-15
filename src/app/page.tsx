import Link from 'next/link';
import { Inter } from 'next/font/google';
import {
  ArrowRight,
  CheckCircle,
  Gauge,
  Clock,
  Star,
  PlusCircle,
  LayoutDashboard,
  FileText,
  Lock,
  Sparkles,
  ShieldCheck,
  Zap, FileStack, Github, Slack, HubSpot, Linear, Jira, DollarSign
} from 'lucide-react';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Invoice Exception Radar — Accelerate Month-End Close',
  description: 'Invoice Exception Radar enables fractional finance teams to quickly ingest invoice data, identify critical exceptions, and generate client-ready reports to accelerate month-end close and demonstrate value.',
};

export default function LandingPage() {
  const features = [
    {
      icon: PlusCircle,
      name: 'Automated Invoice Intake',
      painPoint: 'Transforms messy intake into structured data.',
      description: 'Ingest invoices from any source, automatically normalizing details like vendor, amount, and due date for immediate processing without manual cleanup.',
    },
    {
      icon: LayoutDashboard,
      name: 'Real-time Exception Radar',
      painPoint: 'Centralizes critical issues for rapid action.',
      description: 'A single, prioritized dashboard highlights missing approvals, payment risks, and discrepancies across all clients, ensuring no critical exception is missed.',
    },
    {
      icon: FileText,
      name: 'Exportable Client Reports',
      painPoint: 'Proves value with effortless reporting.',
      description: 'Generate instant, professional reports detailing identified exceptions, their resolution status, and the financial impact, providing clear ROI to your clients.',
    },
  ];

  const roadmapFeatures = [
    { icon: Lock, name: 'Approval Automation', value: 'Streamline sign-offs.', tier: 'Professional' },
    { icon: Lock, name: 'Triage Automation', value: 'Intelligent exception routing.', tier: 'Professional' },
    { icon: Lock, name: 'Advanced Reporting', value: 'Customizable analytics & insights.', tier: 'Professional' },
    { icon: Lock, name: 'Team Workflow Automation', value: 'Collaborative exception resolution.', tier: 'Professional' },
    { icon: Lock, name: 'Team Roles & Permissions', value: 'Granular access control.', tier: 'Enterprise' },
    { icon: Lock, name: 'Persistent Workspaces', value: 'Dedicated client environments.', tier: 'Enterprise' },
    { icon: Lock, name: 'Advanced Billing & Entitlements', value: 'Flexible subscription management.', tier: 'Enterprise' },
    { icon: Lock, name: 'Benchmark Reports', value: 'Industry performance comparisons.', tier: 'Enterprise' },
  ];

  const pricingTiers = [
    {
      name: 'Starter',
      price: '₹0',
      frequency: '/mo',
      description: 'Perfect for individual fractional finance professionals getting started.',
      features: [
        '1 active client',
        '10 invoices/month',
        '5 active exceptions',
        'Basic dashboard view',
      ],
      buttonText: 'Get Started',
      buttonHref: '/dashboard',
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '₹8,499',
      frequency: '/mo',
      description: 'The complete solution for growing fractional finance teams.',
      features: [
        'Unlimited clients',
        'Unlimited invoices',
        'Unlimited active exceptions',
        'Advanced analytics',
        'Unlock full roadmap features',
      ],
      buttonText: 'Choose Professional',
      buttonHref: '/dashboard',
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      frequency: '',
      description: 'Tailored for large firms with complex needs and strict compliance.',
      features: [
        'Everything in Professional',
        'Dedicated support',
        'Custom integrations',
        'SLA & compliance',
        'Unlock full roadmap features',
      ],
      buttonText: 'Contact Sales',
      buttonHref: '/dashboard',
      highlighted: false,
    },
  ];

  return (
    <div className={`${inter.className} antialiased`}>
      {/* Demo Banner (from layout.tsx) */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-zinc-900 text-zinc-100 text-xs p-2 text-center">
        This is a demo of Invoice Exception Radar. No real data or payments processed.
      </div>

      {/* NAV BAR */}
      <nav className="fixed top-8 left-0 right-0 z-40 bg-white/90 backdrop-blur border-b border-zinc-100 py-4 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-indigo-400" />
          </div>
          <span className="font-bold text-lg text-zinc-900 tracking-tight">Invoice Exception Radar</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="#features" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium">Features</Link>
          <Link href="#pricing" className="text-zinc-600 hover:text-zinc-900 text-sm font-medium">Pricing</Link>
          <Link href="/dashboard" className="bg-zinc-900 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-zinc-700 transition-colors">
            Open Dashboard →
          </Link>
        </div>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="relative bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div> {/* Optional subtle pattern */}
          <span className="inline-flex items-center rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-4 animate-fade-in-down">
            AI-Powered Finance Automation
          </span>
          <h1 className="font-black text-5xl md:text-7xl tracking-tight leading-none max-w-4xl mx-auto animate-fade-in-up">
            Eliminate Invoice Exceptions. Accelerate Close.
          </h1>
          <p className="text-zinc-400 text-xl mt-4 max-w-3xl mx-auto animate-fade-in-up delay-200">
            Invoice Exception Radar autonomously identifies and flags payment risks, missing approvals, and discrepancies, cutting month-end close time by up to 60% for fractional finance teams.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-8 animate-fade-in-up delay-400">
            <Link href="/dashboard" className="bg-white text-zinc-900 font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all">
              Start Free Today →
            </Link>
            <Link href="/dashboard" className="border border-zinc-600 text-zinc-300 rounded-xl px-8 py-4 hover:bg-zinc-800 transition-colors">
              See It Live →
            </Link>
          </div>

          {/* HERO VISUAL: CSS-only UI mockup */}
          <div className="relative rounded-2xl bg-zinc-800/50 border border-zinc-700 p-6 max-w-5xl mx-auto mt-12 w-full aspect-[16/9] flex flex-col shadow-2xl overflow-hidden animate-fade-in-up delay-600">
            {/* Header bar */}
            <div className="flex items-center justify-between pb-4 border-b border-zinc-700">
              <div className="flex items-center space-x-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              </div>
              <div className="flex-1 text-center text-zinc-400 text-sm">Invoice Exception Radar - Dashboard</div>
              <div className="w-10"></div> {/* Spacer */}
            </div>

            {/* Main content area */}
            <div className="flex-1 grid grid-cols-3 gap-6 pt-6">
              {/* Left sidebar / Agent panel */}
              <div className="col-span-1 flex flex-col space-y-4">
                <div className="h-8 w-full bg-zinc-700 rounded-md animate-pulse"></div>
                <div className="h-6 w-5/6 bg-zinc-700 rounded-md"></div>
                <div className="h-6 w-4/6 bg-zinc-700 rounded-md"></div>
                <div className="h-6 w-full bg-indigo-500 rounded-md animate-pulse"></div>
                <div className="h-6 w-full bg-emerald-500 rounded-md"></div>
                <div className="h-6 w-3/6 bg-zinc-700 rounded-md"></div>
              </div>

              {/* Main central content - table/chart mix */}
              <div className="col-span-2 flex flex-col space-y-4">
                {/* Top row: Metrics / Chart */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-24 bg-zinc-700 rounded-xl flex items-center justify-center text-zinc-400 text-sm">
                    <div className="h-16 w-5/6 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-semibold">Total Exceptions: 86</div>
                  </div>
                  <div className="h-24 bg-zinc-700 rounded-xl flex flex-col justify-end p-3">
                    <div className="w-full flex justify-around items-end h-full">
                      <div className="w-2 h-3/5 bg-emerald-500 rounded-sm"></div>
                      <div className="w-2 h-4/5 bg-indigo-500 rounded-sm"></div>
                      <div className="w-2 h-2/5 bg-amber-500 rounded-sm"></div>
                      <div className="w-2 h-full bg-indigo-500 rounded-sm"></div>
                      <div className="w-2 h-1/2 bg-emerald-500 rounded-sm"></div>
                      <div className="w-2 h-3/4 bg-indigo-500 rounded-sm"></div>
                      <div className="w-2 h-full bg-emerald-500 rounded-sm"></div>
                    </div>
                  </div>
                </div>

                {/* Bottom row: Fake table */}
                <div className="bg-zinc-700 rounded-xl p-4 space-y-2">
                  <div className="h-4 bg-zinc-600 w-full rounded-sm"></div>
                  <div className="h-3 bg-zinc-600 w-full rounded-sm"></div>
                  <div className="h-3 bg-zinc-600 w-full rounded-sm"></div>
                  <div className="h-3 bg-zinc-600 w-full rounded-sm"></div>
                  <div className="h-3 bg-zinc-600 w-full rounded-sm"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF BAR */}
        <section className="bg-zinc-800/30 border-y border-zinc-700/50 py-8 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Gauge className="h-8 w-8 text-emerald-400 mb-2" />
              <div className="font-black text-4xl text-white">10,000+</div>
              <div className="text-zinc-400 text-sm">Invoices Processed</div>
            </div>
            <div className="flex flex-col items-center">
              <Clock className="h-8 w-8 text-amber-400 mb-2" />
              <div className="font-black text-4xl text-white">99.9%</div>
              <div className="text-zinc-400 text-sm">Uptime</div>
            </div>
            <div className="flex flex-col items-center">
              <DollarSign className="h-8 w-8 text-indigo-400 mb-2" />
              <div className="font-black text-4xl text-white">3 Hours+</div>
              <div className="text-zinc-400 text-sm">Saved Per Close</div>
            </div>
            <div className="flex flex-col items-center">
              <Star className="h-8 w-8 text-yellow-400 mb-2" />
              <div className="font-black text-4xl text-white">4.9★</div>
              <div className="text-zinc-400 text-sm">Rating</div>
            </div>
          </div>
        </section>

        {/* INTEGRATIONS BAR */}
        <section className="bg-white py-16 px-6 border-b border-zinc-100">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-center text-zinc-400 font-semibold mb-8 text-lg">Integrates with your existing financial stack</h3>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
              <Zap className="h-8 w-8 text-zinc-400" />
              <span className="font-semibold text-zinc-700 text-2xl">Slack</span>
              <span className="font-semibold text-zinc-700 text-2xl">Notion</span>
              <Github className="h-8 w-8 text-zinc-400" />
              <span className="font-semibold text-zinc-700 text-2xl">HubSpot</span>
              <span className="font-semibold text-zinc-700 text-2xl">Linear</span>
              <Jira className="h-8 w-8 text-zinc-400" />
              <span className="font-semibold text-zinc-700 text-2xl">Stripe</span>
            </div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section id="features" className="bg-white py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-zinc-900 font-black text-4xl text-center tracking-tight">
              The 3 workflows that eliminate month-end close chaos
            </h2>
            <p className="text-zinc-500 mt-3 text-center max-w-2xl mx-auto text-lg">
              Invoice Exception Radar helps fractional finance teams transform messy data into clean, actionable insights, ensuring nothing slips through the cracks.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              {features.map((feature, index) => (
                <div key={index} className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-xl mb-4">
                    <feature.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="font-bold text-xl text-zinc-900 mb-2 tracking-tight">{feature.name}</h3>
                  <p className="text-zinc-600 text-sm mb-3">
                    <span className="font-semibold text-zinc-700">{feature.painPoint}</span> {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LOCKED ROADMAP / SELLING POINTS SECTION */}
        <section className="bg-zinc-950 text-white py-20 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-black text-4xl mb-4 tracking-tight">Unlock the full roadmap in one click</h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto mb-12">
              Upgrade to Professional or Enterprise to instantly activate advanced features like approval workflows, team permissions, and detailed analytics. No migrations, no downtime.
            </p>

            <div className="grid grid-cols-1