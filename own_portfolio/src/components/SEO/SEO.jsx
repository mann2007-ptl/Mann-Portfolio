import React from 'react';
import { Helmet } from 'react-helmet-async';

const PRIMARY_DOMAIN = 'https://mannpatel.cv';

export default function SEO({
    title = 'Mann Patel | Full-Stack Developer & Software Engineer',
    description = 'Mann Patel is a Full-Stack Software Engineer specializing in Next.js, React, Node.js, Express, MongoDB, Python FastAPI, and scalable cloud systems. Hackathon winner and 217+ DSA problem solver.',
    name = 'Mann Patel',
    type = 'website',
    url,
    keywords = 'Mann Patel, mannpatel.cv, Full Stack Developer, Software Engineer, Next.js Developer, MERN Stack Developer, Python FastAPI, React, MongoDB, System Design, Internship Portfolio'
}) {
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    const canonicalUrl = url || `${PRIMARY_DOMAIN}${pathname === '/' ? '/' : pathname}`;
    const ogImageUrl = `${PRIMARY_DOMAIN}/og-image.jpg`;

    // Generate Rich Structured Data (JSON-LD) anchored to primary domain mannpatel.cv
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${PRIMARY_DOMAIN}/#person`,
                "name": "Mann Patel",
                "url": `${PRIMARY_DOMAIN}/`,
                "image": {
                    "@type": "ImageObject",
                    "@id": `${PRIMARY_DOMAIN}/#personImage`,
                    "url": `${PRIMARY_DOMAIN}/photo.jpeg`,
                    "contentUrl": `${PRIMARY_DOMAIN}/photo.jpeg`,
                    "caption": "Mann Patel"
                },
                "jobTitle": "Full-Stack Software Engineer",
                "description": description,
                "sameAs": [
                    "https://mann-portfolio-six.vercel.app/",
                    "https://github.com/mann2007-ptl",
                    "https://www.linkedin.com/in/mann-patel-839b33399",
                    "https://www.youtube.com/@patelmann7197",
                    "https://leetcode.com/u/Mann2006/",
                    "https://x.com/mann_ptl_20"
                ]
            },
            {
                "@type": "ProfilePage",
                "@id": `${PRIMARY_DOMAIN}/#profile`,
                "url": canonicalUrl,
                "name": title,
                "mainEntity": {
                    "@id": `${PRIMARY_DOMAIN}/#person`
                },
                "image": {
                    "@id": `${PRIMARY_DOMAIN}/#personImage`
                }
            },
            {
                "@type": "WebSite",
                "@id": `${PRIMARY_DOMAIN}/#website`,
                "url": `${PRIMARY_DOMAIN}/`,
                "name": "Mann Patel Portfolio",
                "publisher": {
                    "@id": `${PRIMARY_DOMAIN}/#person`
                },
                "inLanguage": "en-IN"
            },
            {
                "@type": "WebPage",
                "@id": `${canonicalUrl}#webpage`,
                "url": canonicalUrl,
                "name": title,
                "description": description,
                "isPartOf": {
                    "@id": `${PRIMARY_DOMAIN}/#website`
                },
                "about": {
                    "@id": `${PRIMARY_DOMAIN}/#person`
                },
                "primaryImageOfPage": {
                    "@id": `${PRIMARY_DOMAIN}/#personImage`
                },
                "inLanguage": "en-IN"
            },
            {
                "@type": "SoftwareApplication",
                "@id": `${PRIMARY_DOMAIN}/#software`,
                "name": "Software Projects",
                "applicationCategory": "DeveloperApplication",
                "operatingSystem": "Web",
                "author": {
                    "@id": `${PRIMARY_DOMAIN}/#person`
                }
            }
        ]
    };

    return (
        <Helmet>
            {/* Standard Meta Tags */}
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={ogImageUrl} />
            <meta property="og:site_name" content={name} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:creator" content="@mann_ptl_20" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImageUrl} />

            {/* Dynamic Inject: Structured Data JSON-LD */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
}
