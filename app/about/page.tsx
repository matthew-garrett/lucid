import Image from "next/image"
import type { Metadata } from "next"

import { LocationRibbon, ShadowRule, SiteShell } from "@/components/lucid-site"

export const metadata: Metadata = {
  title: "About | LUCID",
  description:
    "LUCID Cannabis Co. has been providing premier recreational and medical cannabis retail stores across Washington, Michigan and Nevada.",
}

export default function AboutPage() {
  return (
    <SiteShell active="about">
      <LocationRibbon />
      <section className="about-page" aria-labelledby="about-heading">
        <h1 id="about-heading">ABOUT LUCID</h1>
        <div className="about-page__image">
          <Image
            alt="Person wearing a Lucid hat"
            fill
            priority
            sizes="(max-width: 760px) 90vw, 627px"
            src="/lucid/gallery-hat.png"
          />
        </div>
        <h2>WHERE IT ALL STARTED</h2>
        <ShadowRule />
        <div className="about-page__copy">
          <p>
            Founded in Washington&apos;s medical market in 2011, LUCID has grown
            through Washington, Nevada, and Michigan. Today we operate three
            locations - Auburn, Puyallup, and Winnemucca - with a renewed focus
            on quality, consistency, and community.
          </p>
          <p>
            We also hold expansion-ready assets in Oklahoma, Michigan, and
            Nevada for future growth
          </p>
        </div>
        <ShadowRule />
      </section>
    </SiteShell>
  )
}
