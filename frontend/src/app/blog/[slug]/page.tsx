import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { all20Blogs, BlogPost } from "@/config/blogs";
import { allProducts } from "@/config/products";
import { seoConfig } from "@/config/seo";
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return all20Blogs.map((b) => ({
    slug: b.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = all20Blogs.find((b) => b.slug === slug);

  if (!post) {
    return {
      title: "Blog Post Not Found | Vape Shop Gurgaon",
    };
  }

  const title = post.title;
  const description = post.excerpt;
  const canonicalUrl = `${seoConfig.siteUrl}/blog/${post.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: `${seoConfig.siteUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${seoConfig.siteUrl}/og-image.jpg`],
    },
  };
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.894-.798-1.498-1.784-1.674-2.085-.176-.301-.019-.464.132-.614.135-.135.301-.351.452-.527.15-.176.2-.301.3-.502.1-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.239-.244-.589-.492-.51-.678-.519-.175-.009-.376-.009-.577-.009-.2 0-.527.075-.803.376-.276.301-1.054 1.03-1.054 2.511s1.079 2.912 1.23 3.113c.15.2 2.122 3.24 5.141 4.544.718.31 1.279.495 1.716.634.721.229 1.377.197 1.896.119.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.076-.126-.276-.201-.577-.352zM12.04 2C6.518 2 2.037 6.476 2.037 11.993c0 1.84.498 3.567 1.365 5.05L2 22l5.12-1.342c1.43.782 3.064 1.228 4.92 1.228 5.522 0 10.003-4.476 10.003-9.993C22.043 6.476 17.562 2 12.04 2zm0 18.286c-1.619 0-3.116-.486-4.364-1.321l-.313-.21-3.238.849.864-3.158-.23-.366c-.958-1.309-1.519-2.91-1.519-4.587 0-4.411 3.593-8 8.01-8 4.417 0 8.01 3.589 8.01 8 0 4.411-3.593 8-8.01 8z"/>
    </svg>
  );
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = all20Blogs.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/${seoConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi Vape Shop Gurgaon, I was reading your guide "${post.title}" and would like product recommendations.`
  )}`;

  const otherBlogs = all20Blogs
    .filter((b) => b.slug !== post.slug)
    .slice(0, 4);

  // Match relevant products based on blog title/category to make each article uniquely useful
  const titleLower = post.title.toLowerCase();
  const matchedProducts = allProducts
    .filter((p) => {
      if (titleLower.includes("caliburn")) return p.brand === "UWELL";
      if (titleLower.includes("vaporesso") || titleLower.includes("xros")) return p.brand === "VAPORESSO";
      if (titleLower.includes("lost mary")) return p.brand === "LOST MARY";
      if (titleLower.includes("nasty")) return p.brand === "NASTY";
      if (titleLower.includes("elf") || titleLower.includes("bc5000")) return p.brand === "ELFBAR";
      if (post.category === "E-Liquids") return p.category === "Premium E-Liquids";
      if (post.category === "Device Reviews") return p.category === "Pod Systems" || p.category === "Disposable Vapes";
      return true;
    })
    .slice(0, 3);

  // Schema.org Structured Data (with required image field for Google Rich Results)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "image": `${seoConfig.siteUrl}/og-image.jpg`,
    "datePublished": "2026-11-20T10:00:00+05:30",
    "dateModified": "2026-12-09T10:00:00+05:30",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${seoConfig.siteUrl}/blog/${post.slug}`,
    },
    "author": {
      "@type": "Organization",
      "name": "Vape Shop Gurgaon",
      "url": seoConfig.siteUrl,
    },
    "publisher": {
      "@type": "Organization",
      "name": "Vape Shop Gurgaon",
      "logo": {
        "@type": "ImageObject",
        "url": `${seoConfig.siteUrl}/logo.png`,
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": seoConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": `${seoConfig.siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `${seoConfig.siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-[#f8fafc] min-h-screen text-[#192e42] py-5 sm:py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-emerald-700 transition flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <Link href="/blog" className="hover:text-emerald-700 transition">
              Blog
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="font-semibold text-slate-700 line-clamp-1">{post.title}</span>
          </nav>

          {/* Article Header Card */}
          <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-9 shadow-2xs space-y-6">
            
            {/* Meta Row */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium">
              <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                {post.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{post.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{post.readTime}</span>
              </span>
            </div>

            {/* H1 Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#192e42] tracking-tight leading-tight">
              {post.title}
            </h1>

            {/* Lead Excerpt */}
            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed border-l-4 border-[#84cc16] pl-4 py-1 italic bg-slate-50 rounded-r-lg">
              {post.excerpt}
            </p>

            {/* Content Body (Category & Topic Specific to avoid duplicate content across 20 posts) */}
            <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal pt-2">
              <h2 className="text-lg sm:text-xl font-black text-[#192e42] tracking-tight pt-2">
                {post.category === "Buying Guides" && `Buyer's Checklist: ${post.title}`}
                {post.category === "Device Reviews" && `Hands-On Performance & Specs: ${post.title}`}
                {post.category === "Gurgaon Delivery" && `Gurgaon Express Dispatch & Coverage: ${post.title}`}
                {post.category === "E-Liquids" && `Flavor, Nicotine & Coil Guide: ${post.title}`}
              </h2>
              <p>
                {post.excerpt} At <strong>Vape Shop Gurgaon</strong> (dispatched from Sector 37C, Gurugram 122001), every device and e-liquid discussed in this guide includes manufacturer-sealed tamper-evident packaging with a scannable scratch-off QR code so you can verify authenticity on the brand&apos;s official portal before use.
              </p>

              <h2 className="text-lg sm:text-xl font-black text-[#192e42] tracking-tight pt-3">
                {post.category === "Gurgaon Delivery"
                  ? "Local Sectors & Discreet Doorstep Delivery"
                  : "Key Technical & Safety Factors"}
              </h2>
              <ul className="space-y-2 pl-4 list-disc marker:text-emerald-600">
                <li>
                  <strong>Authenticity Verification:</strong> Always scratch and scan the security hologram on brands like Elf Bar, Lost Mary, Uwell, and Vaporesso to avoid counterfeit clones.
                </li>
                <li>
                  <strong>{post.category === "E-Liquids" ? "Nicotine Formulation:" : "Battery & Coil Longevity:"}</strong>{" "}
                  {post.category === "E-Liquids"
                    ? "Choose 20mg–50mg nicotine salts for tight MTL pod kits (0.8Ω–1.2Ω) or 3mg–6mg freebase blends for higher-wattage sub-ohm tanks."
                    : "Modern dual-mesh coil architectures maintain consistent flavor output and prevent dry hits across the full e-liquid capacity."}
                </li>
                <li>
                  <strong>{post.category === "Gurgaon Delivery" ? "30–60 Min Coverage:" : "Gurgaon Express Fulfillment:"}</strong>{" "}
                  Same-day courier delivery across <Link href="/locations/dlf-phase-1" className="text-emerald-700 font-semibold hover:underline">DLF Phase 1–5</Link>, <Link href="/locations/cyber-city" className="text-emerald-700 font-semibold hover:underline">Cyber City</Link>, <Link href="/locations/golf-course-road" className="text-emerald-700 font-semibold hover:underline">Golf Course Road</Link>, and <Link href="/locations/sohna-road" className="text-emerald-700 font-semibold hover:underline">Sohna Road</Link> in plain, unbranded parcels with COD &amp; UPI support.
                </li>
              </ul>

              {matchedProducts.length > 0 && (
                <div className="pt-3 space-y-2.5">
                  <h2 className="text-lg sm:text-xl font-black text-[#192e42] tracking-tight">
                    Recommended Products Related to This Guide
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {matchedProducts.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.slug}`}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#84cc16] hover:bg-white transition space-y-1 block"
                      >
                        <div className="text-[10px] font-bold uppercase text-emerald-700">{item.brand}</div>
                        <div className="text-xs font-black text-[#192e42] line-clamp-2">{item.name}</div>
                        <div className="text-xs font-black text-emerald-700">{item.priceFormatted}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* WhatsApp Order Action Box */}
            <div className="mt-6 p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-black uppercase text-emerald-700 tracking-wider">
                  Need Help or Recommendations?
                </div>
                <div className="text-sm sm:text-base font-black text-[#192e42]">
                  Chat with our Gurgaon vape specialist on WhatsApp
                </div>
              </div>

              <a
                href={whatsappUrl}
                data-whatsapp-link=""
                data-whatsapp-text={`Hi Vape Shop Gurgaon, I was reading your guide "${post.title}" and would like product recommendations.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#84cc16] hover:bg-[#74b810] text-[#0f1d2b] font-black text-xs sm:text-sm shadow-sm transition active:scale-95 shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

          </article>

          {/* Related Articles */}
          <div className="space-y-3 pt-2">
            <h2 className="text-base font-black text-[#192e42]">
              More Gurgaon Vape Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {otherBlogs.map((b) => (
                <Link
                  key={b.id}
                  href={`/blog/${b.slug}`}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:border-[#84cc16] hover:shadow-sm transition block space-y-1.5 group"
                >
                  <div className="text-[10px] font-bold text-emerald-700">{b.category}</div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#192e42] group-hover:text-emerald-700 transition line-clamp-1">
                    {b.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2">
                    {b.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
