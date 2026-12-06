import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Clock, LinkedinLogo, PlayCircle, User } from '@phosphor-icons/react/dist/ssr';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { mdxComponents } from '@/components/mdx-components';
import { siteConfig } from '@/lib/constants';
import remarkGfm from 'remark-gfm';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/surya-vardhan-osvaro/';

function getCategoryCta(category: string, slug: string) {
  const lowerCat = category.toLowerCase();
  const lowerSlug = slug.toLowerCase();

  if (lowerCat === 'compliance' || lowerSlug.includes('sponsor') || lowerSlug.includes('cascot')) {
    return {
      eyebrow: 'Sponsor Compliance Command Centre',
      title: 'Stop managing sponsor duties in spreadsheets',
      description:
        'Track Appendix D records, SOC code thresholds, and reporting deadlines in one continuous RAG readiness system before a Home Office audit hits.',
      primaryLabel: 'Explore Sponsor Compliance',
      primaryHref: '/products/sponsor-compliance',
      isDemo: false,
    };
  }

  if (lowerSlug.includes('margin') || lowerSlug.includes('control-tower')) {
    return {
      eyebrow: 'Case Readiness Engine',
      title: 'Protect fixed-fee margins before caseworkers touch the file',
      description:
        'See how Osvaro validates client evidence, flags missing pages, and cuts pre-submission admin across high-volume UK immigration teams.',
      primaryLabel: 'Watch the 60s Product Demo',
      primaryHref: '/products/case-readiness-engine',
      isDemo: true,
    };
  }

  return {
    eyebrow: 'Case Readiness Engine',
    title: 'See how firms eliminate manual document chasing',
    description:
      'Watch our 60-second product walkthrough to see deterministic UKVI checklists, automatic defect detection, and 1-click caseworker briefs in action.',
    primaryLabel: 'Watch the 60s Product Demo',
    primaryHref: '/products/case-readiness-engine',
    isDemo: true,
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const cta = getCategoryCta(post.category, post.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    author: {
      '@type': 'Person',
      name: post.author,
      url: LINKEDIN_URL,
    },
    datePublished: post.date,
  };

  return (
    <main className="min-h-screen bg-[#FAF8F4] flex flex-col">
      <Navbar />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="pt-32 pb-24 px-6 md:px-12 w-full max-w-3xl mx-auto flex-grow">
        <Link 
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6B6B6B] hover:text-[#1A1A1A] transition-colors mb-8"
        >
          <ArrowLeft className="size-4" /> Back to insights
        </Link>

        <header className="mb-12 border-b border-[#E5DFD3] pb-10">
          <span className="inline-block bg-[#6B7F4E] text-[#FAF8F4] text-xs px-3 py-1 rounded-full font-medium mb-6">
            {post.category}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#6B6B6B]">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-[#1A1A1A] transition-colors"
            >
              <User weight="fill" className="size-4" />
              <span className="underline decoration-[#D4CCB8] underline-offset-4 hover:decoration-[#6B7F4E]">
                {post.author}
              </span>
            </a>
            <div className="flex items-center gap-2">
              <Clock weight="fill" className="size-4" />
              <span>{post.readingTime}</span>
            </div>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </time>
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <MDXRemote 
            source={post.content} 
            components={mdxComponents} 
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </div>

        {/* Category-Matched Product CTA */}
        <section className="mt-14 rounded-2xl border border-[#263329]/15 bg-[#263329] p-8 md:p-10 text-[#FAF8F4]">
          <span className="inline-block text-xs font-medium uppercase tracking-wider text-[#A3BA7B] mb-3">
            {cta.eyebrow}
          </span>
          <h2 className="font-serif text-2xl md:text-3xl text-[#FAF8F4] mb-3 leading-snug">
            {cta.title}
          </h2>
          <p className="text-sm md:text-base text-[#E5DFD3] leading-relaxed mb-6 max-w-2xl">
            {cta.description}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={cta.primaryHref}
              className="inline-flex items-center gap-2 rounded-full bg-[#6B7F4E] px-6 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#7D935D] transition-colors"
            >
              {cta.isDemo && <PlayCircle weight="fill" className="size-4" />}
              <span>{cta.primaryLabel}</span>
              {!cta.isDemo && <ArrowRight className="size-4" />}
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F4]/25 px-6 py-3 text-sm font-medium text-[#FAF8F4] hover:bg-[#FAF8F4]/10 transition-colors"
            >
              <span>Book a 15-min Workflow Diagnostic</span>
            </Link>
          </div>
        </section>

        {/* Author Box */}
        <section className="mt-8 rounded-2xl border border-[#E5DFD3] bg-[#F5F0E8] p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <Image
              src="/images/surya-vardhan.png"
              alt={post.author}
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full object-cover border border-[#E5DFD3]"
            />
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="font-serif text-lg text-[#1A1A1A]">
                  {post.author}
                </h3>
                <span className="text-xs font-medium text-[#6B7F4E]">
                  Founder &amp; CEO at Osvaro
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#4A4A4A] leading-relaxed max-w-xl">
                Building deterministic AI systems for high-volume UK immigration law firms to systemise evidence intake, document validation, and sponsor compliance.
              </p>
            </div>
          </div>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#1A1A1A]/15 bg-[#FAF8F4] px-5 py-2.5 text-sm font-medium text-[#1A1A1A] hover:border-[#6B7F4E] hover:text-[#263329] transition-colors"
          >
            <LinkedinLogo weight="fill" className="size-4 text-[#0A66C2]" />
            <span>Connect on LinkedIn</span>
          </a>
        </section>
      </article>

      <Footer />
    </main>
  );
}
