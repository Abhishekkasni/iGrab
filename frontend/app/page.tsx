"use client";
import { SearchBox } from "@/components/SearchBox";
import { RecentAccounts } from "@/components/RecentAccounts";
import { DownloadHistory } from "@/components/DownloadHistory";

export default function HomePage() {
  return (
    <div
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        padding: "80px 24px 120px",
      }}
    >
      {/* Hero */}
      <div
        className="slide-up"
        style={{ textAlign: "center", marginBottom: "48px" }}
      >
        <div
          style={{
            display: "inline-block",
            background: "var(--accent-soft)",
            color: "var(--accent)",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "1px",
            textTransform: "uppercase",
            padding: "6px 14px",
            borderRadius: "99px",
            marginBottom: "20px",
            fontFamily: "Syne, sans-serif",
          }}
        >
          No login required
        </div>

        <h1
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(36px, 6vw, 56px)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-1.5px",
            color: "var(--text-primary)",
            marginBottom: "16px",
          }}
        >
          Grab anything
          <br />
          from <span style={{ color: "var(--accent)" }}>Instagram</span>
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            fontWeight: 300,
          }}
        >
          Posts, reels, stories, profiles — paste a link or a username.
          <br />
          Everything stays on your device, nothing stored on our servers.
        </p>
      </div>

      {/* Search */}
      <div
        className="slide-up"
        style={{ animationDelay: "80ms", marginBottom: "56px" }}
      >
        <SearchBox />
      </div>

      {/* Feature pills */}
      <div
        className="fade-in"
        style={{
          animationDelay: "200ms",
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          justifyContent: "center",
          marginBottom: "64px",
        }}
      >
        {[
          "📥 Download Posts",
          "🎬 Reels",
          "📖 Stories",
          "👤 Profile Viewer",
          "💬 Read Comments",
          "📝 Transcripts",
          "#️⃣ Hashtag Extractor",
          "🌐 Translate Captions",
        ].map((f) => (
          <span
            key={f}
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "var(--text-secondary)",
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "99px",
              padding: "6px 14px",
            }}
          >
            {f}
          </span>
        ))}
      </div>

      <div style={{ marginBottom: "32px" }}>
        <RecentAccounts />
        <DownloadHistory />
      </div>

      {/* How it works */}
      <div
        className="card stagger"
        style={{
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <h2
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "16px",
            fontWeight: 700,
            marginBottom: "4px",
          }}
        >
          How it works
        </h2>
        {[
          [
            "01",
            "Paste a link or username",
            "Works with posts, reels, stories, profiles, or just @username",
          ],
          [
            "02",
            "Pick what you need",
            "Download, read comments, get transcript, extract hashtags",
          ],
          [
            "03",
            "Done — stays local",
            "Your history lives in your browser only. We see nothing.",
          ],
        ].map(([num, title, desc]) => (
          <div
            key={num}
            style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}
          >
            <span
              style={{
                fontFamily: "Syne, sans-serif",
                fontWeight: 800,
                fontSize: "13px",
                color: "var(--accent)",
                minWidth: "28px",
                paddingTop: "2px",
              }}
            >
              {num}
            </span>
            <div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "14px",
                  marginBottom: "2px",
                }}
              >
                {title}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                {desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
