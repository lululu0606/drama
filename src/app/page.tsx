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

function RatingBadge({ rating }: { rating: number }) {
  const color = rating >= 9.5 ? "#d4a040" : rating >= 9.0 ? "#a3a3a3" : "#78716c";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 13,
        fontWeight: 600,
        background: `${color}18`,
        color,
        letterSpacing: "0.02em",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      {rating}
    </span>
  );
}

function YearBadge({ year }: { year: number }) {
  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: 6,
        fontSize: 13,
        fontWeight: 500,
        background: "rgba(245,240,232,0.06)",
        color: "var(--text-secondary)",
        whiteSpace: "nowrap",
      }}
    >
      {year}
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
      <header
        style={{
          padding: "60px 24px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 50% 0%, rgba(212,160,64,0.08) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 600, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-block",
              padding: "2px 14px",
              borderRadius: 20,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--accent)",
              border: "1px solid var(--border)",
              marginBottom: 16,
            }}
          >
            classic cinema
          </div>
          <h1
            style={{
              fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: 12,
            }}
          >
            经典电影
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: 15,
              marginBottom: 32,
            }}
          >
            跨越时空的银幕杰作，每一部都值得被铭记
          </p>
          <div
            style={{
              position: "relative",
              maxWidth: 480,
              margin: "0 auto",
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
              }}
              width="18"
              height="18"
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
                borderRadius: 12,
                border: "1px solid var(--border)",
                background: "var(--bg-secondary)",
                color: "var(--text-primary)",
                fontSize: 15,
                outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "var(--accent)";
                e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>
        </div>
      </header>

      <main style={{ padding: "0 24px 80px" }} className="container">
        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 0",
              color: "var(--text-muted)",
            }}
          >
            <p style={{ fontSize: 32, marginBottom: 8 }}>🎬</p>
            <p>未找到匹配的电影</p>
          </div>
        ) : (
          <>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <p
                style={{
                  fontSize: 14,
                  color: "var(--text-muted)",
                }}
              >
                共 {filtered.length} 部
              </p>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: 16,
              }}
            >
              {filtered.map((movie, index) => (
                <Link
                  key={index}
                  href={`/movies/${encodeURIComponent(movie.title)}`}
                  style={{ textDecoration: "none" }}
                >
                  <article
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-light)",
                      borderRadius: "var(--radius-lg)",
                      padding: 24,
                      cursor: "pointer",
                      transition: "transform 0.25s ease, border-color 0.25s, box-shadow 0.25s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.borderColor = "var(--border-light)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        justifyContent: "space-between",
                        gap: 16,
                        marginBottom: 12,
                      }}
                    >
                      <h2
                        style={{
                          fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                          fontSize: 18,
                          fontWeight: 600,
                          color: "var(--text-primary)",
                          lineHeight: 1.3,
                        }}
                      >
                        {movie.title}
                      </h2>
                      <RatingBadge rating={movie.rating} />
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        flexWrap: "wrap",
                        marginBottom: 10,
                      }}
                    >
                      <YearBadge year={movie.year} />
                      {movie.genre.map((g) => (
                        <span
                          key={g}
                          style={{
                            padding: "4px 10px",
                            borderRadius: 6,
                            fontSize: 12,
                            fontWeight: 500,
                            background: "rgba(212,160,64,0.08)",
                            color: "var(--accent-dim)",
                          }}
                        >
                          {g}
                        </span>
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: 14,
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {movie.director.name} · {movie.duration} 分钟
                    </p>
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
          fontSize: 13,
          borderTop: "1px solid var(--border-light)",
        }}
      >
        Classic Cinema · 经典电影
      </footer>
    </>
  );
}
