import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyber-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-8">
            <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-sm font-medium text-brand-300">AI-Powered Transparency Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 text-balance">
            <span className="text-white">EV Sustainability</span>
            <br />
            <span className="gradient-text">Decoded & Scored</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-dark-300 max-w-2xl mb-10 leading-relaxed">
            AutoTruth evaluates Electric Vehicle manufacturers&apos; sustainability disclosures using AI, generating a
            comprehensive <strong className="text-white">Lifecycle Transparency Score</strong> that measures environmental
            reporting accuracy across the entire vehicle lifecycle.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/companies"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 font-semibold text-base hover:from-brand-400 hover:to-brand-500 transition-all duration-300 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40"
            >
              Explore Companies
            </Link>
            <Link
              href="/models"
              className="px-8 py-4 rounded-xl bg-dark-800/60 text-white font-semibold text-base border border-dark-700/50 hover:border-brand-500/30 hover:bg-dark-800 transition-all duration-300"
            >
              Browse Models
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
            {[
              { value: 'LTS', desc: 'Lifecycle Score' },
              { value: '4', desc: 'Score Categories' },
              { value: 'AI', desc: 'Powered Analysis' },
              { value: '100%', desc: 'Transparent' },
            ].map((stat) => (
              <div key={stat.desc}>
                <div className="text-2xl font-bold text-brand-400">{stat.value}</div>
                <div className="text-xs text-dark-500 mt-1">{stat.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}