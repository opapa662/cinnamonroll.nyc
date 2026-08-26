"use client";

import { useState } from "react";

interface Location {
  id: string;
  name: string;
  display_name: string | null;
  neighborhood: string | null;
}

interface Props {
  locations: Location[];
}

function StarPicker({ value, onChange }: { value: number; onChange: (r: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }} role="group" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          onMouseEnter={() => setHovered(s)}
          onMouseLeave={() => setHovered(0)}
          aria-label={`${s} star${s !== 1 ? "s" : ""}`}
          style={{
            background: "none", border: "none", cursor: "pointer", padding: 2,
            fontSize: 28, lineHeight: 1,
            color: s <= (hovered || value) ? "#e8a020" : "rgba(139,69,19,0.2)",
            transition: "color 0.1s",
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", boxSizing: "border-box",
  padding: "10px 14px", fontSize: 14,
  border: "1px solid rgba(139,69,19,0.2)", borderRadius: 8,
  background: "#fff", color: "var(--cr-brown-dark)",
  fontFamily: "var(--font-inter), -apple-system, sans-serif",
  outline: "none",
};

const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 13, fontWeight: 600,
  color: "#5a3a1a", marginBottom: 6,
};

export default function ReviewForm({ locations }: Props) {
  const [locationId, setLocationId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState("");
  const [visitMonth, setVisitMonth] = useState("");
  const [visitYear, setVisitYear] = useState("");
  const [rollStyleTried, setRollStyleTried] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [error, setError] = useState("");

  const selectedLocation = locations.find((l) => l.id === locationId);
  const locationLabel = selectedLocation
    ? (selectedLocation.display_name || selectedLocation.name)
    : "this spot";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!locationId) return setError("Please select a spot.");
    if (!name.trim()) return setError("Please enter your name.");
    if (rating === 0) return setError("Please select a rating.");
    if (body.trim().length < 15) return setError("Review must be at least 15 characters.");

    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location_id: locationId,
          reviewer_name: name.trim(),
          reviewer_email: email.trim() || undefined,
          rating,
          body: body.trim(),
          visited_at: visitMonth && visitYear ? `${visitYear}-${visitMonth}-01` : undefined,
          roll_style_tried: rollStyleTried.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmittedName(locationLabel);
        setSubmitted(true);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px" }}>
        <div style={{
          padding: "28px 24px", background: "#fff8f0",
          border: "1px solid rgba(139,69,19,0.2)", borderRadius: 12,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "var(--cr-brown-dark)", marginBottom: 8 }}>
            Review submitted!
          </div>
          <div style={{ fontSize: 14, color: "#7A4010", lineHeight: 1.6, marginBottom: 20 }}>
            Thanks for reviewing {submittedName}. It'll appear after a quick check.
          </div>
          <button
            onClick={() => {
              setLocationId(""); setName(""); setEmail(""); setRating(0);
              setBody(""); setVisitMonth(""); setVisitYear(""); setRollStyleTried("");
              setSubmitted(false);
            }}
            style={{
              padding: "9px 20px", fontSize: 13, fontWeight: 600,
              background: "var(--cr-brown)", color: "#fff",
              border: "none", borderRadius: 8, cursor: "pointer",
              fontFamily: "var(--font-inter), -apple-system, sans-serif",
            }}
          >
            Write another review
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 560, margin: "0 auto", padding: "0 20px" }}>
      <form onSubmit={handleSubmit} style={{ background: "#fff", border: "1px solid rgba(139,69,19,0.12)", borderRadius: 12, padding: "24px" }}>

        {/* Spot picker */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>
            Which spot? <span style={{ color: "#c0392b" }}>*</span>
          </label>
          <select
            value={locationId}
            onChange={(e) => setLocationId(e.target.value)}
            style={{ ...inputStyle, appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238B4513' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 38 }}
          >
            <option value="">Select a spot…</option>
            {locations.map((loc) => {
              const label = loc.display_name || loc.name;
              const sublabel = loc.neighborhood ? ` — ${loc.neighborhood}` : "";
              return (
                <option key={loc.id} value={loc.id}>{label}{sublabel}</option>
              );
            })}
          </select>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(139,69,19,0.08)", marginBottom: 20 }} />

        {/* Rating */}
        <div style={{ marginBottom: 18 }}>
          <label style={labelStyle}>Your rating <span style={{ color: "#c0392b" }}>*</span></label>
          <StarPicker value={rating} onChange={setRating} />
        </div>

        {/* Name */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>Your name <span style={{ color: "#c0392b" }}>*</span></label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane D."
            maxLength={80}
            style={inputStyle}
          />
        </div>

        {/* Review body */}
        <div style={{ marginBottom: 14 }}>
          <label style={labelStyle}>
            Your review <span style={{ color: "#c0392b" }}>*</span>
            <span style={{ fontWeight: 400, color: "#9C6B3C", marginLeft: 6 }}>min 15 characters</span>
          </label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={`What was your experience at ${locationLabel}? How was the cinnamon roll?`}
            rows={4}
            maxLength={1000}
            style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }}
          />
          <div style={{ fontSize: 11, color: "rgba(139,69,19,0.5)", textAlign: "right", marginTop: 3 }}>
            {body.length}/1000
          </div>
        </div>

        {/* Visit date + roll tried */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          <div>
            <label style={labelStyle}>When did you visit? <span style={{ fontWeight: 400, color: "#9C6B3C" }}>(optional)</span></label>
            <div style={{ display: "flex", gap: 8 }}>
              <select
                value={visitMonth}
                onChange={(e) => setVisitMonth(e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              >
                <option value="">Month</option>
                {["01","02","03","04","05","06","07","08","09","10","11","12"].map((m, i) => (
                  <option key={m} value={m}>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</option>
                ))}
              </select>
              <select
                value={visitYear}
                onChange={(e) => setVisitYear(e.target.value)}
                style={{ ...inputStyle, flex: 1 }}
              >
                <option value="">Year</option>
                {Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label style={labelStyle}>Roll you tried <span style={{ fontWeight: 400, color: "#9C6B3C" }}>(optional)</span></label>
            <input
              type="text"
              value={rollStyleTried}
              onChange={(e) => setRollStyleTried(e.target.value)}
              placeholder="e.g. classic, cardamom"
              maxLength={60}
              style={inputStyle}
            />
          </div>
        </div>

        {/* Email */}
        <div style={{ marginBottom: 20 }}>
          <label style={labelStyle}>Email <span style={{ fontWeight: 400, color: "#9C6B3C" }}>(optional, never shown)</span></label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={inputStyle}
          />
        </div>

        {error && (
          <div style={{ fontSize: 13, color: "#c0392b", marginBottom: 14 }}>{error}</div>
        )}

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: "100%", padding: "12px 24px", fontSize: 14, fontWeight: 700,
            background: "var(--cr-brown)", color: "#fff", border: "none", borderRadius: 8,
            cursor: submitting ? "not-allowed" : "pointer",
            opacity: submitting ? 0.6 : 1,
            fontFamily: "var(--font-inter), -apple-system, sans-serif",
          }}
        >
          {submitting ? "Submitting…" : "Submit review"}
        </button>
      </form>
    </div>
  );
}
