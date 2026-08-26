"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { toPng } from "html-to-image";
import { CAROUSELS } from "./carousel-data";
import { CarouselSlideCard } from "./CarouselCard";

const LOGO_URL = "/icon.png";

const B = {
  cream: "#fff8f0",
  darkBrown: "#3d1c02",
  saddleBrown: "#8b4513",
  midBrown: "#9c6b3c",
  lightBrown: "#b08060",
  accent: "#d4904a",
  warmTan: "#f5e6d3",
  featuredBg: "#fdf0e0",
  photoBg: "#f0dcc8",
  divider: "#e8d5c0",
};

export interface Spot {
  id: string;
  name: string;
  neighborhood: string;
  borough: string;
  type: string;
  rating: number | null;
  review_count: number | null;
  notes: string;
  review: string;
  hours: string;
  featured_by: string[] | null;
  instagram: string;
  photo_url: string | null;
  roll_style: string | null;
  gluten_free: boolean;
  dairy_free: boolean;
  vegan: boolean;
  address: string | null;
}

interface PhotoCrop {
  x: number;
  y: number;
  zoom: number;
}

const DEFAULT_CROP: PhotoCrop = { x: 50, y: 50, zoom: 1 };

function IGCard({
  spot,
  photoCrop,
  onPhotoClick,
}: {
  spot: Spot;
  photoCrop?: PhotoCrop;
  onPhotoClick?: (x: number, y: number) => void;
}) {
  const crop = photoCrop ?? DEFAULT_CROP;
  const metaParts: React.ReactNode[] = [];

  if (spot.rating) {
    metaParts.push(
      <span key="star" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
        <span style={{ color: B.accent, fontSize: 26 }}>★</span>
        <span style={{ fontWeight: 600, color: B.darkBrown, marginRight: 4 }}>{spot.rating}</span>
        {spot.review_count && (
          <span style={{ fontSize: 22, color: B.midBrown }}>({spot.review_count.toLocaleString()})</span>
        )}
      </span>
    );
  }

  if (spot.hours) {
    if (metaParts.length > 0) {
      metaParts.push(
        <span key="divider" style={{ margin: "0 18px", color: B.divider, fontWeight: 300 }}>|</span>
      );
    }
    metaParts.push(
      <span key="hours" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <svg viewBox="0 0 20 20" style={{ width: 22, height: 22, flexShrink: 0 }}>
          <circle cx="10" cy="10" r="8" fill="none" stroke={B.midBrown} strokeWidth="1.5" />
          <path d="M10 6V10L13 13" fill="none" stroke={B.midBrown} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span>{spot.hours}</span>
      </span>
    );
  }

  return (
    <div
      style={{
        width: 1080,
        height: 1440,
        background: B.cream,
        fontFamily: "Inter, system-ui, sans-serif",
        color: B.darkBrown,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: B.darkBrown,
          padding: "14px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_URL}
            alt=""
            crossOrigin="anonymous"
            style={{ width: 46, height: 46, borderRadius: 10, objectFit: "cover" }}
          />
          <div style={{ fontWeight: 600, fontSize: 23, color: B.cream, letterSpacing: "0.8px" }}>
            cinnamonrolls.nyc
          </div>
        </div>
        <div
          style={{
            fontSize: 20,
            color: B.accent,
            fontStyle: "italic",
            whiteSpace: "nowrap",
            letterSpacing: "0.3px",
          }}
        >
          the ultimate map of the city&apos;s best swirls
        </div>
      </div>

      {/* Photo */}
      <div
        style={{
          width: "100%",
          height: 680,
          background: B.photoBg,
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {spot.photo_url ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={spot.photo_url}
              alt=""
              crossOrigin="anonymous"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: `${crop.x}% ${crop.y}%`,
                transform: `scale(${crop.zoom})`,
                transformOrigin: `${crop.x}% ${crop.y}%`,
                display: "block",
              }}
            />
            {onPhotoClick && (
              <>
                <div
                  style={{ position: "absolute", inset: 0, cursor: "crosshair", zIndex: 1 }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                    onPhotoClick(x, y);
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${crop.x}%`,
                    top: `${crop.y}%`,
                    transform: "translate(-50%, -50%)",
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.9)",
                    border: "2.5px solid #8B4513",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
                    pointerEvents: "none",
                    zIndex: 2,
                  }}
                />
              </>
            )}
          </>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              gap: 12,
              color: B.midBrown,
              fontSize: 22,
              opacity: 0.5,
            }}
          >
            <svg viewBox="0 0 48 48" style={{ width: 80, height: 80 }}>
              <rect x="6" y="10" width="36" height="28" rx="4" fill="none" stroke={B.midBrown} strokeWidth="1.8" />
              <circle cx="18" cy="22" r="4" fill="none" stroke={B.midBrown} strokeWidth="1.5" />
              <path d="M6 34 L18 26 L26 32 L34 24 L42 30 L42 38 L6 38Z" fill={B.midBrown} opacity={0.15} />
            </svg>
            Cinnamon roll photo
          </div>
        )}
        {/* Location badge — always on top */}
        <div
          style={{
            position: "absolute",
            bottom: 18,
            left: 28,
            background: "rgba(61,28,2,0.82)",
            color: B.cream,
            padding: "8px 22px",
            borderRadius: 40,
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "0.7px",
            zIndex: 3,
          }}
        >
          {spot.neighborhood} · {spot.borough}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          padding: "36px 48px 42px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          minHeight: 0,
        }}
      >
        {/* Name + rating + address grouped — stay close together */}
        <div>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.05, marginBottom: 18 }}>
            {spot.name}
          </div>
          {metaParts.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: B.midBrown, marginBottom: spot.address ? 10 : 0 }}>
              {metaParts}
            </div>
          )}
          {spot.address && (
            <div style={{ fontSize: 22, color: B.lightBrown, letterSpacing: "0.2px" }}>
              {spot.address}
            </div>
          )}
        </div>

        {/* Type chip + notes */}
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          {spot.type && (
            <div
              style={{
                fontSize: 20,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "1.2px",
                color: B.saddleBrown,
                background: B.warmTan,
                padding: "8px 20px",
                borderRadius: 6,
                whiteSpace: "nowrap",
                flexShrink: 0,
                marginTop: 5,
              }}
            >
              {spot.type}
            </div>
          )}
          <div style={{ fontSize: 32, lineHeight: 1.45 }}>{spot.notes}</div>
        </div>

        {/* Review quote */}
        {spot.review && (
          <div style={{ fontSize: 28, fontStyle: "italic", color: B.midBrown, lineHeight: 1.5 }}>
            &ldquo;{spot.review.replace(/^[""'"]+|[""'"]+$/g, "").trim()}&rdquo;
          </div>
        )}

        {(spot.roll_style || spot.gluten_free || spot.dairy_free || spot.vegan || (spot.featured_by && spot.featured_by.length > 0)) && (
          <div>
            <div style={{ height: 2, background: B.divider, marginBottom: 22 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              {spot.roll_style && (
                <>
                  <div
                    style={{
                      fontSize: 20,
                      textTransform: "uppercase",
                      letterSpacing: 2,
                      color: B.lightBrown,
                      fontWeight: 500,
                    }}
                  >
                    Roll style
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      fontSize: 26,
                      fontWeight: 600,
                      color: B.saddleBrown,
                      background: B.warmTan,
                      padding: "10px 28px",
                      borderRadius: 40,
                    }}
                  >
                    {spot.roll_style}
                  </div>
                </>
              )}
              {(spot.gluten_free || spot.dairy_free || spot.vegan) && (
                <>
                  {[
                    spot.gluten_free && "Gluten-free",
                    spot.dairy_free && "Dairy-free",
                    spot.vegan && "Vegan",
                  ].filter(Boolean).map((label) => (
                    <div
                      key={label as string}
                      style={{
                        display: "inline-flex",
                        fontSize: 26,
                        fontWeight: 600,
                        color: "#166534",
                        background: "#dcfce7",
                        padding: "10px 28px",
                        borderRadius: 40,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </>
              )}
              {spot.featured_by && spot.featured_by.length > 0 && (
                <>
                  <div
                    style={{
                      fontSize: 20,
                      textTransform: "uppercase",
                      letterSpacing: 2,
                      color: B.lightBrown,
                      fontWeight: 500,
                      marginLeft: 0,
                    }}
                  >
                    Featured by
                  </div>
                  {spot.featured_by.map((m) => (
                    <div
                      key={m}
                      style={{
                        display: "inline-flex",
                        fontSize: 26,
                        fontWeight: 600,
                        color: B.saddleBrown,
                        background: B.featuredBg,
                        padding: "10px 28px",
                        borderRadius: 40,
                      }}
                    >
                      {m}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type Mode = "spot" | "carousel";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function IGGeneratorClient({ spots }: { spots: Spot[] }) {
  const [mode, setMode] = useState<Mode>("spot");

  // Spot card state
  const [selectedId, setSelectedId] = useState(spots[0]?.id ?? "");
  const [photoCrop, setPhotoCrop] = useState<PhotoCrop>(DEFAULT_CROP);

  // Carousel state
  const [selectedCarouselId, setSelectedCarouselId] = useState(CAROUSELS[0].id);
  const [slideIndex, setSlideIndex] = useState(0);
  const [exportSlideIndex, setExportSlideIndex] = useState(0);
  const [captionCopied, setCaptionCopied] = useState(false);

  const [exporting, setExporting] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const exportRef = useRef<HTMLDivElement>(null);

  const selectedSpot = spots.find((s) => s.id === selectedId) ?? spots[0] ?? null;
  const selectedCarousel = CAROUSELS.find((c) => c.id === selectedCarouselId) ?? CAROUSELS[0];

  // Reset crop when spot changes
  useEffect(() => {
    setPhotoCrop(DEFAULT_CROP);
  }, [selectedId]);

  // Reset slide index when carousel changes
  useEffect(() => {
    setSlideIndex(0);
  }, [selectedCarouselId]);

  // Scale the preview card to fit the container
  useEffect(() => {
    const cardHeight = mode === "carousel" ? 1350 : 1440;
    function resize() {
      if (!wrapperRef.current || !previewRef.current) return;
      const w = wrapperRef.current.clientWidth;
      if (w === 0) return;
      const scale = w / 1080;
      previewRef.current.style.transform = `scale(${scale})`;
      previewRef.current.style.transformOrigin = "top left";
      wrapperRef.current.style.height = `${cardHeight * scale}px`;
    }
    resize();
    const t = setTimeout(resize, 100);
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  // ── Export: single spot card ───────────────────────────────────────────────
  async function handleExportSpot() {
    if (!selectedSpot || !exportRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(exportRef.current, { width: 1080, height: 1440, pixelRatio: 1 });
      const a = document.createElement("a");
      a.download = `${slug(selectedSpot.name)}-${slug(selectedSpot.neighborhood)}-ig.png`;
      a.href = dataUrl;
      a.click();
    } catch (e) {
      console.error("Export failed:", e);
      alert("Export failed — check the console for details.");
    } finally {
      setExporting(false);
    }
  }

  // ── Export: single carousel slide ─────────────────────────────────────────
  async function handleExportSlide(index: number) {
    if (!exportRef.current) return;
    setExporting(true);
    flushSync(() => setExportSlideIndex(index));
    try {
      await new Promise((r) => setTimeout(r, 80));
      const dataUrl = await toPng(exportRef.current, { width: 1080, height: 1350, pixelRatio: 1 });
      const a = document.createElement("a");
      a.download = `${selectedCarousel.id}-${String(index + 1).padStart(2, "0")}.png`;
      a.href = dataUrl;
      a.click();
    } catch (e) {
      console.error("Export failed:", e);
      alert("Export failed — check the console for details.");
    } finally {
      setExporting(false);
    }
  }

  // ── Export: all carousel slides ────────────────────────────────────────────
  async function handleExportAll() {
    if (!exportRef.current) return;
    setExporting(true);
    try {
      for (let i = 0; i < selectedCarousel.slides.length; i++) {
        flushSync(() => setExportSlideIndex(i));
        await new Promise((r) => setTimeout(r, 120));
        const dataUrl = await toPng(exportRef.current, { width: 1080, height: 1350, pixelRatio: 1 });
        const a = document.createElement("a");
        a.download = `${selectedCarousel.id}-${String(i + 1).padStart(2, "0")}.png`;
        a.href = dataUrl;
        a.click();
        await new Promise((r) => setTimeout(r, 250));
      }
    } catch (e) {
      console.error("Export all failed:", e);
      alert("Export failed — check the console for details.");
    } finally {
      setExporting(false);
    }
  }

  async function copyCaption() {
    await navigator.clipboard.writeText(selectedCarousel.caption);
    setCaptionCopied(true);
    setTimeout(() => setCaptionCopied(false), 2000);
  }

  if (spots.length === 0) {
    return (
      <div style={{ padding: 40, color: B.midBrown, fontFamily: "Inter, sans-serif" }}>
        No spots found.
      </div>
    );
  }

  const hasPhoto = !!selectedSpot?.photo_url;
  const totalSlides = selectedCarousel.slides.length;
  const currentSlide = selectedCarousel.slides[slideIndex];

  const tabStyle = (active: boolean): React.CSSProperties => ({
    padding: "8px 22px",
    fontSize: 13,
    fontWeight: 600,
    fontFamily: "inherit",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    background: active ? B.darkBrown : "transparent",
    color: active ? B.cream : B.midBrown,
    transition: "background 0.15s, color 0.15s",
  });

  return (
    <div style={{ minHeight: "100vh", background: B.cream, fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* Top bar */}
      <div
        style={{
          background: B.darkBrown,
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_URL} alt="" style={{ width: 36, height: 36, borderRadius: 8 }} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 16, color: B.cream }}>IG Post Generator</div>
            <div style={{ fontSize: 11, color: B.accent, fontStyle: "italic" }}>cinnamonrolls.nyc</div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11,
            color: B.accent,
            background: "rgba(212,144,74,0.12)",
            padding: "5px 12px",
            borderRadius: 20,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
          {spots.length} spots
        </div>
      </div>

      {/* Main content */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 32px 48px" }}>

        {/* Mode toggle */}
        <div
          style={{
            display: "inline-flex",
            background: B.warmTan,
            borderRadius: 10,
            padding: 4,
            marginBottom: 24,
            gap: 2,
          }}
        >
          <button style={tabStyle(mode === "spot")} onClick={() => setMode("spot")}>
            Spot Card
          </button>
          <button style={tabStyle(mode === "carousel")} onClick={() => setMode("carousel")}>
            Carousel Slide
          </button>
        </div>

        {/* ── SPOT CARD MODE ───────────────────────────────────────────────── */}
        {mode === "spot" && (
          <>
            <div style={{ marginBottom: 20 }}>
              <label
                htmlFor="spot-select"
                style={{ display: "block", fontSize: 12, fontWeight: 600, color: B.midBrown, marginBottom: 8, textTransform: "uppercase", letterSpacing: "1px" }}
              >
                Select spot
              </label>
              <select
                id="spot-select"
                value={selectedId}
                onChange={(e) => setSelectedId(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: `1.5px solid ${B.divider}`,
                  borderRadius: 10,
                  background: "#fff",
                  fontSize: 15,
                  fontFamily: "inherit",
                  color: B.darkBrown,
                  outline: "none",
                  cursor: "pointer",
                  appearance: "auto",
                }}
              >
                {spots.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — {s.neighborhood}, {s.borough}
                  </option>
                ))}
              </select>
            </div>

            {/* Preview */}
            <div
              ref={wrapperRef}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${B.divider}`,
                marginBottom: 12,
                background: B.cream,
              }}
            >
              <div ref={previewRef} style={{ width: 1080, height: 1440 }}>
                {selectedSpot && (
                  <IGCard
                    spot={selectedSpot}
                    photoCrop={photoCrop}
                    onPhotoClick={hasPhoto ? (x, y) => setPhotoCrop((p) => ({ ...p, x, y })) : undefined}
                  />
                )}
              </div>
            </div>

            {/* Photo crop controls */}
            {hasPhoto && (
              <div
                style={{
                  marginBottom: 12,
                  padding: "12px 16px",
                  background: "#fff",
                  borderRadius: 10,
                  border: `1px solid ${B.divider}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div style={{ flexShrink: 0 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: B.midBrown, marginBottom: 2 }}>
                    Focal point
                  </div>
                  <div style={{ fontSize: 12, fontFamily: "monospace", color: B.darkBrown }}>
                    {photoCrop.x}% · {photoCrop.y}%
                  </div>
                  <div style={{ fontSize: 10, color: B.midBrown, marginTop: 2 }}>click photo ↑</div>
                </div>
                <div style={{ width: 1, alignSelf: "stretch", background: B.divider }} />
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: B.midBrown, flexShrink: 0 }}>
                    Zoom
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={2.5}
                    step={0.05}
                    value={photoCrop.zoom}
                    onChange={(e) => setPhotoCrop((p) => ({ ...p, zoom: parseFloat(e.target.value) }))}
                    style={{ flex: 1, accentColor: B.saddleBrown }}
                  />
                  <div style={{ fontSize: 12, fontFamily: "monospace", color: B.darkBrown, minWidth: 38, textAlign: "right" }}>
                    {photoCrop.zoom.toFixed(2)}×
                  </div>
                </div>
                <div style={{ width: 1, alignSelf: "stretch", background: B.divider }} />
                <button
                  onClick={() => setPhotoCrop(DEFAULT_CROP)}
                  style={{
                    padding: "5px 12px",
                    fontSize: 12,
                    fontWeight: 600,
                    background: "#fff",
                    color: B.midBrown,
                    border: `1.5px solid ${B.divider}`,
                    borderRadius: 6,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    flexShrink: 0,
                  }}
                >
                  Reset
                </button>
              </div>
            )}

            <button
              onClick={handleExportSpot}
              disabled={exporting || !selectedSpot}
              style={{
                width: "100%",
                padding: "14px 0",
                background: exporting ? B.midBrown : B.darkBrown,
                color: B.cream,
                border: "none",
                borderRadius: 12,
                fontSize: 14,
                fontWeight: 600,
                cursor: exporting ? "not-allowed" : "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.5px",
                transition: "background 0.2s",
              }}
            >
              {exporting ? "Exporting..." : `Export "${selectedSpot?.name}" as 1080×1440 PNG`}
            </button>
          </>
        )}

        {/* ── CAROUSEL MODE ────────────────────────────────────────────────── */}
        {mode === "carousel" && (
          <>
            {/* Carousel selector */}
            <div style={{ marginBottom: 20 }}>
              <label
                htmlFor="carousel-select"
                style={{ display: "block", fontSize: 12, fontWeight: 600, color: B.midBrown, marginBottom: 8, textTransform: "uppercase", letterSpacing: "1px" }}
              >
                Select carousel
              </label>
              <select
                id="carousel-select"
                value={selectedCarouselId}
                onChange={(e) => setSelectedCarouselId(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  border: `1.5px solid ${B.divider}`,
                  borderRadius: 10,
                  background: "#fff",
                  fontSize: 15,
                  fontFamily: "inherit",
                  color: B.darkBrown,
                  outline: "none",
                  cursor: "pointer",
                  appearance: "auto",
                }}
              >
                <optgroup label="Roll Style Guides">
                  {CAROUSELS.filter((c) => c.category === "roll-style").map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </optgroup>
                <optgroup label="Neighborhood Guides">
                  {CAROUSELS.filter((c) => c.category === "neighborhood").map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            {/* Slide navigator */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 14,
                padding: "10px 16px",
                background: "#fff",
                borderRadius: 10,
                border: `1px solid ${B.divider}`,
              }}
            >
              <button
                onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
                disabled={slideIndex === 0}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  border: `1.5px solid ${B.divider}`,
                  background: "#fff",
                  color: B.darkBrown,
                  fontSize: 16,
                  cursor: slideIndex === 0 ? "not-allowed" : "pointer",
                  opacity: slideIndex === 0 ? 0.35 : 1,
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                ←
              </button>

              {/* Dots */}
              <div style={{ display: "flex", gap: 6, flex: 1, justifyContent: "center", flexWrap: "wrap" }}>
                {selectedCarousel.slides.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => setSlideIndex(i)}
                    title={s.type === "title" ? "Title" : s.type === "cta" ? "CTA" : s.headline}
                    style={{
                      width: i === slideIndex ? 24 : 10,
                      height: 10,
                      borderRadius: 5,
                      border: "none",
                      background: i === slideIndex
                        ? B.saddleBrown
                        : s.type === "title" || s.type === "cta"
                          ? B.midBrown
                          : B.divider,
                      cursor: "pointer",
                      padding: 0,
                      transition: "width 0.15s, background 0.15s",
                      flexShrink: 0,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => setSlideIndex((i) => Math.min(totalSlides - 1, i + 1))}
                disabled={slideIndex === totalSlides - 1}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 6,
                  border: `1.5px solid ${B.divider}`,
                  background: "#fff",
                  color: B.darkBrown,
                  fontSize: 16,
                  cursor: slideIndex === totalSlides - 1 ? "not-allowed" : "pointer",
                  opacity: slideIndex === totalSlides - 1 ? 0.35 : 1,
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                →
              </button>

              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: B.cream,
                  background: currentSlide?.type === "title" || currentSlide?.type === "cta" ? B.saddleBrown : B.midBrown,
                  padding: "3px 10px",
                  borderRadius: 20,
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  flexShrink: 0,
                }}
              >
                {currentSlide?.type === "title" ? "Title" : currentSlide?.type === "cta" ? "CTA" : `Slide ${slideIndex}`}
              </div>
            </div>

            {/* Preview */}
            <div
              ref={wrapperRef}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${B.divider}`,
                marginBottom: 12,
                background: B.cream,
              }}
            >
              <div ref={previewRef} style={{ width: 1080, height: 1350 }}>
                <CarouselSlideCard carousel={selectedCarousel} slideIndex={slideIndex} />
              </div>
            </div>

            {/* Caption */}
            <div
              style={{
                marginBottom: 12,
                padding: "16px 20px",
                background: "#fff",
                borderRadius: 10,
                border: `1px solid ${B.divider}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: B.midBrown }}>
                  Caption
                </div>
                <button
                  onClick={copyCaption}
                  style={{
                    padding: "4px 12px",
                    fontSize: 11,
                    fontWeight: 600,
                    background: captionCopied ? "#dcfce7" : B.warmTan,
                    color: captionCopied ? "#166534" : B.saddleBrown,
                    border: "none",
                    borderRadius: 6,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    transition: "background 0.2s, color 0.2s",
                  }}
                >
                  {captionCopied ? "Copied!" : "Copy"}
                </button>
              </div>
              <pre
                style={{
                  fontSize: 13,
                  color: B.darkBrown,
                  whiteSpace: "pre-wrap",
                  fontFamily: "inherit",
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                {selectedCarousel.caption}
              </pre>
            </div>

            {/* Export buttons */}
            <div style={{ display: "flex", gap: 10 }}>
              <button
                onClick={() => handleExportSlide(slideIndex)}
                disabled={exporting}
                style={{
                  flex: 1,
                  padding: "13px 0",
                  background: exporting ? B.midBrown : B.warmTan,
                  color: exporting ? B.cream : B.saddleBrown,
                  border: `1.5px solid ${B.divider}`,
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: exporting ? "not-allowed" : "pointer",
                  fontFamily: "inherit",
                  letterSpacing: "0.3px",
                }}
              >
                Export this slide
              </button>
              <button
                onClick={handleExportAll}
                disabled={exporting}
                style={{
                  flex: 2,
                  padding: "13px 0",
                  background: exporting ? B.midBrown : B.darkBrown,
                  color: B.cream,
                  border: "none",
                  borderRadius: 12,
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: exporting ? "not-allowed" : "pointer",
                  fontFamily: "inherit",
                  letterSpacing: "0.3px",
                }}
              >
                {exporting ? "Exporting..." : `Export all ${totalSlides} slides`}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Hidden full-size card for export */}
      <div style={{ position: "fixed", left: -2000, top: 0, pointerEvents: "none", zIndex: -1 }}>
        <div ref={exportRef} style={{ width: 1080, height: mode === "carousel" ? 1350 : 1440 }}>
          {mode === "spot" && selectedSpot && (
            <IGCard spot={selectedSpot} photoCrop={photoCrop} />
          )}
          {mode === "carousel" && (
            <CarouselSlideCard carousel={selectedCarousel} slideIndex={exportSlideIndex} />
          )}
        </div>
      </div>
    </div>
  );
}
