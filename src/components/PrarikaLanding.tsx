"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Droplet,
  Heart,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Pause,
  Phone,
  Play,
  Sparkles,
  Sprout,
  Sun,
  X,
} from "lucide-react";
import { siteConfig } from "@/app/config/site";
import { Brand, BrandIntro } from "./PrarikaBrand";

const products = [
  {
    id: "one-kg",
    quantity: "1 KG",
    name: "Traditional Bilona Ghee",
    description: "The family favourite",
    image: "/images/prarika-ghee-1kg.webp",
    price: "₹1,500",
  },
  {
    id: "two-kg",
    quantity: "2 KG",
    name: "Traditional Bilona Ghee",
    description: "Perfect for larger families",
    image: "/images/prarika-ghee-2kg.webp",
    price: "₹3,000",
  },
  {
    id: "sample-pack",
    quantity: "500 G",
    name: "Sample Pack",
    description: "Ask us for today’s availability",
    image: "/images/prarika-ghee-500g.webp",
    price: null,
  },
] as const;

const sampleMessage = `Namaste ${siteConfig.brand}, I would like to order a 500 G sample pack. Please share the current sample price and delivery details.`;
const offerMessage = `Namaste ${siteConfig.brand}, I would like to claim the 5 KG Ghee special offer: 5 KG + 500 G FREE at ₹7,500.`;
const contactMessage = `Namaste ${siteConfig.brand}, I would like to know more about your Traditional Bilona Ghee.`;

const processSteps = [
  ["Fresh milk collection", "A fresh beginning, straight from the farm.", "/images/raw-05.jpeg", "Fresh milk poured into a clay pot"],
  ["Curd preparation", "Milk rests and sets into rich, natural curd.", "/images/raw-08.jpeg", "Set curd in an earthen bowl"],
  ["Bilona churning", "Slowly churned in the time-honoured way.", "/images/raw-10.jpeg", "Hands working a traditional churning stick"],
  ["Makhan", "Soft white butter, gathered with care.", "/images/raw-07.jpeg", "Fresh white butter in a bowl"],
  ["Pure desi ghee", "Gently simmered into liquid gold.", "/images/raw-04.jpeg", "Golden ghee dripping from a spoon"],
] as const;

const benefits = [
  { title: "Authentic taste", text: "A golden spoonful with the flavour of traditional desi ghee.", icon: Droplet },
  { title: "Rich aroma", text: "Nutty, warm and familiar from the first spoonful.", icon: Sun },
  { title: "Traditional preparation", text: "Cultured curd is churned into makhan and gently simmered.", icon: Leaf },
  { title: "Everyday goodness", text: "At home on warm rotis, comforting dal and festive sweets.", icon: Heart },
] as const;

const aboutPhotos = [
  { src: "/images/raw-06.jpeg", alt: "Cows in a green pasture", position: "center 58%" },
  { src: "/images/raw-02.jpeg", alt: "Fresh milk poured by hand into a clay pot" },
  { src: "/images/raw-10.jpeg", alt: "Hands churning curd with a traditional Bilona stick", position: "48% center" },
] as const;

const benefitPhotos = [
  { src: "/images/prarika-ghee-1kg.webp", alt: "Prarika Desi Ghee jar with a linen-covered lid", position: "57% center" },
  { src: "/images/prarika-ghee-at-the-table.webp", alt: "Rotis, dal and sweets served together", position: "74% center" },
  { src: "/images/bilona-ghee-benefits.png", alt: "A wooden spoonful of golden Bilona ghee resting in a brass bowl", position: "60% center" },
] as const;

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Products", "products"],
  ["Process", "process"],
  ["Benefits", "benefits"],
  ["Offer", "special-offer"],
  ["Contact", "contact"],
] as const;

const chatOptions = [
  ...products.slice(0, 2).map(({ quantity, name, price }) => [
    `Enquire about ${quantity} Ghee`,
    `Namaste ${siteConfig.brand}, I would like to enquire about the ${quantity} ${name} at ${price}.`,
  ] as const),
  ["Claim 5 KG Special Offer", offerMessage],
  ["General Enquiry", siteConfig.whatsappMessage],
] as const;

function whatsappUrl(phone: string, message: string) {
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function SectionTitle({ children, id, accent }: { children: string; id?: string; accent?: string }) {
  const words = children.split(" ");
  const accentStart = accent && children.endsWith(accent) ? words.length - accent.split(" ").length : words.length;

  return (
    <h2 id={id} aria-label={children} data-reveal="title">
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index}>
            <span className={index >= accentStart ? "title-word title-accent" : "title-word"}
              style={{ "--word": index } as CSSProperties}>{word}</span>{" "}
          </span>
        ))}
      </span>
    </h2>
  );
}

type CollagePhoto = { src: string; alt: string; position?: string };

function PhotoCollage({ photos, label }: {
  photos: readonly [CollagePhoto, CollagePhoto, CollagePhoto];
  label: string;
}) {
  const ringPathId = useId();

  return (
    <div className="photo-collage">
      {photos.map(({ src, alt, position }, index) => (
        <div key={src} className="collage-photo photo" data-reveal="media">
          <Image src={src} alt={alt} fill style={position ? { objectPosition: position } : undefined}
            sizes={index === 2
              ? "(max-width: 650px) 50vw, (max-width: 780px) 320px, (max-width: 1320px) 24vw, 315px"
              : "(max-width: 650px) 42vw, (max-width: 780px) 270px, (max-width: 1320px) 20vw, 260px"} />
        </div>
      ))}
      <a className="collage-enquiry" href="#contact" aria-label={`Enquire now about ${label}`}>
        <svg className="collage-enquiry-ring" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <defs>
            <path id={ringPathId} d="M50 12 a38 38 0 1 1 0 76 a38 38 0 1 1 0 -76" />
          </defs>
          <text textAnchor="middle">
            {[12.5, 37.5, 62.5, 87.5].map((offset) => (
              <textPath key={offset} href={`#${ringPathId}`} startOffset={`${offset}%`}
                textLength="49" lengthAdjust="spacingAndGlyphs">Enquire Now</textPath>
            ))}
          </text>
          <circle cx="50" cy="8" r="2" />
          <circle cx="92" cy="50" r="2" />
          <circle cx="50" cy="92" r="2" />
          <circle cx="8" cy="50" r="2" />
        </svg>
        <span className="collage-enquiry-icon"><ArrowUpRight size={20} aria-hidden="true" /></span>
      </a>
    </div>
  );
}

function WhatsAppButton({
  children = "Order on WhatsApp",
  className = "button-primary",
  phone = siteConfig.contactNumbers[0].phone,
  message = siteConfig.whatsappMessage,
}: {
  children?: ReactNode;
  className?: string;
  phone?: string;
  message?: string;
}) {
  return (
    <a className={`button ${className}`} href={whatsappUrl(phone, message)} target="_blank" rel="noreferrer">
      <MessageCircle size={17} aria-hidden="true" />{children}
    </a>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className="shell header-inner">
        <Brand navbar />
        <nav className={`main-nav${open ? " is-open" : ""}`} id="primary-navigation" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <WhatsAppButton className="button-primary mobile-order" />
        </nav>
        <WhatsAppButton className="button-primary header-order" />
        <button className="menu-toggle" type="button" ref={toggle}
          aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-navigation"
          aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function WhatsAppChatWidget() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  return (
    <div className="chat-widget" onKeyDown={(event) => {
      if (event.key === "Escape" && open) close();
    }}>
      <aside className="chat-panel" id="whatsapp-options" aria-label="Prarika WhatsApp chat options" hidden={!open}>
        <div className="chat-header">
          <div><strong>Prarika Ghee</strong><small>Usually replies quickly</small></div>
          <button type="button" ref={closeButton} onClick={close} aria-label="Close WhatsApp options">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <div className="chat-options">
          <p>Namaste! How can we help you?</p>
          {chatOptions.map(([label, message]) => (
            <a key={label} href={whatsappUrl(siteConfig.contactNumbers[0].phone, message)}
              target="_blank" rel="noreferrer" onClick={close}>
              {label}<ChevronRight size={15} aria-hidden="true" />
            </a>
          ))}
        </div>
      </aside>
      <button type="button" className="chat-toggle" ref={trigger}
        onClick={() => setOpen(!open)} aria-label={open ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        aria-expanded={open} aria-controls="whatsapp-options">
        {open ? <X size={23} aria-hidden="true" /> : <MessageCircle size={23} aria-hidden="true" />}
      </button>
    </div>
  );
}

function Highlights() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="highlights" aria-label="Prarika ghee highlights">
      <div className="ticker-window">
        <div className={`ticker-track${paused ? " is-paused" : ""}`}>
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} className="ticker-list" aria-hidden={copy > 0 || undefined}>
              {benefits.map(({ title }) => (
                <li key={title}><Sparkles size={20} aria-hidden="true" />{title}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" className="ticker-toggle" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play highlights" : "Pause highlights"}
        title={paused ? "Play highlights" : "Pause highlights"}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
    </div>
  );
}

function ProductCard({ product }: { product: typeof products[number] }) {
  const { id, quantity, name, description, image, price } = product;
  const href = price ? "#contact" : whatsappUrl(siteConfig.contactNumbers[0].phone, sampleMessage);

  return (
    <article className="product-card" id={id} data-reveal>
      <a className="product-photo photo" href={href} target={price ? undefined : "_blank"}
        rel={price ? undefined : "noreferrer"} aria-label={`Enquire about ${quantity} ${name}`}>
        <Image src={image} alt={`Prarika Desi Ghee ${quantity} jar`} fill
          sizes={id === "sample-pack"
            ? "(max-width: 560px) 37vw, (max-width: 1320px) 30vw, 384px"
            : "(max-width: 350px) 90vw, (max-width: 560px) 45vw, (max-width: 1320px) 30vw, 384px"} />
        <span className="pack-label">{quantity}</span>
        <span className="product-hover" aria-hidden="true"><ArrowUpRight size={20} /></span>
      </a>
      <div className="product-copy">
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="product-actions">
          {price && <strong>{price}</strong>}
          <a className="text-link" href={href} target={price ? undefined : "_blank"}
            rel={price ? undefined : "noreferrer"} aria-label={`Enquire now about ${quantity} ${name}`}>
            Enquire now <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function ContactNumberCard({ phone, label }: { phone: string; label: string }) {
  return (
    <article className="contact-card">
      <div className="contact-card-heading">
        <span className="icon-tile"><Phone size={19} aria-hidden="true" /></span>
        <div><h3>{label}</h3><a href={`tel:${phone}`}>{phone}</a></div>
      </div>
      <div className="contact-actions">
        <a className="button button-outline" href={`tel:${phone}`}>Call now</a>
        <WhatsAppButton phone={phone} message={contactMessage} className="button-forest">WhatsApp</WhatsAppButton>
      </div>
    </article>
  );
}

export default function PrarikaLanding() {
  const page = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = hero.current;
    const frame = scene.current;
    if (!stage || !frame) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pending = 0;

    function remaining(progress: number, start: number, end: number) {
      const t = Math.min(1, Math.max(0, (progress - start) / (end - start)));
      return 1 - t * t * (3 - 2 * t);
    }

    function update() {
      pending = 0;
      if (!stage || !frame) return;
      const distance = Math.max(1, stage.offsetHeight - frame.offsetHeight);
      const progress = motion.matches ? 0 : Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / distance));
      stage.style.setProperty("--hero-progress", progress.toFixed(3));
      stage.style.setProperty("--jar-drop", motion.matches ? "0" : remaining(progress, 0, .68).toFixed(3));
      stage.style.setProperty("--spoon-drop", motion.matches ? "0" : remaining(progress, .21, .92).toFixed(3));
    }

    function schedule() {
      if (!pending) pending = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
      window.cancelAnimationFrame(pending);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!page.current || motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.setAttribute("data-reveal-state", "visible");
          observer.unobserve(target);
        }
      }
    }, { rootMargin: "0px 0px -28px 0px", threshold: 0.09 });

    for (const item of page.current.querySelectorAll("[data-reveal]")) {
      // Keep the initial viewport visible even when hydration is late.
      if (item.getBoundingClientRect().top >= window.innerHeight) {
        item.setAttribute("data-reveal-state", "pending");
        observer.observe(item);
      }
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="prarika" id="home" ref={page}>
      <BrandIntro />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-heading" ref={hero}>
          <div className="hero-scene" ref={scene}>
            <div className="hero-visual">
              <div className="hero-plane">
                <Image src="/images/hero-kitchen.webp" alt="" fill
                  loading="eager" fetchPriority="high" sizes="(max-width: 780px) 140vh, 100vw" />
                <span className="hero-contact-shadow" aria-hidden="true" />
                <Image className="hero-jar" src="/images/prarika-hero-jar.webp" alt="One-kilogram jar of Prarika Desi Ghee"
                  width={1000} height={1000} loading="eager" sizes="(max-width: 780px) 70vw, 37vw" />
                <Image className="hero-spoon" src="/images/hero-spoon.webp" alt="" width={740} height={370}
                  loading="eager" sizes="(max-width: 780px) 44vw, 20vw" />
              </div>
            </div>
            <SiteHeader />
            <div className="shell hero-inner">
              <div className="hero-copy">
                <div className="hero-enter"><Eyebrow>Traditionally crafted Bilona ghee</Eyebrow></div>
                <h1 id="hero-heading">
                  <span className="hero-title-line"><span>Pure Tradition.</span></span>{" "}
                  <span className="hero-title-line hero-title-accent"><em>Golden Goodness.</em></span>
                </h1>
                <p className="hero-description hero-enter">The warmth of home in every golden spoonful. Made slowly, the traditional Bilona way, for the moments that matter.</p>
                <div className="hero-actions hero-enter">
                  <a className="button button-primary" href="#products">Discover our ghee <ArrowUpRight size={18} aria-hidden="true" /></a>
                  <a className="hero-order-link" href={whatsappUrl(siteConfig.contactNumbers[0].phone, siteConfig.whatsappMessage)} target="_blank" rel="noreferrer">
                    Order on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="hero-footer hero-enter">
                <a className="hero-scroll-link" href="#about">
                  <span><ArrowDown size={17} aria-hidden="true" /></span> Explore our story
                </a>
                <span className="hero-price">From <strong>{products[0].price}</strong> per kg</span>
              </div>
            </div>
          </div>
        </section>

        <Highlights />

        <section className="section about-section" id="about" aria-labelledby="about-title">
          <div className="shell split about-layout">
            <PhotoCollage photos={aboutPhotos} label="Prarika Desi Ghee" />
            <div className="about-copy">
              <div data-reveal><Eyebrow>Our story</Eyebrow></div>
              <SectionTitle id="about-title" accent="before the jar.">Goodness begins long before the jar.</SectionTitle>
              <p className="section-description" data-reveal>With green pastures, fresh milk and the wisdom of generations. At Prarika, we bring the unhurried art of ghee-making back to the modern Indian home.</p>
              <div className="story-points" data-reveal>
                <div><Sprout size={25} strokeWidth={1.6} aria-hidden="true" /><div><h3>It starts with fresh milk</h3><p>Milk is left to set into rich curd, ready for traditional Bilona churning.</p></div></div>
                <div><Droplet size={25} strokeWidth={1.6} aria-hidden="true" /><div><h3>Slowly churned, gently simmered</h3><p>Curd is churned into makhan, then warmed over a gentle flame until it becomes aromatic golden ghee.</p></div></div>
              </div>
              <a className="text-link story-link" href="#process" data-reveal>Explore the five Bilona steps <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="products" aria-labelledby="products-title">
          <div className="shell">
            <div className="section-heading section-heading-split">
              <div data-reveal><Eyebrow>Our ghee</Eyebrow></div>
              <SectionTitle id="products-title" accent="for every table.">A jar of goodness for every table.</SectionTitle>
              <p className="section-description" data-reveal>Two family sizes and a 500 g sample pack to try.</p>
            </div>
            <div className="product-grid stagger">
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process" aria-labelledby="process-title">
          <div className="shell">
            <div className="section-heading section-heading-split">
              <div data-reveal><Eyebrow>The Bilona way</Eyebrow></div>
              <SectionTitle id="process-title" accent="Golden by tradition.">Slow by nature. Golden by tradition.</SectionTitle>
              <p className="section-description" data-reveal>Five steps, from fresh milk to golden ghee.</p>
            </div>
            <ol className="process-grid stagger" role="list">
              {processSteps.map(([title, description, image, alt], index) => (
                <li className="process-step" key={title} data-reveal>
                  <div className="process-visual">
                    <div className="process-image photo">
                      <Image src={image} alt={alt} fill sizes="(max-width: 520px) 30vw, 172px" />
                    </div>
                    <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="process-copy"><h3>{title}</h3><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section benefits-section" id="benefits" aria-labelledby="benefits-title">
          <div className="shell split benefits-layout">
            <div className="benefits-copy">
              <div data-reveal><Eyebrow>The Prarika difference</Eyebrow></div>
              <SectionTitle id="benefits-title" accent="you can taste.">The little things you can taste.</SectionTitle>
              <div className="benefit-list stagger">
                {benefits.map(({ title, text, icon: Icon }) => (
                  <article className="benefit-item" key={title} data-reveal>
                    <span className="icon-tile"><Icon size={23} strokeWidth={1.6} aria-hidden="true" /></span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </article>
                ))}
              </div>
            </div>
            <PhotoCollage photos={benefitPhotos} label="Prarika Bilona ghee" />
          </div>
        </section>

        <section className="lifestyle" aria-labelledby="lifestyle-title">
          <div className="lifestyle-media" data-reveal="media">
            <Image src="/images/prarika-ghee-at-the-table.webp" alt="Rotis, dal and sweets served beside a jar of Prarika ghee" fill sizes="100vw" />
          </div>
          <div className="shell lifestyle-inner">
            <div>
              <div data-reveal><Eyebrow>A spoonful of home</Eyebrow></div>
              <SectionTitle id="lifestyle-title" accent="like home.">Every meal, a little more like home.</SectionTitle>
              <p className="section-description" data-reveal>On warm rotis, in a comforting dal or through sweets made for celebrations.</p>
              <a className="button button-light" href="#products" data-reveal>Explore our ghee <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="section offer-section" id="special-offer" aria-labelledby="offer-title">
          <div className="shell">
            <div className="offer-card">
              <div className="offer-copy">
                <div data-reveal><Eyebrow>The family offer</Eyebrow></div>
                <SectionTitle id="offer-title" accent="500 G FREE">5 KG + 500 G FREE</SectionTitle>
                <p className="section-description" data-reveal>Bring home a little extra golden goodness.</p>
                <dl className="offer-details" data-reveal>
                  <div><dt>Offer price</dt><dd>₹7,500</dd></div>
                  <div><dt>Total quantity</dt><dd>5.5 KG</dd></div>
                  <div><dt>Extra value</dt><dd>₹750</dd></div>
                </dl>
                <div data-reveal><WhatsAppButton message={offerMessage}>Ask about the offer</WhatsAppButton></div>
              </div>
              <div className="offer-photo photo" data-reveal="media">
                <Image src="/images/prarika-ghee-family-offer.webp" alt="Prarika Desi Ghee jar from the 5 kg family offer" fill
                  sizes="(max-width: 780px) 90vw, 48vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tint contact-section" id="contact" aria-labelledby="contact-title">
          <div className="shell split contact-layout">
            <div className="contact-copy">
              <div data-reveal><Eyebrow>Get in touch</Eyebrow></div>
              <SectionTitle id="contact-title" accent="a conversation.">Good food starts with a conversation.</SectionTitle>
              <p className="section-description" data-reveal>Ask us about our jars, availability and delivery, or place your order directly on WhatsApp.</p>
              <div className="contact-location" data-reveal>
                <span className="icon-tile"><MapPin size={21} aria-hidden="true" /></span>
                <div><h3>Visit us</h3><address>{siteConfig.location.address}</address></div>
              </div>
              <a className="text-link" href={siteConfig.location.mapsUrl} target="_blank" rel="noreferrer" data-reveal>
                <Navigation size={17} aria-hidden="true" /> Get directions <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-cards stagger">
              {siteConfig.contactNumbers.map((contact) => (
                <div key={contact.phone} data-reveal><ContactNumberCard {...contact} /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section reviews-section" id="reviews" aria-labelledby="reviews-title">
          <div className="shell review-card" data-reveal>
            <span className="icon-tile"><MessageCircle size={24} aria-hidden="true" /></span>
            <div>
              <SectionTitle id="reviews-title" accent="talking about.">Goodness worth talking about.</SectionTitle>
              <p>Tried Prarika? We’d love to hear what’s cooking in your kitchen.</p>
            </div>
            <a className="button button-outline" href="#contact">Share your review <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-brand" data-reveal><Brand /><p>Pure tradition. Golden goodness.</p></div>
        <div className="shell footer-inner stagger">
          <div data-reveal>
            <h2>Explore</h2>
            <ul className="footer-links">
              <li><a href="#about">Our story</a></li>
              <li><a href="#process">The Bilona way</a></li>
              <li><a href="#benefits">Benefits</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div data-reveal>
            <h2>Our ghee</h2>
            <ul className="footer-links">
              <li><a href="#products">Products</a></li>
              <li><a href="#sample-pack">500 g sample pack</a></li>
              <li><a href="#special-offer">Special offer</a></li>
            </ul>
          </div>
          <div data-reveal>
            <h2>Contact Prarika</h2>
            <ul className="footer-contact">
              {siteConfig.contactNumbers.map(({ phone }) => (
                <li key={phone}><a href={`tel:${phone}`}><Phone size={15} aria-hidden="true" />{phone}</a></li>
              ))}
              <li><a href={siteConfig.location.mapsUrl} target="_blank" rel="noreferrer">
                <MapPin size={16} aria-hidden="true" />{siteConfig.location.shortAddress}
              </a></li>
            </ul>
          </div>
          <div className="footer-order" data-reveal>
            <h2>Order Prarika ghee</h2>
            <p>Rooted in India. Crafted with care.</p>
            <WhatsAppButton />
          </div>
        </div>
        <div className="footer-bottom"><div className="shell">
          <small>© Prarika Ghee. All rights reserved.</small>
          <a href="#home">Back to top <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div></div>
      </footer>
      <WhatsAppChatWidget />
    </div>
  );
}
