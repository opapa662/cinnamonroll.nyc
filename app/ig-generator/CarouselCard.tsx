"use client";

import { CarouselDef, Slide } from "./carousel-data";

const LOGO_URL = "/icon.png";

const B = {
  cream: "#fff8f0",
  darkBrown: "#3d1c02",
  saddleBrown: "#8b4513",
  midBrown: "#9c6b3c",
  lightBrown: "#b08060",
  accent: "#d4904a",
  divider: "#e8d5c0",
};

function TitleCard({ slide }: { slide: Slide }) {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        background: B.darkBrown,
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background watermark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_URL}
        alt=""
        crossOrigin="anonymous"
        style={{
          position: "absolute",
          width: 520,
          height: 520,
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          borderRadius: 90,
          opacity: 0.07,
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div
        style={{
          padding: "24px 52px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          flexShrink: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO_URL}
          alt=""
          crossOrigin="anonymous"
          style={{ width: 46, height: 46, borderRadius: 10, objectFit: "cover" }}
        />
        <div style={{ fontWeight: 600, fontSize: 22, color: B.cream, letterSpacing: "0.8px" }}>
          cinnamonrolls.nyc
        </div>
      </div>

      {/* Center */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 90px",
          textAlign: "center",
        }}
      >
        {slide.categoryLabel && (
          <div
            style={{
              fontSize: 18,
              textTransform: "uppercase",
              letterSpacing: "4px",
              color: B.accent,
              fontWeight: 600,
              marginBottom: 60,
            }}
          >
            {slide.categoryLabel}
          </div>
        )}
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            color: B.cream,
            lineHeight: 1.05,
            marginBottom: 48,
          }}
        >
          {slide.headline}
        </div>
        {slide.subheadline && (
          <div
            style={{
              fontSize: 40,
              fontStyle: "italic",
              color: B.accent,
              lineHeight: 1.3,
            }}
          >
            {slide.subheadline}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "28px 52px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          flexShrink: 0,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: B.cream,
            fontStyle: "italic",
            opacity: 0.35,
            letterSpacing: "0.3px",
          }}
        >
          the ultimate map of the city&apos;s best swirls
        </div>
      </div>
    </div>
  );
}

function ContentCard({
  slide,
  slideNum,
  totalSlides,
}: {
  slide: Slide;
  slideNum: number;
  totalSlides: number;
}) {
  // totalSlides includes title + CTA; content slides are 1-based between them
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        background: B.cream,
        fontFamily: "Inter, system-ui, sans-serif",
        color: B.darkBrown,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          padding: "28px 68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          borderBottom: `1.5px solid ${B.divider}`,
        }}
      >
        <div style={{ fontSize: 17, color: B.midBrown, fontWeight: 500 }}>
          cinnamonrolls.nyc
        </div>
        <div style={{ fontSize: 17, color: B.lightBrown }}>
          {slideNum} / {totalSlides - 2}
        </div>
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 90px",
        }}
      >
        <div
          style={{
            fontSize: 74,
            fontWeight: 800,
            color: B.darkBrown,
            lineHeight: 1.02,
            marginBottom: 44,
          }}
        >
          {slide.headline}
        </div>
        <div
          style={{
            width: 88,
            height: 4,
            background: B.accent,
            borderRadius: 2,
            marginBottom: 52,
          }}
        />
        <div
          style={{
            fontSize: 42,
            color: B.midBrown,
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          {slide.body}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "28px 68px",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          flexShrink: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO_URL}
          alt=""
          crossOrigin="anonymous"
          style={{ width: 40, height: 40, borderRadius: 8, opacity: 0.45 }}
        />
      </div>
    </div>
  );
}

function CTACard() {
  return (
    <div
      style={{
        width: 1080,
        height: 1350,
        background: B.darkBrown,
        fontFamily: "Inter, system-ui, sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 100px",
        textAlign: "center",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_URL}
        alt=""
        crossOrigin="anonymous"
        style={{ width: 84, height: 84, borderRadius: 18, marginBottom: 60 }}
      />
      <div
        style={{
          fontSize: 52,
          fontWeight: 800,
          color: B.cream,
          lineHeight: 1.15,
          marginBottom: 52,
        }}
      >
        Find every cinnamon roll worth eating in NYC
      </div>
      <div
        style={{
          width: 120,
          height: 3,
          background: B.accent,
          borderRadius: 2,
          marginBottom: 52,
        }}
      />
      <div
        style={{
          fontSize: 62,
          fontWeight: 800,
          color: B.accent,
          marginBottom: 40,
          letterSpacing: "-0.5px",
        }}
      >
        cinnamonrolls.nyc
      </div>
      <div
        style={{
          fontSize: 30,
          fontStyle: "italic",
          color: B.cream,
          opacity: 0.5,
        }}
      >
        Follow for weekly updates · Link in bio
      </div>
    </div>
  );
}

export function CarouselSlideCard({
  carousel,
  slideIndex,
}: {
  carousel: CarouselDef;
  slideIndex: number;
}) {
  const slide = carousel.slides[slideIndex];
  if (!slide) return null;
  if (slide.type === "title") return <TitleCard slide={slide} />;
  if (slide.type === "cta") return <CTACard />;
  return (
    <ContentCard
      slide={slide}
      slideNum={slideIndex}
      totalSlides={carousel.slides.length}
    />
  );
}
