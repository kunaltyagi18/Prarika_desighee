"use client";

import Image from "next/image";
import { navbarBrandId } from "@/app/config/brand-intro";
import { siteConfig } from "@/app/config/site";

const brandName = `${siteConfig.brand} Desi Ghee`;

function BrandLockup({ eager = false }: { eager?: boolean }) {
  return (
    <span className="brand-wordmark" data-brand-piece="wordmark">
      <Image className="brand-emblem" src={siteConfig.wordmark} alt="" width={900} height={300}
        loading={eager ? "eager" : "lazy"} unoptimized />
      <Image className="brand-lettering" src={siteConfig.wordmark} alt="" width={900} height={300}
        loading={eager ? "eager" : "lazy"} unoptimized />
    </span>
  );
}

export function Brand({ navbar = false }: { navbar?: boolean }) {
  if (navbar) {
    return (
      <a className="brand navbar-brand" id={navbarBrandId} href="#home" aria-label={`${brandName} home`}>
        <span className="navbar-brand-lockup" data-brand-piece="wordmark">
          <span className="navbar-brand-crest" aria-hidden="true">
            <Image src="/brand/prarika-emblem.webp" alt="" width={352} height={352} loading="eager" unoptimized />
          </span>
          <span className="brand-wordmark navbar-brand-type">
            <Image className="brand-lettering" src={siteConfig.wordmark} alt="" width={900} height={300}
              loading="eager" unoptimized />
          </span>
        </span>
      </a>
    );
  }

  return (
    <a className="brand" href="#home" aria-label={`${brandName} home`}>
      <BrandLockup />
    </a>
  );
}

export function BrandIntro() {
  return (
    <div className="brand-intro" aria-hidden="true">
      <div className="brand-intro-backdrop" />
      <div className="brand brand-intro-lockup"><BrandLockup eager /></div>
    </div>
  );
}
