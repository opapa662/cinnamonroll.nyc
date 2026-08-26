import type { Metadata } from "next";
import Header from "@/components/Header";
import ReviewForm from "./ReviewForm";
import { supabase } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "Write a Review — cinnamonrolls.nyc",
  description: "Share your experience at your favorite NYC cinnamon roll spot.",
  alternates: { canonical: "https://cinnamonrolls.nyc/reviews" },
  openGraph: {
    title: "Write a Review — cinnamonrolls.nyc",
    description: "Share your experience at your favorite NYC cinnamon roll spot.",
    url: "https://cinnamonrolls.nyc/reviews",
  },
};

export default async function ReviewsPage() {
  const [{ data: locations }, { count }] = await Promise.all([
    supabase
      .from("locations")
      .select("id, name, display_name, neighborhood")
      .eq("visible", true)
      .eq("status", "open")
      .order("name"),
    supabase
      .from("locations")
      .select("*", { count: "exact", head: true })
      .eq("visible", true),
  ]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--cr-cream)", fontFamily: "var(--font-inter), -apple-system, sans-serif" }}>
      <Header count={count ?? 0} backLink />
      <div style={{ paddingTop: 80, paddingBottom: 48 }}>
        <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px 28px" }}>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--cr-brown-dark)", margin: "0 0 6px" }}>
            Write a review
          </h1>
          <p style={{ fontSize: 14, color: "#7A4010", margin: 0, lineHeight: 1.5 }}>
            Tried a great (or not-so-great) cinnamon roll? Share your experience.
          </p>
        </div>
        <ReviewForm locations={locations ?? []} />
      </div>
    </div>
  );
}
