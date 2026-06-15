export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6">
          brew install performance-insights
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Monitor Homebrew Formula<br />
          <span className="text-[#58a6ff]">Performance Across Versions</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Track install times, success rates, and dependency conflicts for every Homebrew formula. Built for DevOps engineers and CI/CD teams.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] text-[#0d1117] font-bold px-6 py-3 rounded hover:bg-[#79b8ff] transition-colors"
          >
            Start Monitoring — $15/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] text-[#c9d1d9] px-6 py-3 rounded hover:border-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-left text-sm">
          <div className="text-[#8b949e] mb-2"># Example CLI output</div>
          <div className="text-[#3fb950]">✓ node@20 installed in 4.2s <span className="text-[#8b949e]">(avg: 6.1s, 31% faster)</span></div>
          <div className="text-[#3fb950]">✓ python@3.12 installed in 12.8s <span className="text-[#8b949e]">(avg: 15.3s, 16% faster)</span></div>
          <div className="text-[#f85149]">✗ ffmpeg conflict: libvpx version mismatch detected</div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-lg p-8 max-w-sm mx-auto">
          <div className="text-[#58a6ff] text-sm font-semibold mb-2">PRO</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg text-[#8b949e] font-normal">/mo</span></div>
          <div className="text-[#8b949e] text-sm mb-6">Per developer seat</div>
          <ul className="space-y-3 mb-8 text-sm">
            {[
              "Unlimited formula tracking",
              "Install time analytics & trends",
              "Dependency conflict alerts",
              "CI/CD integration (GitHub Actions)",
              "Historical version comparisons",
              "Team dashboard & exports"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] text-[#0d1117] font-bold px-6 py-3 rounded hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">How does data collection work?</h3>
            <p className="text-[#8b949e] text-sm">Install our lightweight CLI agent via Homebrew. It hooks into your brew commands and submits anonymous timing and dependency data to our API. No source code or secrets are ever collected.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">Can I use this in CI/CD pipelines?</h3>
            <p className="text-[#8b949e] text-sm">Yes. The CLI agent works in any environment including GitHub Actions, CircleCI, and Jenkins. Set your API key as an environment variable and all brew installs are tracked automatically.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6">
            <h3 className="text-white font-semibold mb-2">What happens if I cancel my subscription?</h3>
            <p className="text-[#8b949e] text-sm">You retain access until the end of your billing period. Your historical data is preserved for 90 days after cancellation so you can export it before it is removed.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        <p>BrewMetrics &copy; {new Date().getFullYear()} &mdash; Built for the Homebrew community</p>
      </footer>
    </main>
  );
}
