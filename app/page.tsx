import Image from "next/image"
import type { Metadata } from "next"

import { CloudVideo, externalLinks } from "@/components/lucid-site"

export const metadata: Metadata = {
  title: "LUCID Cannabis Co. | Lucid Cannabis",
  description:
    "LUCID Cannabis Co. Recreational and medical cannabis, crafted for quality and community — now serving Auburn, Puyallup & Winnemucca.",
}

export default function AgeGatePage() {
  return (
    <main className="age-gate">
      <CloudVideo className="age-gate__background" />
      <section className="age-gate__content" aria-label="Age verification">
        <p className="age-gate__kicker">WELCOME TO</p>
        <h1 className="age-gate__title">LUCID CANNABIS CO.</h1>
        <Image
          alt="LUCID LOGO"
          className="age-gate__logo"
          height={310}
          priority
          src="/lucid/logo-white-large.png"
          width={1200}
        />
        <p className="age-gate__question">ARE YOU OR HAVE YOU EVER BEEN, 21?</p>
        <div className="age-gate__actions">
          <a className="age-gate__button" href="/home">
            YES, I AM AN ADULT OVER 21!
            <span aria-hidden="true">›</span>
          </a>
          <a
            className="age-gate__button"
            href={externalLinks.dare}
            rel="noreferrer noopener"
            target="_blank"
          >
            NO, BUT I STILL WANT TO PARTY!
            <span aria-hidden="true">›</span>
          </a>
        </div>
      </section>
    </main>
  )
}
