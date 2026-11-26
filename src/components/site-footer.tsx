import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiFacebook, SiInstagram, SiVimeo, SiYoutube } from "react-icons/si";

const socials = [
  { label: "Facebook", Icon: SiFacebook, href: "#" },
  { label: "Instagram", Icon: SiInstagram, href: "#" },
  { label: "YouTube", Icon: SiYoutube, href: "#" },
  { label: "Vimeo", Icon: SiVimeo, href: "#" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <aside className="social-rail" aria-label="Social media">
        {socials.map(({ label, Icon, href }) => (
          <a key={label} href={href} aria-label={label} title={label}>
            <Icon size={15} aria-hidden="true" />
          </a>
        ))}
      </aside>

      <Link className="frame-cta" href="/#projects">
        Explore projects <ArrowRight size={16} strokeWidth={1.7} />
      </Link>
    </footer>
  );
}
