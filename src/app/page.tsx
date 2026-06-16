"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import moviesData from "@/data/movies.json";

interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

const movies: Movie[] = moviesData.movies;

function BackgroundFilmstrip() {
  const frames = [
    // Forrest Gump - running figure
    <svg key="run" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="30" r="8" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <path d="M50 38 L50 62" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M50 46 L32 54" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M50 46 L68 40" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M50 62 L34 80" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M50 62 L66 78" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M42 26 L50 22 L58 26" stroke="var(--accent-dim)" strokeWidth="1" />
      <line x1="20" y1="84" x2="80" y2="84" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.3" />
    </svg>,
    // Titanic - ship bow with arms outstretched
    <svg key="titanic" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 80 L45 45 L50 40 L55 45 L90 80" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="50" y1="40" x2="50" y2="55" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <circle cx="50" cy="30" r="7" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="43" y1="34" x2="28" y2="28" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="57" y1="34" x2="72" y2="28" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M30 82 Q50 78 70 82" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.3" />
      <circle cx="38" cy="86" r="1.5" fill="var(--accent-dim)" opacity="0.2" />
      <circle cx="55" cy="88" r="1" fill="var(--accent-dim)" opacity="0.2" />
      <circle cx="62" cy="84" r="1" fill="var(--accent-dim)" opacity="0.2" />
    </svg>,
    // Pianist - piano with seated figure
    <svg key="piano" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="15" y="55" width="70" height="30" rx="3" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="20" y1="55" x2="20" y2="40" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="20" y1="40" x2="45" y2="40" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="45" y1="40" x2="45" y2="55" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="22" y1="48" x2="43" y2="48" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.5" />
      <line x1="22" y1="52" x2="43" y2="52" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.5" />
      <rect x="22" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="28" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="34" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="40" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="54" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="60" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="66" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <rect x="72" y="75" width="4" height="8" rx="1" fill="var(--accent-dim)" opacity="0.3" />
      <circle cx="55" cy="28" r="7" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <path d="M55 35 L55 45" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M55 40 L45 38" stroke="var(--accent-dim)" strokeWidth="1" />
      <path d="M55 40 L62 36" stroke="var(--accent-dim)" strokeWidth="1" />
      <path d="M55 45 L48 55" stroke="var(--accent-dim)" strokeWidth="1" />
    </svg>,
    // Inception - spinning top
    <svg key="top" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 25 L45 40 L55 40 Z" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="50" y1="25" x2="50" y2="12" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <circle cx="50" cy="12" r="4" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <path d="M30 45 L70 45 Q72 50 65 55 Q50 65 35 55 Q28 50 30 45" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="50" y1="45" x2="50" y2="58" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.4" />
      <path d="M40 48 Q50 50 60 48" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.4" />
      <path d="M38 51 Q50 53 62 51" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.3" />
      <path d="M35 58 Q50 75 65 58" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.3" />
      <path d="M30 65 Q50 85 70 65" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.2" />
    </svg>,
    // Farewell My Concubine - traditional Chinese opera mask
    <svg key="mask" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="50" cy="48" rx="28" ry="32" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <ellipse cx="38" cy="40" rx="6" ry="8" stroke="var(--accent-dim)" strokeWidth="1" fill="none" />
      <ellipse cx="62" cy="40" rx="6" ry="8" stroke="var(--accent-dim)" strokeWidth="1" fill="none" />
      <circle cx="38" cy="40" r="2" fill="var(--accent-dim)" opacity="0.5" />
      <circle cx="62" cy="40" r="2" fill="var(--accent-dim)" opacity="0.5" />
      <path d="M40 56 Q50 62 60 56" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <path d="M35 28 Q30 20 38 18" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.5" />
      <path d="M65 28 Q70 20 62 18" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.5" />
      <path d="M50 62 L50 72" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M42 68 L50 72 L58 68" stroke="var(--accent-dim)" strokeWidth="1" />
      <path d="M28 30 Q22 25 25 20" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.4" />
      <path d="M72 30 Q78 25 75 20" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.4" />
    </svg>,
    // Shawshank Redemption - man with arms raised in rain
    <svg key="shawshank" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="28" r="8" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="50" y1="36" x2="50" y2="60" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="50" y1="44" x2="30" y2="40" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="50" y1="44" x2="70" y2="56" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="50" y1="60" x2="36" y2="76" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="50" y1="60" x2="64" y2="76" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="20" y1="84" x2="80" y2="84" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.3" />
      <path d="M15 20 L20 16 L25 20 L30 14 L35 20 L40 16" stroke="var(--accent-dim)" strokeWidth="0.5" opacity="0.2" />
      <path d="M60 22 L65 18 L70 22 L75 16 L80 22" stroke="var(--accent-dim)" strokeWidth="0.5" opacity="0.2" />
    </svg>,
    // La La Land / dancing couple
    <svg key="dance" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="38" cy="30" r="7" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="38" y1="37" x2="38" y2="55" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="38" y1="44" x2="24" y2="40" stroke="var(--accent-dim)" strokeWidth="1" />
      <line x1="38" y1="44" x2="52" y2="48" stroke="var(--accent-dim)" strokeWidth="1" />
      <line x1="38" y1="55" x2="28" y2="70" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="38" y1="55" x2="50" y2="70" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <circle cx="62" cy="28" r="7" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" />
      <line x1="62" y1="35" x2="62" y2="52" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="62" y1="42" x2="76" y2="38" stroke="var(--accent-dim)" strokeWidth="1" />
      <line x1="62" y1="42" x2="50" y2="46" stroke="var(--accent-dim)" strokeWidth="1" />
      <line x1="62" y1="52" x2="70" y2="68" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <line x1="62" y1="52" x2="52" y2="68" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <path d="M45 35 Q50 38 55 35" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.4" />
      <line x1="20" y1="78" x2="80" y2="78" stroke="var(--accent-dim)" strokeWidth="1" opacity="0.3" />
      <path d="M45 50 Q50 53 55 50" stroke="var(--accent-dim)" strokeWidth="0.8" opacity="0.3" />
    </svg>,
  ];

  return (
    <div
      style={{
        position: "fixed",
        left: 0,
        right: 0,
        bottom: "10%",
        height: 120,
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.07,
        overflow: "hidden",
      }}
    >
      {/* filmstrip track */}
      <div
        style={{
          display: "flex",
          gap: 0,
          height: "100%",
          width: "100%",
          position: "relative",
        }}
      >
        {/* sprocket holes top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 10,
            display: "flex",
            gap: 20,
            padding: "0 10px",
          }}
        >
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={`top-${i}`}
              style={{
                width: 8,
                height: 6,
                borderRadius: "50%",
                border: "1px solid var(--accent-dim)",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
        {/* sprocket holes bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 10,
            display: "flex",
            gap: 20,
            padding: "0 10px",
          }}
        >
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={`bot-${i}`}
              style={{
                width: 8,
                height: 6,
                borderRadius: "50%",
                border: "1px solid var(--accent-dim)",
                flexShrink: 0,
              }}
            />
          ))}
        </div>
        {/* filmstrip body */}
        <div
          style={{
            position: "absolute",
            top: 10,
            bottom: 10,
            left: 0,
            right: 0,
            background: "linear-gradient(90deg, transparent, rgba(212,160,64,0.03) 10%, rgba(212,160,64,0.05) 50%, rgba(212,160,64,0.03) 90%, transparent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-around",
            padding: "0 20px",
          }}
        >
          {frames.map((frame, i) => (
            <div
              key={i}
              style={{
                width: 80,
                height: 80,
                border: "1px solid var(--accent-dim)",
                borderRadius: 2,
                padding: 4,
                background: "rgba(0,0,0,0.3)",
                flexShrink: 0,
              }}
            >
              <div style={{ width: "100%", height: "100%" }}>
                {frame}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CameraIcon() {
  return (
    <svg viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      {/* tripod legs */}
      <line x1="60" y1="82" x2="28" y2="100" stroke="var(--accent-dim)" strokeWidth="1.5" opacity="0.6" />
      <line x1="60" y1="82" x2="92" y2="100" stroke="var(--accent-dim)" strokeWidth="1.5" opacity="0.6" />
      <line x1="60" y1="82" x2="60" y2="100" stroke="var(--accent-dim)" strokeWidth="1.5" opacity="0.6" />
      {/* camera body */}
      <rect x="24" y="30" width="72" height="44" rx="4" fill="var(--bg-card)" stroke="var(--accent)" strokeWidth="1.5" />
      {/* camera body top plate */}
      <rect x="24" y="24" width="72" height="12" rx="3" fill="var(--bg-secondary)" stroke="var(--accent)" strokeWidth="1.5" />
      {/* lens outer */}
      <circle cx="60" cy="52" r="16" fill="var(--bg-primary)" stroke="var(--accent)" strokeWidth="1.5" />
      {/* lens inner */}
      <circle cx="60" cy="52" r="10" fill="var(--accent-deep)" stroke="var(--accent-dim)" strokeWidth="1" />
      {/* lens reflection */}
      <ellipse cx="56" cy="48" rx="4" ry="3" fill="var(--accent)" opacity="0.2" />
      {/* viewfinder */}
      <rect x="70" y="18" width="14" height="10" rx="2" fill="var(--bg-primary)" stroke="var(--accent)" strokeWidth="1" />
      {/* film reel top */}
      <circle cx="36" cy="29" r="5" fill="none" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <circle cx="36" cy="29" r="2" fill="var(--accent-dim)" opacity="0.5" />
      {/* crank handle */}
      <line x1="88" y1="26" x2="96" y2="18" stroke="var(--accent-dim)" strokeWidth="1.5" />
      <circle cx="96" cy="18" r="2.5" fill="var(--accent-dim)" />
      {/* bellows lines */}
      <line x1="40" y1="36" x2="40" y2="68" stroke="var(--border)" strokeWidth="0.5" />
      <line x1="44" y1="34" x2="44" y2="70" stroke="var(--border)" strokeWidth="0.5" />
      <line x1="48" y1="33" x2="48" y2="71" stroke="var(--border)" strokeWidth="0.5" />
      <line x1="52" y1="32" x2="52" y2="72" stroke="var(--border)" strokeWidth="0.5" />
      {/* flash/button */}
      <circle cx="30" cy="26" r="2" fill="var(--accent)" opacity="0.6" />
      {/* decorative film strip coming out of camera */}
      <path d="M 24 55 Q 10 52 8 58 Q 6 64 18 62" stroke="var(--accent-dim)" strokeWidth="1.5" fill="none" strokeDasharray="3 2" opacity="0.5" />
    </svg>
  );
}

function RatingBadge({ rating }: { rating: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 10px 3px 8px",
        borderRadius: 4,
        fontSize: 13,
        fontWeight: 700,
        background: "rgba(212,160,64,0.12)",
        color: "var(--accent-bright)",
        letterSpacing: "0.04em",
        fontFamily: "'Cormorant Garamond', serif",
      }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent-bright)">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      {rating}
    </span>
  );
}

export default function HomePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return movies;
    const q = query.trim().toLowerCase();
    return movies.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.director.name.toLowerCase().includes(q) ||
        m.genre.some((g) => g.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <>
      <div className="film-grain" />
      <BackgroundFilmstrip />

      <header
        style={{
          padding: "48px 24px 36px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: 720,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* decorative top line */}
          <div
            style={{
              width: 60,
              height: 1,
              background: "linear-gradient(90deg, transparent, var(--accent), transparent)",
              margin: "0 auto 20px",
            }}
          />
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: "clamp(2.2rem, 6vw, 3.6rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: 8,
            }}
          >
            经典<em>电影</em>
          </h1>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: 14,
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic",
              letterSpacing: "0.08em",
              marginBottom: 36,
            }}
          >
            跨越时空的银幕杰作
          </p>

          {/* search area with camera */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              maxWidth: 600,
              margin: "0 auto",
            }}
          >
            <div
              style={{
                flex: 1,
                position: "relative",
              }}
            >
              <svg
                style={{
                  position: "absolute",
                  left: 16,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                  pointerEvents: "none",
                  zIndex: 1,
                }}
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="搜索片名、导演或类型…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                  width: "100%",
                  padding: "14px 16px 14px 46px",
                  borderRadius: 4,
                  border: "1px solid var(--border)",
                  background: "var(--bg-secondary)",
                  color: "var(--text-primary)",
                  fontSize: 14,
                  outline: "none",
                  transition: "border-color 0.3s, box-shadow 0.3s",
                  fontFamily: "'Cormorant Garamond', serif",
                  letterSpacing: "0.04em",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.boxShadow = "0 0 0 1px var(--accent-glow-strong)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            {/* vintage camera */}
            <div
              style={{
                width: 72,
                height: 60,
                flexShrink: 0,
                opacity: 0.7,
                transition: "opacity 0.3s, transform 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.opacity = "0.7";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              <CameraIcon />
            </div>
          </div>
        </div>
      </header>

      <main
        style={{
          padding: "0 24px 80px",
          position: "relative",
          zIndex: 1,
        }}
        className="container"
      >
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "80px 0",
              color: "var(--text-muted)",
            }}
          >
            <div
              style={{
                fontSize: 48,
                marginBottom: 16,
                opacity: 0.4,
              }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="2" />
                <circle cx="12" cy="12" r="4" />
                <path d="M8 2v2M16 2v2M2 8h2M2 16h2M20 8h2M20 16h2M8 20v2M16 20v2" />
              </svg>
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 18,
                fontStyle: "italic",
              }}
            >
              未找到匹配的电影
            </p>
          </div>
        ) : (
          <>
            {/* result count */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 12,
                marginBottom: 32,
              }}
            >
              <div style={{ height: 1, width: 40, background: "var(--border)" }} />
              <span
                style={{
                  fontSize: 12,
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                {filtered.length} 部影片
              </span>
              <div style={{ height: 1, width: 40, background: "var(--border)" }} />
            </div>

            {/* filmstrip grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
                gap: 28,
              }}
            >
              {filtered.map((movie, index) => (
                <Link
                  key={index}
                  href={`/movies/${encodeURIComponent(movie.title)}`}
                  style={{ textDecoration: "none" }}
                >
                  <article className="filmstrip-card">
                    <div className="filmstrip-card-inner">
                      {/* top bar with film counter style */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 12,
                          marginBottom: 14,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          {/* film reel dot */}
                          <div
                            style={{
                              width: 6,
                              height: 6,
                              borderRadius: "50%",
                              background: "var(--accent-deep)",
                              flexShrink: 0,
                            }}
                          />
                          <span
                            style={{
                              fontSize: 11,
                              color: "var(--text-muted)",
                              fontFamily: "'Cormorant Garamond', serif",
                              letterSpacing: "0.1em",
                              textTransform: "uppercase",
                            }}
                          >
                            {movie.year}
                          </span>
                        </div>
                        <RatingBadge rating={movie.rating} />
                      </div>

                      <h2
                        style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontSize: 20,
                          fontWeight: 700,
                          color: "var(--text-primary)",
                          lineHeight: 1.25,
                          marginBottom: 10,
                        }}
                      >
                        {movie.title}
                      </h2>

                      <p
                        style={{
                          fontSize: 13,
                          color: "var(--text-secondary)",
                          fontFamily: "'Cormorant Garamond', serif",
                          fontStyle: "italic",
                          marginBottom: 12,
                        }}
                      >
                        {movie.director.name} · {movie.duration} 分钟
                      </p>

                      {/* genre tags */}
                      <div
                        style={{
                          display: "flex",
                          gap: 6,
                          flexWrap: "wrap",
                        }}
                      >
                        {movie.genre.map((g) => (
                          <span
                            key={g}
                            style={{
                              padding: "2px 10px",
                              borderRadius: 2,
                              fontSize: 11,
                              fontWeight: 600,
                              background: "rgba(212,160,64,0.08)",
                              color: "var(--accent-dim)",
                              letterSpacing: "0.06em",
                              textTransform: "uppercase",
                              border: "1px solid rgba(212,160,64,0.1)",
                            }}
                          >
                            {g}
                          </span>
                        ))}
                      </div>

                      {/* summary teaser */}
                      <div
                        style={{
                          marginTop: 14,
                          paddingTop: 14,
                          borderTop: "1px solid var(--border-light)",
                        }}
                      >
                        <p
                          style={{
                            fontSize: 13,
                            color: "var(--text-muted)",
                            lineHeight: 1.6,
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            fontFamily: "'Cormorant Garamond', serif",
                          }}
                        >
                          {movie.summary}
                        </p>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </>
        )}
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "24px",
          color: "var(--text-muted)",
          fontSize: 12,
          borderTop: "1px solid var(--border-light)",
          position: "relative",
          zIndex: 1,
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.08em",
        }}
      >
        <div
          style={{
            width: 40,
            height: 1,
            background: "var(--border)",
            margin: "0 auto 12px",
          }}
        />
        <div>CLASSIC CINEMA · 经典电影</div>
        <div
          style={{
            marginTop: 8,
            fontSize: 11,
            color: "var(--accent-deep)",
            letterSpacing: "0.12em",
          }}
        >
          © 2026 LU studio
        </div>
      </footer>
    </>
  );
}
