export type LocalizedText = {
  en: string;
  de: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: LocalizedText;
  /** Optional small department / responsibility label. */
  department?: LocalizedText;
  /** Short biography, ideally 2–4 lines. */
  bio: LocalizedText;
  /** Portrait path inside /public, e.g. "/team/jane-doe.jpg". Leave empty to show the placeholder. */
  image?: string;
  /** Optional CSS object-position to fine-tune the crop, e.g. "50% 30%". */
  imagePosition?: string;
};

/*
 * Team content sourced from https://www.signed-media.com/team and the linked
 * profile pages; bios are condensed to fit the slider cards.
 * Portraits are temporary copies from the same site — swap the files in
 * /public/team/ for final images (same names, or update `image` below).
 *
 * Not on the old site, so worth confirming:
 * - Gerd Bischoff and Laurin Lell have no official job title there; their
 *   roles below are taken from their bios.
 * - Lina Schienke and Thorsten "Toto" Ernst have no portrait yet (placeholder shown).
 * - Yasmine Kempynck and Mikhele Apitzsch are listed on the old site without a
 *   profile page, so they are not included yet.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "sacha",
    name: "Jean-Alexander “Sacha” Ntivyihabwa",
    role: { en: "Executive Producer", de: "Executive Producer" },
    department: { en: "Management", de: "Geschäftsführung" },
    bio: {
      en: "Studied African Studies, History and Ethnology in Hamburg and Dar es Salaam. Executive producer since 2000 and managing partner of SIGNED MEDIA since 2008.",
      de: "Studium der Afrikanistik, Geschichte und Ethnologie in Hamburg und Dar es Salaam. Seit 2000 Executive Producer, seit 2008 geschäftsführender Gesellschafter von SIGNED MEDIA.",
    },
    image: "/team/sacha.jpg",
    imagePosition: "50% 25%",
  },
  {
    id: "wiebke",
    name: "Wiebke Zippel",
    role: { en: "Project & Production Manager", de: "Projekt- & Produktionsleitung" },
    department: { en: "Production", de: "Produktion" },
    bio: {
      en: "From advertising to television: productions in Hamburg and Cologne and documentaries for ZDF and ARTE. Part of the SIGNED MEDIA team since 2009.",
      de: "Von der Werbung zum Fernsehen: Produktionen in Hamburg und Köln sowie Dokumentationen für ZDF und ARTE. Seit 2009 im Team von SIGNED MEDIA.",
    },
    image: "/team/wiebke.jpg",
    imagePosition: "50% 25%",
  },
  {
    id: "aaron",
    name: "Aaron Thiesen",
    role: { en: "Television Journalist", de: "Fernsehjournalist" },
    department: { en: "Editorial", de: "Redaktion" },
    bio: {
      en: "Studied History, Law and Cultural Analysis in Hamburg. Trained as a TV journalist at SIGNED MEDIA, he looks after TRACKS and the company's online presence.",
      de: "Studium der Geschichte, Rechtswissenschaft und Kulturanalyse in Hamburg. Volontariat bei SIGNED MEDIA; betreut heute TRACKS und den Online-Auftritt.",
    },
    image: "/team/aaron.jpg",
    imagePosition: "60% 40%",
  },
  {
    id: "tarek",
    name: "Tarek Nemeh",
    role: { en: "Audio-Visual Media Designer – Editor", de: "Mediengestalter Bild & Ton – Editor" },
    department: { en: "Technical", de: "Technik" },
    bio: {
      en: "Born in Aleppo, he studied physics before coming to Germany in 2015. Today he works in the technical department — from camera to Media Composer.",
      de: "Geboren in Aleppo, studierte er Physik, bevor er 2015 nach Deutschland kam. Heute arbeitet er in der Technik – von der Kamera bis zum Media Composer.",
    },
    image: "/team/tarek.jpg",
    imagePosition: "50% 20%",
  },
  {
    id: "gerd",
    name: "Gerd Bischoff",
    role: { en: "Music Formats", de: "Musikformate" },
    department: { en: "Formats", de: "Formate" },
    bio: {
      en: "Former DJ and radio host, then journalist, music programmer and VJ for VH-1, MTV and Tele5, where he developed MTV FETT and MTV URBAN.",
      de: "Erst DJ und Radiomacher, dann Journalist, Musikredakteur und VJ für VH-1, MTV und Tele5 – dort entwickelte er MTV FETT und MTV URBAN.",
    },
    image: "/team/gerd.jpg",
    imagePosition: "20% 30%",
  },
  {
    id: "jamo",
    name: "Jamo Franz",
    role: { en: "Filmmaker", de: "Filmemacher" },
    department: { en: "Editorial", de: "Redaktion" },
    bio: {
      en: "Studied art, music and media in Marburg and worked on fiction projects in Nairobi and Munich. Now an editor for the ARTE format TRACKS.",
      de: "Studium Kunst, Musik und Medien in Marburg, Fiction-Projekte in Nairobi und München. Heute Redakteur für das ARTE-Format TRACKS.",
    },
    image: "/team/jamo.jpg",
    imagePosition: "50% 30%",
  },
  {
    id: "lina",
    name: "Lina Schienke",
    role: { en: "Producer", de: "Producerin" },
    department: { en: "Production & Editorial", de: "Produktion & Redaktion" },
    bio: {
      en: "Studied cultural sciences and practical aesthetics in Hildesheim. With SIGNED MEDIA since 2017, she works between production and editorial.",
      de: "Studium der Kulturwissenschaften und ästhetischen Praxis in Hildesheim. Seit 2017 bei SIGNED MEDIA – zwischen Produktion und Redaktion.",
    },
  },
  {
    id: "laurin",
    name: "Laurin Lell",
    role: { en: "Editor, ARTE TRACKS", de: "Redakteur, ARTE TRACKS" },
    department: { en: "Editorial", de: "Redaktion" },
    bio: {
      en: "Carpenter turned cultural and political scientist, with a master's in information design. At SIGNED MEDIA he covers music, pop and subculture.",
      de: "Vom Tischler zum Kultur- und Politikwissenschaftler mit Master in Informationsdesign. Bei SIGNED MEDIA zuständig für Musik, Pop und Subkultur.",
    },
    image: "/team/laurin.jpg",
    imagePosition: "50% 20%",
  },
  {
    id: "david",
    name: "David Czarnetzki-Peters",
    role: { en: "TV Journalist & Author", de: "TV-Journalist & Autor" },
    department: { en: "Editorial", de: "Redaktion" },
    bio: {
      en: "Musicologist and TV author for ZDF and ARTE productions, and director of the documentary “Sam Cooke – Life and Death of a Soul Star”.",
      de: "Musikwissenschaftler und TV-Autor für ZDF- und ARTE-Produktionen sowie Regisseur der Dokumentation „Sam Cooke – Life and Death of a Soul Star“.",
    },
    image: "/team/david.jpg",
    imagePosition: "40% 30%",
  },
  {
    id: "toto",
    name: "Thorsten “Toto” Ernst",
    role: { en: "Freelance Journalist", de: "Freier Journalist" },
    department: { en: "Freelancer", de: "Freelancer" },
    bio: {
      en: "Studied political science, ethnology and African studies, among others. Based in Hamburg since 2006 and working with SIGNED MEDIA since 2009, mostly on TRACKS.",
      de: "Studium u. a. der Politikwissenschaft, Ethnologie und Afrikanistik. Seit 2006 in Hamburg und seit 2009 für SIGNED MEDIA tätig, vor allem bei TRACKS.",
    },
  },
];
