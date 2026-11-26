import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";

type SiteShellProps = {
  children: ReactNode;
};

export default function SiteShell({ children }: SiteShellProps) {
  return (
    <main className="page-backdrop">
      {/* The video background */}
      <video 
        className="page-backdrop-video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="/images/home3.mp4" type="video/mp4" />
      </video>

      <div className="site-frame">
        <SiteHeader />
        <div className="site-page-content">
          {children}
        </div>
        <SiteFooter />
      </div>
    </main>
  );
}