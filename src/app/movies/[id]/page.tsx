import Link from "next/link";
import moviesData from "@/data/movies.json";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

const movies = moviesData.movies;

export async function generateStaticParams() {
  return movies.map((m) => ({ id: encodeURIComponent(m.title) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const title = decodeURIComponent(id);
  const movie = movies.find((m) => m.title === title);
  return {
    title: movie ? `${movie.title} — 经典电影` : "未找到",
  };
}

function RatingDisplay({ rating }: { rating: number }) {
  const color = rating >= 9.5 ? "#d4a040" : rating >= 9.0 ? "#a3a3a3" : "#78716c";
  const stars = Math.round(rating / 2);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 18px",
        borderRadius: 10,
        background: `${color}12`,
        border: `1px solid ${color}20`,
      }}
    >
      <span style={{ fontSize: 28, fontWeight: 700, color, letterSpacing: "-0.02em" }}>
        {rating}
      </span>
      <div style={{ display: "flex", gap: 2 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={i < stars ? color : "rgba(255,255,255,0.08)"}
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
    </div>
  );
}

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  const title = decodeURIComponent(id);
  const movie = movies.find((m) => m.title === title);

  if (!movie) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "60vh",
          gap: 16,
        }}
      >
        <p style={{ fontSize: 48 }}>🎬</p>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
            fontSize: 24,
            color: "var(--text-primary)",
          }}
        >
          电影未找到
        </h1>
        <Link
          href="/"
          style={{
            color: "var(--accent)",
            fontSize: 15,
            textDecoration: "none",
            borderBottom: "1px solid var(--border)",
            paddingBottom: 2,
          }}
        >
          返回首页
        </Link>
      </div>
    );
  }

  const related = movies
    .filter(
      (m) =>
        m.title !== movie.title &&
        m.genre.some((g) => movie.genre.includes(g))
    )
    .slice(0, 4);

  return (
    <>
      <nav
        style={{
          padding: "20px 24px",
          borderBottom: "1px solid var(--border-light)",
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            color: "var(--text-secondary)",
            fontSize: 14,
            transition: "color 0.2s",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5m7-7-7 7 7 7" />
          </svg>
          返回列表
        </Link>
      </nav>

      <main style={{ padding: "40px 24px 80px" }} className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            maxWidth: 1000,
            margin: "0 auto",
          }}
        >
          <div>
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
              {movie.region.join(" / ")}
            </div>
            <h1
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: "var(--text-primary)",
                marginBottom: 8,
                lineHeight: 1.2,
              }}
            >
              {movie.title}
            </h1>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: 16,
                marginBottom: 24,
              }}
            >
              {movie.director.name} · {movie.year} · {movie.duration} 分钟
            </p>

            <RatingDisplay rating={movie.rating} />

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 24,
              }}
            >
              {movie.genre.map((g) => (
                <span
                  key={g}
                  style={{
                    padding: "6px 16px",
                    borderRadius: 8,
                    fontSize: 13,
                    fontWeight: 500,
                    background: "rgba(212,160,64,0.08)",
                    color: "var(--accent-dim)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              padding: 32,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontSize: 16,
                fontWeight: 600,
                color: "var(--text-primary)",
              }}
            >
              剧情简介
            </h2>
            <p
              style={{
                fontSize: 15,
                color: "var(--text-secondary)",
                lineHeight: 1.8,
              }}
            >
              {movie.summary}
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginTop: 8,
              }}
            >
              <InfoItem label="导演" value={movie.director.name} />
              <InfoItem label="导演地区" value={movie.director.region} />
              <InfoItem label="年份" value={String(movie.year)} />
              <InfoItem label="片长" value={`${movie.duration} 分钟`} />
              <InfoItem label="地区" value={movie.region.join(" / ")} />
              <InfoItem label="评分" value={String(movie.rating)} />
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section
            style={{
              maxWidth: 1000,
              margin: "60px auto 0",
              paddingTop: 40,
              borderTop: "1px solid var(--border-light)",
            }}
          >
            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                fontSize: 20,
                fontWeight: 600,
                color: "var(--text-primary)",
                marginBottom: 20,
              }}
            >
              相似推荐
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                gap: 12,
              }}
            >
              {related.map((m) => (
                <Link
                  key={m.title}
                  href={`/movies/${encodeURIComponent(m.title)}`}
                  style={{ textDecoration: "none" }}
                >
                  <article
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border-light)",
                      borderRadius: "var(--radius)",
                      padding: 20,
                      transition: "border-color 0.2s, transform 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--border)";
                      e.currentTarget.style.transform = "translateY(-1px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--border-light)";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "'Playfair Display', Georgia, 'Times New Roman', serif",
                        fontSize: 15,
                        fontWeight: 600,
                        marginBottom: 4,
                      }}
                    >
                      {m.title}
                    </h3>
                    <p style={{ fontSize: 13, color: "var(--text-muted)" }}>
                      {m.year} · {m.rating}
                    </p>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>
        {label}
      </p>
      <p style={{ fontSize: 14, color: "var(--text-secondary)", fontWeight: 500 }}>
        {value}
      </p>
    </div>
  );
}
