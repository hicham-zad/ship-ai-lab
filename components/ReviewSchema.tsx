// Organisation details only. No Review or AggregateRating markup: Google does not allow ratings a business publishes
// about itself (or copies from Upwork/Fiverr), and Search Console reported errors on it. The reviews stay visible
// on the page (ClientReviews).
export default function ReviewSchema() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://shipailab.com/#organization",
    name: "ShipAI Lab",
    description: "ShipAI Lab is a 5-star rated AI development agency specializing in SaaS platforms, mobile apps, and AI-powered applications. Trusted by clients worldwide with 100% five-star reviews on Upwork and Fiverr.",
    url: "https://shipailab.com",
    telephone: "251-332-3311",
    email: "contact@shipailab.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "30 N Gould St Ste R",
      addressLocality: "Sheridan",
      addressRegion: "WY",
      postalCode: "82801",
      addressCountry: "US",
    },
    sameAs: [
      "https://www.upwork.com/freelancers/~014be778a3616e96a3",
      "https://www.fiverr.com/s/jjxkjpL",
    ],
    priceRange: "$$",
    serviceType: ["AI Development", "SaaS Development", "Mobile App Development", "Web Application Development"],
    areaServed: "Worldwide",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
