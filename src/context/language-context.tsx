"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Language = "en" | "de";

type Dictionary = {
  home: string;
  about: string;
  projects: string;
  contact: string;
  tagline: string;
  heroText1: string;
  heroText2: string;
  selectedProjects: string;
  exploreWork: string;
};

const translations: Record<Language, Dictionary> = {
  en: {
    home: "HOME",
    about: "ABOUT US",
    projects: "PROJECTS",
    contact: "CONTACT",
    tagline: "STORIES THAT MOVE CULTURE",
    heroText1: "SIGNED MEDIA was founded in 2008. With its artistic high-end productions of music and culture, as well as socio-political documentary series, shows, televised concerts, ballets, and dance battles, it has established itself in the German-speaking realm and France as one of the preferred partners for public-sector clients.",
    heroText2: "Since its formation, SIGNED has established itself in Germany and France as a leader in the field of factual tv programmes and documentary films about music and dance.",
    selectedProjects: "SELECTED PROJECTS",
    exploreWork: "EXPLORE OUR WORK",
  },
  de: {
    home: "STARTSEITE",
    about: "ÜBER UNS",
    projects: "PROJEKTE",
    contact: "KONTAKT",
    tagline: "GESCHICHTEN, DIE KULTUR BEWEGEN",
    heroText1: "SIGNED MEDIA wurde 2008 gegründet. Mit künstlerischen High-End-Produktionen aus Musik und Kultur sowie gesellschaftspolitischen Doku-Serien, Shows, Konzertübertragungen, Balletten und Dance Battles hat sich das Unternehmen im deutschsprachigen Raum und in Frankreich als einer der bevorzugten Partner für öffentliche Auftraggeber etabliert.",
    heroText2: "Seit seiner Gründung hat sich SIGNED in Deutschland und Frankreich als führend im Bereich faktischer TV-Formate und Dokumentarfilme über Musik und Tanz etabliert.",
    selectedProjects: "AUSGEWÄHLTE PROJEKTE",
    exploreWork: "UNSERE ARBEIT ENTDECKEN",
  },
};

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Dictionary;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // Load saved language from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("signed-media-lang") as Language;
    if (saved === "en" || saved === "de") {
      setLanguage(saved);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("signed-media-lang", lang);
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage: handleSetLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}