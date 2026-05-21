import Image from "next/image"
import type { Metadata } from "next"

import { ExternalAnchor, SiteShell, externalLinks } from "@/components/lucid-site"

export const metadata: Metadata = {
  title: "Contact | LUCID Cannabis Co.",
  description:
    "LUCID Cannabis Co. Recreational and medical cannabis, crafted for quality and community — now serving Auburn, Puyallup & Winnemucca. Let's chat, contact us today!",
}

export default function ContactPage() {
  return (
    <SiteShell active="contact">
      <section className="contact-hero" aria-labelledby="contact-heading">
        <p>Let&apos;s Connect</p>
        <h1 id="contact-heading">CONTACT US</h1>
      </section>

      <section className="contact-section" aria-label="Contact form">
        <div className="contact-section__art">
          <Image
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 90vw, 521px"
            src="/lucid/contact-brush.jpg"
          />
        </div>
        <form action="#" className="contact-form">
          <h2>Hello! Send us a message.</h2>
          <label>
            Email *
            <input
              autoComplete="off"
              name="email"
              placeholder="e.g., email@example.com"
              required
              type="email"
            />
          </label>
          <label>
            Subject
            <input autoComplete="off" name="subject" placeholder="e.g., Support" />
          </label>
          <label>
            Your message
            <textarea name="message" placeholder="Enter text here" />
          </label>
          <button type="submit">SEND</button>
        </form>
        <div className="contact-section__jobs">
          <p>Want to join Team Lucid?</p>
          <ExternalAnchor href={externalLinks.apply}>Apply Now</ExternalAnchor>
        </div>
      </section>
    </SiteShell>
  )
}
