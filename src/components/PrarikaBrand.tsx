"use client";

import Image from "next/image";
import { navbarBrandId } from "@/app/config/brand-intro";
import { siteConfig } from "@/app/config/site";

const brandName = `${siteConfig.brand} Desi Ghee`;

function BrandLockup({ eager = false }: { eager?: boolean }) {
  return (
    <>
      <Image className="brand-icon" data-brand-piece="emblem" src={siteConfig.emblem}
        alt="" width={352} height={352} loading={eager ? "eager" : "lazy"} unoptimized />
      <span className="brand-type">
        <strong data-brand-piece="name">{siteConfig.brand}</strong>
        <small data-brand-piece="descriptor">{siteConfig.descriptor}</small>
      </span>
    </>
  );
}

export function Brand({ navbar = false }: { navbar?: boolean }) {
  return (
    <a className="brand" id={navbar ? navbarBrandId : undefined} href="#home" aria-label={`${brandName} home`}>
      <BrandLockup eager={navbar} />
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
