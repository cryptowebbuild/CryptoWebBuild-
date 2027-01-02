import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonical?: string;
  image?: string;
  type?: 'website' | 'article' | 'profile';
  publishedTime?: string;
  author?: string;
  noIndex?: boolean;
  schema?: Record<string, any>;
  schemaType?: 'Person' | 'Organization' | 'Service' | 'FAQPage' | 'Article';
  breadcrumb?: Array<{ name: string; path: string }>;
  faq?: Array<{ question: string; answer: string }>;
}

const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  keywords = [],
  canonical, 
  image, 
  type = 'website',
  publishedTime,
  author = 'Shagar Ahmed',
  noIndex = false,
  schema,
  schemaType = 'Organization',
  breadcrumb,
  faq
}) => {
  const siteUrl = 'https://cryptowebbuild.com';
  
  // 1. Unified Brand Identity: CryptoWebBuild by Shagar Ahmed
  const defaultTitle = "Sub-Second Web Engineering | CryptoWebBuild";
  const defaultDescription = "Sub-second Next.js storefronts, Django backends, and technical SEO. Public builds, public numbers, and full source handover by Shagar Ahmed.";
  const defaultImage = `${siteUrl}/og-default.png?v=20261217`;

  // 2. Resolve Final Values with Strict Length Clamping for 100% Ahrefs Health Score
  const rawTitle = title ? title.replace(/CryptoWebBuild/gi, 'CryptoWebBuild') : defaultTitle;
  // If rawTitle already contains CryptoWebBuild or is longer than 45 chars, keep as is; otherwise append suffix if under 60 chars
  let finalTitle = rawTitle;
  if (!rawTitle.includes('CryptoWebBuild') && rawTitle.length + 18 <= 60) {
    finalTitle = `${rawTitle} | CryptoWebBuild`;
  }
  // Clamp head title/meta to audit-safe lengths at a word boundary.
  // Page H1s are untouched; only <title>/meta/OG/schema text is trimmed.
  const clamp = (value: string, max: number) => {
    if (value.length <= max) return value;
    const cut = value.slice(0, max + 1);
    const at = cut.lastIndexOf(' ');
    return (at > max * 0.6 ? cut.slice(0, at) : value.slice(0, max)).replace(/[\s|\-–—:,;]+$/, '');
  };
  finalTitle = clamp(finalTitle, 60);

  const finalDescription = clamp(
    (description || defaultDescription).replace(/CryptoWebBuild/gi, 'CryptoWebBuild'),
    155,
  );
  const cleanImage = image ? image.replace(/https?:\/\/CryptoWebBuild\.com/gi, siteUrl) : '';
  const finalImage = cleanImage ? (cleanImage.startsWith('http') ? cleanImage : `${siteUrl}${cleanImage}`) : defaultImage;

  // 3. Robust Canonical Logic
  const getCanonicalUrl = () => {
    if (canonical) {
      const cleaned = canonical.replace(/https?:\/\/CryptoWebBuild\.com/gi, siteUrl);
      // Never canonicalise to a redirecting URL (see public/_redirects).
      const redirectMap: Record<string, string> = {
        '/videos': '/projects',
        '/bangladesh': '/fcommerce',
      };
      const pathOnly = cleaned.startsWith('http') ? new URL(cleaned).pathname : cleaned;
      const finalPath = redirectMap[pathOnly] || pathOnly;
      return `${siteUrl}${finalPath}`;
    }
    if (typeof window !== 'undefined') {
      return `${siteUrl}${window.location.pathname}`;
    }
    return siteUrl;
  };

  const fullCanonical = getCanonicalUrl();

  // 4. Comprehensive High-Intent Keywords
  const globalKeywords = [
    'CryptoWebBuild',
    'Shagar Ahmed',
    'Full-Stack Product Engineer',
    'Python Django Developer',
    'React Next.js Agency',
    'Technical SEO Optimization',
    'High-Converting E-Commerce Website',
    'Custom AI Agents & RAG Automation',
    'Web3 Infrastructure Architect'
  ];
  
  const allKeywords = [...new Set([...keywords.map(k => k.replace(/CryptoWebBuild/gi, 'CryptoWebBuild')), ...globalKeywords])];

  // 5. Structured Data (Schema.org JSON-LD)
  const generateSchema = () => {
    if (schema) return schema;

    const baseSchema: Record<string, any> = {
      "@context": "https://schema.org",
      "url": fullCanonical,
      "image": {
        "@type": "ImageObject",
        "url": finalImage
      },
      "description": finalDescription,
      "sameAs": [
        "https://github.com/cryptowebbuild",
        "https://www.linkedin.com/in/shagar-ahmed",
        "https://www.facebook.com/cryptowebbuild",
        "https://www.instagram.com/cryptowebbuild",
        "https://x.com/CryptoWebBuildX",
        "https://www.youtube.com/@cryptowebbuildYT",
        "https://medium.com/@cryptowebbuild",
        "https://clutch.co/profile/cryptowebbuild",
        "https://www.fiverr.com/shagar_ahmed",
        "https://wa.me/8801618138820"
      ]
    };

    let organizationSchema: Record<string, any> | null = null;

    if (schemaType === 'Organization') {
      organizationSchema = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "ProfessionalService",
            "@id": `${siteUrl}/#organization`,
            "name": "CryptoWebBuild",
            "alternateName": "CryptoWebBuild Engineering Studio by Shagar Ahmed",
            "url": siteUrl,
            "image": finalImage,
            "description": finalDescription,
            "logo": {
              "@type": "ImageObject",
              "url": `${siteUrl}/hero-avatar.webp`
            },
            "priceRange": "$$-$$$",
            "telephone": "+8801618138820",
            "email": "hello@cryptowebbuild.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dhaka",
              "addressCountry": "BD"
            },
            "areaServed": "Global",
            "founder": {
              "@type": "Person",
              "@id": `${siteUrl}/#founder`,
              "name": "Shagar Ahmed",
              "alternateName": "Sagor Ahamed",
              "jobTitle": "Founder & Principal Full-Stack Architect",
              "url": `${siteUrl}/about`,
              "sameAs": [
                "https://github.com/cryptowebbuild",
                "https://www.linkedin.com/in/shagar-ahmed",
                "https://x.com/CryptoWebBuildX",
                "https://www.youtube.com/@cryptowebbuildYT",
                "https://medium.com/@cryptowebbuild"
              ]
            },
            "sameAs": [
              "https://github.com/cryptowebbuild",
              "https://www.linkedin.com/in/shagar-ahmed",
              "https://www.facebook.com/cryptowebbuild",
              "https://www.instagram.com/cryptowebbuild",
              "https://x.com/CryptoWebBuildX",
              "https://www.fiverr.com/shagar_ahmed",
              "https://www.youtube.com/@cryptowebbuildYT",
              "https://medium.com/@cryptowebbuild",
              "https://clutch.co/profile/cryptowebbuild",
              "https://wa.me/8801618138820"
            ],
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "contactType": "sales",
                "telephone": "+8801618138820",
                "email": "hello@cryptowebbuild.com",
                "availableLanguage": ["English", "Bengali"]
              }
            ]
          },
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            "url": siteUrl,
            "name": "CryptoWebBuild",
            "publisher": {
              "@id": `${siteUrl}/#organization`
            }
          },
          {
            "@type": "ItemList",
            "name": "Projects, Samples and Own Products (labelled)",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Edel Bangladesh — 1-Click Luxury E-Commerce Storefront",
                "url": "https://cryptowebbuild.github.io/edel-bangladesh/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "ClickRunClaw — Cloud Automation SaaS",
                "url": "https://clickrunclaw.com/"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "ShopFast — Headless Next.js E-Commerce",
                "url": `${siteUrl}/shopfast`
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": "Just Imagine Heating - Local Service SEO & Lead Capture",
                "url": `${siteUrl}/justimagine`
              }
            ]
          }
        ]
      };

      // Keep the entity graph when a page also carries an FAQ block.
      if (!(faq && faq.length > 0)) return organizationSchema;
    }

    if (schemaType === 'Service') {
      return {
        ...baseSchema,
        "@type": "Service",
        "name": finalTitle,
        "provider": {
          "@type": "Organization",
          "name": "CryptoWebBuild",
          "url": siteUrl,
          "logo": {
            "@type": "ImageObject",
            "url": `${siteUrl}/hero-avatar.webp`
          }
        },
        "areaServed": "Global",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Full-Stack Web Engineering, Technical SEO & AI Automation Services",
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "High-Converting Web & Full-Stack Product Engineering (Python/Django, React, Next.js)" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Technical SEO & Sub-Second Speed Optimization (strong PageSpeed scores)" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom AI Agents & Business Workflow Automation (RAG, WhatsApp, Telegram)" } }
          ]
        }
      };
    }

    let articleSchema: Record<string, any> | null = null;
    let faqSchema: Record<string, any> | null = null;

    if (schemaType === 'Article' || type === 'article') {
      articleSchema = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": fullCanonical
        },
        "headline": finalTitle,
        "description": finalDescription,
        "image": finalImage,
        "author": {
          "@type": "Person",
          "name": author,
          "url": `${siteUrl}/about`
        },
        "publisher": {
          "@type": "Organization",
          "name": "CryptoWebBuild",
          "logo": {
            "@type": "ImageObject",
            "url": `${siteUrl}/hero-avatar.webp`
          }
        },
        "datePublished": publishedTime || new Date().toISOString(),
        "dateModified": publishedTime || new Date().toISOString()
      };
    }

    if (schemaType === 'FAQPage' || (faq && faq.length > 0)) {
      faqSchema = {
        ...baseSchema,
        "@type": "FAQPage",
        "mainEntity": faq?.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        })) || []
      };
    }

    // Breadcrumb trail: explicit prop wins, otherwise derive from the canonical path.
    let breadcrumbSchema: Record<string, any> | null = null;
    const trail =
      breadcrumb && breadcrumb.length > 0
        ? breadcrumb
        : canonical && canonical.startsWith('/blog/')
        ? [
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: finalTitle, path: canonical },
          ]
        : null;

    if (trail && trail.length > 0) {
      breadcrumbSchema = {
        "@type": "BreadcrumbList",
        "itemListElement": trail.map((item, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": item.name,
          "item": item.path.startsWith('http') ? item.path : `${siteUrl}${item.path}`,
        })),
      };
    }

    const organizationParts =
      organizationSchema && Array.isArray((organizationSchema as Record<string, any>)['@graph'])
        ? ((organizationSchema as Record<string, any>)['@graph'] as Record<string, any>[])
        : organizationSchema
        ? [organizationSchema]
        : [];

    const parts = [articleSchema, faqSchema, breadcrumbSchema, ...organizationParts].filter(Boolean) as Record<string, any>[];
    if (parts.length === 1) return parts[0];
    if (parts.length > 1) return parts;

    return {
      ...baseSchema,
      "@type": "Person",
      "name": author,
      "jobTitle": "Full-Stack Product Engineer & AI Automation Architect",
      "worksFor": {
        "@type": "Organization",
        "name": "CryptoWebBuild",
        "url": siteUrl
      },
      "knowsAbout": [
        "Python",
        "Django",
        "PostgreSQL",
        "React.js",
        "Next.js",
        "Technical SEO",
        "E-Commerce Conversion Optimization",
        "RAG AI Agents",
        "Web3 Infrastructure"
      ]
    };
  };

  const finalSchema = generateSchema();

  return (
    <Helmet>
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <link rel="canonical" href={fullCanonical} />
      <meta name="author" content={author} />
      
      <meta 
        name="robots" 
        content={noIndex 
          ? "noindex, nofollow" 
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        } 
      />

      {/* Open Graph */}
      <meta property="og:site_name" content="CryptoWebBuild" />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:image:type" content={finalImage.includes('images.pexels.com') ? 'image/jpeg' : finalImage.includes('.png') ? 'image/png' : 'image/webp'} />
      <meta property="og:image:width" content={finalImage.includes('/blog/covers/') || finalImage.includes('justimagine-hero') ? '1600' : '1200'} />
      <meta property="og:image:height" content={finalImage.includes('/blog/covers/') ? '900' : finalImage.includes('justimagine-hero') ? '1000' : '630'} />
      <meta property="og:image:alt" content={finalTitle} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@CryptoWebBuildX" />
      <meta name="twitter:creator" content="@CryptoWebBuildX" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={finalImage} />

      {type === 'article' && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === 'article' && (
        <meta property="article:author" content={author} />
      )}

      <script type="application/ld+json">
        {JSON.stringify(
          Array.isArray(finalSchema)
            ? {
                '@context': 'https://schema.org',
                '@graph': finalSchema.map((entry: any) => {
                  const { '@context': _ignored, ...rest } = entry;
                  return rest;
                }),
              }
            : finalSchema
        )}
      </script>
    </Helmet>
  );
};

export default SEO;
