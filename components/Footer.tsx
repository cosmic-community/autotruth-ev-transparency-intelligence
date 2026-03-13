import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-dark-700/50 bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-cyber-500 flex items-center justify-center text-dark-950 font-bold text-sm">
                AT
              </div>
              <span className="text-lg font-bold text-white">
                Auto<span className="text-brand-400">Truth</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed max-w-md">
              AI-powered transparency platform evaluating sustainability disclosures of Electric Vehicle companies.
              Transforming opaque sustainability reports into measurable, comparable insights.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><Link href="/companies" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">Companies</Link></li>
              <li><Link href="/models" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">Models</Link></li>
              <li><Link href="/insights" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">Insights</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-3">
              <li><span className="text-sm text-dark-400">Methodology</span></li>
              <li><span className="text-sm text-dark-400">API Access</span></li>
              <li><span className="text-sm text-dark-400">Data Sources</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-800/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} AutoTruth. All rights reserved.
          </p>
          <p className="text-sm text-dark-500">
            Promoting transparency in the EV industry
          </p>
        </div>
      </div>
    </footer>
  );
}