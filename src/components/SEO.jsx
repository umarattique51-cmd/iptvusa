import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, keywords, url }) => {
    const siteTitle = 'IPTV USA | Best IPTV Service with 10% OFF + Free Trial';
    const siteDescription = 'Experience the best IPTV USA subscription for sports and movies. Get affordable IPTV USA 4K and 8K channels with 35000+ live channels and buffer-free streaming on Firestick and Smart TV.';
    const siteUrl = 'https://iptvusahub.store';

    const finalTitle = title ? `${title} | IPTV USA` : siteTitle;
    const finalDescription = description || siteDescription;
    const finalUrl = url ? url : siteUrl;

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{finalTitle}</title>
            <meta name="description" content={finalDescription} />
            <meta name="keywords" content={keywords || "IPTV USA, best IPTV USA subscription, IPTV USA 4K streaming, IPTV USA 8K service, IPTV live TV USA, IPTV sports streaming USA, IPTV movies and series USA, premium IPTV USA provider, IPTV subscription USA, best IPTV USA subscription for sports and movies, affordable IPTV USA 4K and 8K channels, IPTV USA service with 35000+ live channels, buffer-free IPTV streaming USA, IPTV USA for Firestick and Smart TV, instant IPTV activation USA service"} />
            <link rel="canonical" href={finalUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={finalUrl} />
            <meta property="og:title" content={finalTitle} />
            <meta property="og:description" content={finalDescription} />
            <meta property="og:image" content="https://iptvusahub.store/used%20images/hero_section_image.jpeg" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={finalUrl} />
            <meta property="twitter:title" content={finalTitle} />
            <meta property="twitter:description" content={finalDescription} />
            <meta property="twitter:image" content="https://iptvusahub.store/used%20images/hero_section_image.jpeg" />
        </Helmet>
    );
};

export default SEO;
