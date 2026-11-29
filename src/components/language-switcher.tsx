"use client";

import { useLanguage } from "../context/language-context";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center", marginLeft: "20px" }}>
      <button
        onClick={() => setLanguage("en")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          opacity: language === "en" ? 1 : 0.4,
          fontSize: "20px",
          transition: "opacity 0.2s",
        }}
        title="English"
        aria-label="Switch to English"
      >
        🇬🇧
      </button>
      <button
        onClick={() => setLanguage("de")}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          opacity: language === "de" ? 1 : 0.4,
          fontSize: "20px",
          transition: "opacity 0.2s",
        }}
        title="Deutsch"
        aria-label="Auf Deutsch wechseln"
      >
        🇩🇪
      </button>
    </div>
  );
}