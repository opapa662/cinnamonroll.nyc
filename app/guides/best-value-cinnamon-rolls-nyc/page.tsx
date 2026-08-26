import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import GuideSpotCard, { type GuideSpotData } from "@/components/GuideSpotCard";
import { supabase } from "@/lib/supabase";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Best Value Cinnamon Rolls in NYC (Under $6, $6–$8, Splurge) | cinnamonrolls.nyc",
  description:
    "The best cinnamon rolls in NYC at every price point — from $5 standouts at Barachou and Bakeri to $10 hand-laminated rolls at Spirals. Every pick mapped.",
  alternates: { canonical: "https://cinnamonrolls.nyc/guides/best-value-cinnamon-rolls-nyc" },
  openGraph: {
    title: "Best Value Cinnamon Rolls in NYC",
    description: "The best cinnamon rolls in NYC at every price — from $5 standouts to $10 hand-laminated splurges.",
    url: "https://cinnamonrolls.nyc/guides/best-value-cinnamon-rolls-nyc",
    images: [{ url: "https://cinnamonrolls.nyc/icon.png", width: 512, height: 512 }],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Best Value Cinnamon Rolls in NYC",
    description: "Barachou ($5), Radio Bakery ($6.50), Spirals ($10) — NYC's best rolls at every price point.",
    images: ["https://cinnamonrolls.nyc/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Best Value Cinnamon Rolls in NYC — Every Price Point",
      "description": "The best cinnamon rolls in NYC at every price point — from $5 standouts to $10 hand-laminated splurges. Every pick mapped.",
      "url": "https://cinnamonrolls.nyc/guides/best-value-cinnamon-rolls-nyc",
      "datePublished": "2026-04-08T00:00:00Z",
      "dateModified": "2026-04-08T00:00:00Z",
      "image": "https://cinnamonrolls.nyc/icon.png",
      "author": { "@type": "Organization", "name": "cinnamonrolls.nyc", "url": "https://cinnamonrolls.nyc" },
      "publisher": {
        "@type": "Organization",
        "name": "cinnamonrolls.nyc",
        "url": "https://cinnamonrolls.nyc",
        "logo": "https://cinnamonrolls.nyc/icon.png",
      },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Map", "item": "https://cinnamonrolls.nyc" },
        { "@type": "ListItem", "position": 2, "name": "Guides", "item": "https://cinnamonrolls.nyc/guides" },
        { "@type": "ListItem", "position": 3, "name": "Best Value Cinnamon Rolls NYC" },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the best value cinnamon roll in NYC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Barachou in the West Village is the standout value pick — a $5 cinnamon roll that critic site Carboholic rated 9.7 out of 10. Bakeri in Williamsburg is also $5 for a cardamom-forward Norwegian-style roll. Both are exceptional for the price.",
          },
        },
        {
          "@type": "Question",
          "name": "How much does a cinnamon roll cost in NYC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "NYC cinnamon roll prices range from around $5 at spots like Barachou and Bakeri to $10 at Spirals in the East Village. Most dedicated roll shops fall in the $7–$9 range. Radio Bakery and Welcome Home — two of the city's most acclaimed spots — come in at $6.50.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the most expensive cinnamon roll in NYC?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Spirals in the East Village charges $10 for their signature roll, finished with a hand-made shortbread cookie crumble. It's one of the most technically distinctive rolls in the city — each one takes longer to make than a standard roll. The price reflects the process.",
          },
        },
        {
          "@type": "Question",
          "name": "Where can I get a great cinnamon roll in NYC for under $6?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Barachou (West Village, $5) and Bakeri (Williamsburg, $5) are both standouts under $6. Ciao Gloria in Bushwick is $5.50. These aren't budget compromises — they're genuinely excellent rolls that happen not to charge premium prices.",
          },
        },
      ],
    },
  ],
};

function parsePriceCents(price: string | null): number {
  if (!price) return 0;
  return Math.round(parseFloat(price.replace("$", "")) * 100);
}

export default async function BestValuePage() {
  const [{ data: priced }, countResult] = await Promise.all([
    supabase
      .from("locations")
      .select("id, name, display_name, neighborhood, borough, location_type, notes, google_rating, google_place_id, formatted_address, mentions, photo_url, roll_style, frosting_types, gluten_free, dairy_free, vegan, price_approx")
      .eq("visible", true)
      .not("price_approx", "is", null)
      .order("name"),
    supabase.from("locations").select("*", { count: "exact", head: true }).eq("visible", true),
  ]);

  const totalCount = countResult.count ?? 0;
  const spots = (priced ?? []) as GuideSpotData[];

  const under6 = spots.filter((s) => parsePriceCents(s.price_approx ?? null) < 600);
  const mid = spots.filter((s) => {
    const c = parsePriceCents(s.price_approx ?? null);
    return c >= 600 && c <= 800;
  });
  const splurge = spots.filter((s) => parsePriceCents(s.price_approx ?? null) > 800);

  const il: React.CSSProperties = {
    color: "var(--cr-brown-dark)",
    fontWeight: 600,
    textDecoration: "underline",
    textDecorationColor: "rgba(139,69,19,0.3)",
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cr-cream)", fontFamily: "var(--font-inter), -apple-system, sans-serif" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header count={totalCount} backLink />
      <div style={{ paddingTop: 60 }}>
        <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 24px 100px" }}>

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" style={{ fontSize: 12, color: "#9C6B3C", marginBottom: 24, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#9C6B3C", textDecoration: "none" }}>Map</Link>
            <span style={{ opacity: 0.4 }}>›</span>
            <Link href="/guides" style={{ color: "#9C6B3C", textDecoration: "none" }}>Guides</Link>
            <span style={{ opacity: 0.4 }}>›</span>
            <span>Best Value</span>
          </nav>

          {/* Hero */}
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 34, fontWeight: 800, color: "var(--cr-brown-dark)", margin: "0 0 16px", letterSpacing: "-0.03em", lineHeight: 1.15 }}>
              Best Value Cinnamon Rolls in NYC
            </h1>
            <div style={{ height: 2, background: "rgba(139,69,19,0.12)", borderRadius: 1 }} />
            <div style={{ fontSize: 12, color: "rgba(139,69,19,0.45)", marginTop: 8 }}>Updated April 2026</div>
          </div>

          <article>
            <p style={{ fontSize: 16, color: "#5a3a1a", lineHeight: 1.85, margin: "0 0 28px" }}>
              NYC cinnamon rolls range from $5 to $10. The price spread doesn&apos;t track quality as cleanly as you&apos;d expect — some of the best rolls in the city are also the cheapest. What you&apos;re paying for at the top end is usually labor: laminated doughs, hand-finished toppings, or limited daily production. Here&apos;s how the pricing breaks down across the spots on this map.
            </p>

            {/* Under $6 */}
            {under6.length > 0 && (
              <section style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--cr-brown-dark)", margin: "0 0 16px", letterSpacing: "-0.02em" }}>Under $6</h2>
                <p style={{ fontSize: 15, color: "#5a3a1a", lineHeight: 1.8, margin: "0 0 20px" }}>
                  The best value range in the city. <Link href="/locations/barachou" style={il}>Barachou</Link> in the West Village charges $5 for a roll that Carboholic rated 9.7 out of 10. <Link href="/locations/bakeri" style={il}>Bakeri</Link> in Williamsburg is $5 for a Norwegian-style cardamom roll. Neither is a budget compromise — both are genuinely excellent.
                </p>
                {under6.map((loc) => (
                  <GuideSpotCard key={loc.id} loc={loc} showNeighborhood />
                ))}
              </section>
            )}

            {/* $6–$8 */}
            {mid.length > 0 && (
              <section style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--cr-brown-dark)", margin: "0 0 16px", letterSpacing: "-0.02em" }}>$6 – $8</h2>
                <p style={{ fontSize: 15, color: "#5a3a1a", lineHeight: 1.8, margin: "0 0 20px" }}>
                  The heart of the market, and where most of the city&apos;s best-known rolls live. <Link href="/locations/radio-bakery" style={il}>Radio Bakery</Link> and <Link href="/locations/welcome-home" style={il}>Welcome Home</Link> — two of NYC&apos;s most acclaimed spots — both come in at $6.50. <Link href="/locations/sunday-morning" style={il}>Sunday Morning</Link> and <Link href="/locations/lappartement-4f" style={il}>L&apos;Appartement 4F</Link> charge $8, which feels fair given the production involved.
                </p>
                {mid.map((loc) => (
                  <GuideSpotCard key={loc.id} loc={loc} showNeighborhood />
                ))}
              </section>
            )}

            {/* Over $8 */}
            {splurge.length > 0 && (
              <section style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--cr-brown-dark)", margin: "0 0 16px", letterSpacing: "-0.02em" }}>Splurge ($8+)</h2>
                <p style={{ fontSize: 15, color: "#5a3a1a", lineHeight: 1.8, margin: "0 0 20px" }}>
                  Higher prices here reflect labor-intensive production. <Link href="/locations/spirals" style={il}>Spirals</Link> finishes every $10 roll with a hand-made shortbread cookie crumble — a detail that adds real time to each roll. <Link href="/locations/benjis-buns" style={il}>Benji&apos;s Buns</Link> at $9 is also open until midnight, which partly explains the premium.
                </p>
                {splurge.map((loc) => (
                  <GuideSpotCard key={loc.id} loc={loc} showNeighborhood />
                ))}
              </section>
            )}
          </article>

          {/* FAQ */}
          <section style={{ marginBottom: 40 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "0 0 16px" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(139,69,19,0.12)" }} />
              <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", color: "#9C6B3C", textTransform: "uppercase", whiteSpace: "nowrap" }}>
                Common questions
              </span>
              <div style={{ flex: 1, height: 1, background: "rgba(139,69,19,0.12)" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { q: "What is the best value cinnamon roll in NYC?", a: "Barachou in the West Village is the standout value pick — a $5 cinnamon roll that critic site Carboholic rated 9.7 out of 10. Bakeri in Williamsburg is also $5 for a cardamom-forward Norwegian-style roll. Both are exceptional for the price." },
                { q: "How much does a cinnamon roll cost in NYC?", a: "NYC cinnamon roll prices range from around $5 at spots like Barachou and Bakeri to $10 at Spirals in the East Village. Most dedicated roll shops fall in the $7–$9 range. Radio Bakery and Welcome Home — two of the city's most acclaimed spots — come in at $6.50." },
                { q: "What is the most expensive cinnamon roll in NYC?", a: "Spirals in the East Village charges $10 for their signature roll, finished with a hand-made shortbread cookie crumble. It's one of the most technically distinctive rolls in the city — each one takes longer to make than a standard roll. The price reflects the process." },
                { q: "Where can I get a great cinnamon roll in NYC for under $6?", a: "Barachou (West Village, $5) and Bakeri (Williamsburg, $5) are both standouts under $6. Ciao Gloria in Bushwick is $5.50. These aren't budget compromises — they're genuinely excellent rolls that happen not to charge premium prices." },
              ].map(({ q, a }) => (
                <details key={q} style={{ background: "#fff", borderRadius: 10, border: "1px solid rgba(139,69,19,0.1)", padding: "14px 18px" }}>
                  <summary style={{ fontSize: 14, fontWeight: 700, color: "var(--cr-brown-dark)", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                    {q}
                    <span style={{ fontSize: 18, color: "rgba(139,69,19,0.35)", flexShrink: 0 }}>+</span>
                  </summary>
                  <p style={{ fontSize: 14, color: "#5a3a1a", lineHeight: 1.7, margin: "12px 0 0" }}>{a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Also read */}
          <div style={{ marginBottom: 40 }}>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", color: "#9C6B3C", textTransform: "uppercase", margin: "0 0 12px" }}>
              Also read
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { href: "/guides/best-cinnamon-rolls-nyc", label: "Best in NYC" },
                { href: "/guides/types-of-cinnamon-rolls", label: "Types of Cinnamon Rolls" },
                { href: "/guides/best-vegan-cinnamon-rolls-nyc", label: "Best Vegan Rolls" },
              ].map(({ href, label }) => (
                <Link key={href} href={href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: "#fff", borderRadius: 8, border: "1px solid rgba(139,69,19,0.1)", textDecoration: "none" }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "var(--cr-brown-dark)" }}>{label}</span>
                  <span style={{ fontSize: 13, color: "rgba(139,69,19,0.4)" }}>→</span>
                </Link>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ background: "var(--cr-brown)", borderRadius: 12, padding: "24px", textAlign: "center" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8 }}>
              Explore all {totalCount} spots on the map
            </div>
            <div style={{ fontSize: 13, color: "rgba(255,248,240,0.8)", marginBottom: 16, lineHeight: 1.6 }}>
              Filter by neighborhood, type, rating, and more.
            </div>
            <Link
              href="/"
              style={{ display: "inline-block", padding: "10px 24px", background: "#fff", color: "var(--cr-brown)", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none" }}
            >
              Open the map →
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
