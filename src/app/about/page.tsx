import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Metadata } from 'next';
import { ArrowRight, Eye, Brain, Handshake, LinkedinLogo, EnvelopeSimple } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Osvaro',
  description: 'Osvaro builds AI-powered operating systems for UK Immigration firms.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F4] flex flex-col">
      <Navbar />
      
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto w-full flex-grow">
        <h1 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] mb-12">About Osvaro</h1>
        
        <div className="prose prose-lg max-w-3xl mb-16">
          <p className="text-xl text-[#4A4A4A] leading-relaxed mb-6 font-medium">
            Osvaro was built with a simple conviction: UK immigration firms deserve better operational infrastructure.
          </p>
          <p className="text-[#6B6B6B] leading-relaxed mb-6">
            Most firms are stuck between outdated case management systems and manual processes. They rely heavily on spreadsheets, endless email chains, and administrative heavy lifting to push matters forward. This creates operational friction that limits scale and eats into margins.
          </p>
          <p className="text-[#6B6B6B] leading-relaxed">
            Osvaro bridges this gap with AI-powered operating systems tailored to immigration workflows. We help immigration firms turn high-volume, repetitive casework into controlled, measurable, continuously improving operations.
          </p>
        </div>

        {/* Founder Profile */}
        <section className="mb-24 rounded-2xl border border-[#E5DFD3] bg-[#F5F0E8] p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-4">
              <Image
                src="/images/surya-vardhan.png"
                alt="Surya Vardhan, Founder and CEO of Osvaro"
                width={480}
                height={480}
                className="w-full aspect-square object-cover rounded-2xl border border-[#E5DFD3]"
                priority
              />
            </div>

            <div className="md:col-span-8">
              <span className="inline-block text-xs font-medium uppercase tracking-wider text-[#6B7F4E] mb-2">
                Founder &amp; Systems Architect
              </span>
              <h2 className="font-serif text-3xl text-[#1A1A1A] mb-4">
                Surya Vardhan
              </h2>
              <div className="space-y-3 text-sm md:text-base text-[#4A4A4A] leading-relaxed">
                <p>
                  My goal with Osvaro is straightforward: modernise UK immigration practices without replacing the lawyer. Technology should absorb the repetitive chasing, checking, and admin, leaving solicitors free to do the work they actually trained for.
                </p>
                <p>
                  Our core principle is simple: software does the heavy lifting, and qualified professionals keep final judgment. Every system is built directly with partner firms, grounded in UK regulatory discipline, and designed to make practice teams calmer, faster, and more profitable.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/surya-vardhan-osvaro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Surya Vardhan on LinkedIn"
                  title="LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-[#FAF8F4] text-[#1A1A1A] hover:border-[#6B7F4E] hover:text-[#263329] transition-colors"
                >
                  <LinkedinLogo weight="fill" className="size-4 text-[#0A66C2]" />
                </a>
                <a
                  href="mailto:surya@osvaro.co.uk"
                  aria-label="Email Surya Vardhan"
                  title="surya@osvaro.co.uk"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-[#E5DFD3] bg-[#FAF8F4] text-[#1A1A1A] hover:border-[#6B7F4E] hover:text-[#263329] transition-colors"
                >
                  <EnvelopeSimple weight="fill" className="size-4 text-[#263329]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="mb-24">
          <h2 className="font-serif text-3xl text-[#1A1A1A] mb-10">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#F5F0E8] p-8 rounded-xl border border-[#E5DFD3]">
              <Eye className="size-8 text-[#6B7F4E] mb-6" weight="duotone" />
              <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Operational Clarity</h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed">
                Every workflow should be visible, measurable, and improvable. We build systems that bring order to chaos.
              </p>
            </div>
            
            <div className="bg-[#F5F0E8] p-8 rounded-xl border border-[#E5DFD3]">
              <Brain className="size-8 text-[#6B7F4E] mb-6" weight="duotone" />
              <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Human Judgment First</h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed">
                AI handles the operational friction. Legal decisions remain exactly where they belong: with qualified professionals.
              </p>
            </div>
            
            <div className="bg-[#F5F0E8] p-8 rounded-xl border border-[#E5DFD3]">
              <Handshake className="size-8 text-[#6B7F4E] mb-6" weight="duotone" />
              <h3 className="font-serif text-2xl text-[#1A1A1A] mb-3">Continuous Partnership</h3>
              <p className="text-[#6B6B6B] text-sm leading-relaxed">
                We don't install and disappear. We maintain, optimise, and evolve your systems alongside your firm.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#1A1A1A] rounded-2xl p-12 text-center text-[#FAF8F4]">
          <h2 className="font-serif text-4xl mb-6">Ready to optimise your operations?</h2>
          <p className="text-[#D1D1D1] mb-8 max-w-lg mx-auto">
            Discover how Osvaro can help your firm scale efficiently with purpose-built AI workflows.
          </p>
          <Link
            href="mailto:surya@osvaro.co.uk"
            className="inline-flex items-center gap-2 bg-[#FAF8F4] text-[#1A1A1A] px-6 py-3 rounded-lg font-medium hover:bg-white transition-colors"
          >
            Book a Workflow Diagnostic <ArrowRight weight="bold" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
