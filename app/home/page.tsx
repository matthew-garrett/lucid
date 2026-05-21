import Image from "next/image"
import type { Metadata } from "next"

import {
  CloudVideo,
  ImageCard,
  OutlineButton,
  ShadowRule,
  SiteShell,
  externalLinks,
} from "@/components/lucid-site"
import { ScrollReveal } from "@/components/scroll-reveal"

export const metadata: Metadata = {
  title: "LUCID Cannabis Co. | Lucid Cannabis",
  description:
    "LUCID Cannabis Co. has been providing premier recreational and medical cannabis retail stores across Washington, Michigan and Nevada.",
}

const galleryImages = [
  { src: "/lucid/gallery-hat.png", alt: "Lucid hat and smoke" },
  { src: "/lucid/gallery-plant.png", alt: "Plant inside Lucid retail store" },
  { src: "/lucid/gallery-window.png", alt: "Lucid yellow window art" },
]

export default function HomePage() {
  return (
    <SiteShell active="home">
      <div className="home-cloud-stage">
        <CloudVideo className="home-cloud-stage__background" />
        <section className="home-hero" aria-label="Lucid Cannabis Co.">
          <div className="home-hero__content">
            <Image
              alt="LUCID LOGO"
              className="home-hero__logo"
              height={310}
              priority
              src="/lucid/logo-white-large.png"
              width={1200}
            />
            <p className="home-hero__eyebrow">ONLY THE FINEST</p>
            <p className="home-hero__tagline">
              PREMIER RECREATIONAL &amp; MEDICAL CANNABIS RETAIL SHOP
            </p>
            <a className="home-hero__cta" href="#lucid-experience">
              <span>THE LUCID EXPERIENCE</span>
              <span aria-hidden="true" className="home-hero__cta-arrow">
                ›
              </span>
            </a>
          </div>
        </section>

        <ScrollReveal
          as="section"
          className="lucid-intro"
          id="lucid-experience"
        >
          <div className="lucid-intro__panel">
            <h1>LUCID Cannabis Co</h1>
            <ShadowRule />
            <p>
              Since opening in 2011, LUCID has been providing premier
              recreational and medical cannabis retail stores across Washington
              State and Nevada.
            </p>
            <p>
              When you enter one of our five locations you will receive the
              LUCID experience where you will find only the finest quality and
              the most knowledgable staff.
            </p>
            <ShadowRule />
            <OutlineButton href="/locations">
              FIND A LOCATION NEAR ME
            </OutlineButton>
          </div>
        </ScrollReveal>
      </div>

      <section aria-label="Lucid gallery" className="home-gallery">
        <div className="home-gallery__grid">
          {galleryImages.map((image, index) => (
            <div className="home-gallery__item" key={image.src}>
              <Image
                alt={image.alt}
                fill
                sizes={
                  index === 1
                    ? "(max-width: 700px) 100vw, 45vw"
                    : "(max-width: 700px) 100vw, 27vw"
                }
                src={image.src}
              />
              {index === 2 ? (
                <span aria-hidden="true" className="home-gallery__arrow">
                  ›
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="shop-heading" className="shop-section">
        <h2 id="shop-heading">SHOP US</h2>
        <ShadowRule className="shop-section__rule" />
        <div className="shop-section__grid">
          <ImageCard
            alt="LUCID Auburn storefront"
            buttonHref={externalLinks.shopAuburnDeals}
            href={externalLinks.shopAuburnImage}
            label="SHOP AUBURN, WA"
            src="/lucid/shop-auburn.jpg"
          />
          <ImageCard
            alt="LUCID Puyallup sign"
            buttonHref={externalLinks.shopPuyallupDeals}
            href={externalLinks.shopPuyallupImage}
            label="SHOP PUYALLUP, WA"
            src="/lucid/shop-puyallup.jpg"
          />
          <ImageCard
            alt="LUCID Winnemucca team"
            buttonHref={externalLinks.shopWinnemuccaDeals}
            href={externalLinks.shopWinnemuccaImage}
            label="SHOP WINNEMUCCA, NV"
            src="/lucid/shop-winnemucca.jpg"
          />
        </div>
      </section>
    </SiteShell>
  )
}
