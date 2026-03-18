"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { detectInputType } from "@/lib/detectInputType";
import { saveRecentAccount } from "@/lib/localStorage";

export function SearchBox({ compact = false }: { compact?: boolean }) {
  const [value, setValue] = useState("");
  const [detected, setDetected] = useState<string | null>(null);
  const [focused, setFocused] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  // Restore last search from URL or localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q) {
      setValue(q);
      setDetected(detectInputType(q).label);
    }
  }, []);

  // Clipboard watcher — auto-paste IG links on focus
  const handleFocus = async () => {
    setFocused(true);
    try {
      const text = await navigator.clipboard.readText();
      if (text.includes("instagram.com") && !value) {
        setValue(text);
        setDetected(detectInputType(text).label);
      }
    } catch {}
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setValue(v);
    setDetected(v ? detectInputType(v).label : null);
  };

  const handleSearch = () => {
    if (!value.trim()) return;
    const { type, username, shortcode } = detectInputType(value.trim());

    // Update URL so search persists on refresh
    const params = new URLSearchParams({ q: value.trim() });
    window.history.replaceState({}, "", `?${params}`);

    if (username) saveRecentAccount(username);

    switch (type) {
      case "profile":
        router.push(`/profile/${username}`);
        break;
      case "post":
      case "reel":
      case "igtv":
        router.push(`/post/${shortcode}`);
        break;
      case "story":
        router.push(`/story/${username}`);
        break;
      default:
        router.push(`/profile/${value.trim().replace("@", "")}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div
        style={{
          display: "flex",
          gap: "8px",
          background: "var(--surface)",
          border: `1.5px solid ${focused ? "var(--accent)" : "var(--border)"}`,
          borderRadius: "var(--radius)",
          padding: "6px 6px 6px 16px",
          boxShadow: focused
            ? "0 0 0 3px rgba(232, 68, 26, 0.1)"
            : "var(--shadow)",
          transition: "all 0.2s",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "18px", flexShrink: 0 }}>🔍</span>
        <input
          ref={inputRef}
          className="input-base"
          style={{
            border: "none",
            background: "transparent",
            boxShadow: "none",
            fontSize: "15px",
            flex: 1,
            padding: "10px 0",
          }}
          placeholder="Paste link or @username..."
          value={value}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={() => setFocused(false)}
          onKeyDown={handleKeyDown}
        />
        {value && (
          <button
            onClick={() => {
              setValue("");
              setDetected(null);
              // remove from URL so it doesn't come back on refresh
              window.history.replaceState({}, "", window.location.pathname);
            }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "var(--text-muted)",
              fontSize: "18px",
              padding: "4px 6px",
              borderRadius: "6px",
              flexShrink: 0,
            }}
          >
            ×
          </button>
        )}
        <button
          className="btn-accent"
          onClick={handleSearch}
          style={{ padding: "10px 20px", fontSize: "14px", flexShrink: 0 }}
        >
          Grab
        </button>
      </div>

      {/* Detected type badge */}
      {detected && (
        <div
          className="fade-in"
          style={{
            fontSize: "12px",
            color: "var(--accent)",
            fontWeight: 500,
            paddingLeft: "4px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--accent)",
              display: "inline-block",
            }}
          />
          Detected: {detected}
        </div>
      )}
    </div>
  );
}
