import Image, { type StaticImageData } from "next/image"
import Link from "next/link"

const navItems = [
  { href: "/home", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/locations", label: "Locations" },
  { href: "/contact-6", label: "Contact Us" },
]

export const externalLinks = {
  apply: "https://www.indeed.com/cmp/Green-Solution-4",
  dare: "https://dare.org/",
  shopAuburnImage: "https://ecomm-app.posabit.com/feed_key/2b1ebc663a81b824",
  shopPuyallupImage:
    "https://ecomm-app.posabit.com/feed_key/66abcf0b2d3bb2c4?server_host=https://app.posabit.com",
  shopWinnemuccaImage:
    "https://ecomm-app.posabit.com/feed_key/78b202578d3e85e1?server_host=https://app.posabit.com",
  shopAuburnDeals: "https://ecomm-app.posabit.com/lucid/auburn/deals",
  shopPuyallupDeals: "https://ecomm-app.posabit.com/lucid/puyallup/deals",
  shopWinnemuccaDeals: "https://ecomm-app.posabit.com/lucid/winnemucca/deals",
}

const disclaimer =
  "THIS PRODUCT HAS INTOXICATING EFFECTS AND MAY BE HABIT FORMING. MARIJUANA CAN IMPAIR CONCENTRATION, COORDINATION, AND JUDGMENT. DO NOT OPERATE A VEHICLE OR MACHINERY UNDER THE INFLUENCE OF THIS DRUG. THERE MAY BE HEALTH RISKS ASSOCIATED WITH CONSUMPTION OF THIS PRODUCT. FOR USE ONLY BY ADULTS TWENTY-ONE (21) AND OLDER. KEEP OUT OF REACH OF CHILDREN."

type SiteShellProps = {
  active?: "home" | "about" | "locations" | "contact"
  children: React.ReactNode
}

type ExternalAnchorProps = {
  href: string
  children: React.ReactNode
  className?: string
  ariaLabel?: string
}

function ExternalAnchor({
  href,
  children,
  className,
  ariaLabel,
}: ExternalAnchorProps) {
  return (
    <a
      aria-label={ariaLabel}
      className={className}
      href={href}
      rel="noreferrer noopener"
      target="_blank"
    >
      {children}
    </a>
  )
}

export function SiteShell({ active, children }: SiteShellProps) {
  return (
    <div className="lucid-site">
      <Header active={active} />
      <main>{children}</main>
      <Footer />
    </div>
  )
}

export function Header({ active }: Pick<SiteShellProps, "active">) {
  return (
    <header className="lucid-header">
      <Link aria-label="Lucid Cannabis Co. home" className="lucid-brand" href="/home">
        <Image
          alt="Lucid Logo"
          className="lucid-brand__mark"
          height={66}
          priority
          src="/lucid/logo-header.png"
          width={254}
        />
        <span>CANNABIS CO.</span>
      </Link>
      <nav aria-label="Site" className="lucid-nav">
        {navItems.map((item) => {
          const isActive = active
            ? active === "contact"
              ? item.href === "/contact-6"
              : item.href === `/${active}`
            : false

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              className="lucid-nav__link"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          )
        })}
        <ExternalAnchor className="lucid-nav__link" href={externalLinks.apply}>
          Apply Now
        </ExternalAnchor>
      </nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="lucid-footer">
      <p className="lucid-footer__copyright">
        LUCID CANNABIS CO. | ALL RIGHTS RESERVED | 2024 © COPYRIGHT
      </p>
      <p className="lucid-footer__disclaimer">{disclaimer}</p>
    </footer>
  )
}

export function LocationRibbon() {
  return (
    <div className="location-ribbon">
      <Link href="/locations">AUBURN,WA</Link>
      <span>•</span>
      <Link href="/locations">PUYALLUP, WA</Link>
      <span>•</span>
      <Link href="/locations">WINNEMUCCA, NV</Link>
    </div>
  )
}

export function CloudVideo({ className = "" }: { className?: string }) {
  return (
    <div className={`cloud-video ${className}`}>
      <video
        aria-hidden="true"
        autoPlay
        className="cloud-video__media"
        loop
        muted
        playsInline
        poster="/lucid/clouds.jpg"
      >
        <source src="/lucid/clouds.mp4" type="video/mp4" />
      </video>
      <div className="cloud-video__overlay" />
    </div>
  )
}

export function ShadowRule({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`shadow-rule ${className}`} />
}

export function OutlineButton({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string
  children: React.ReactNode
  external?: boolean
  className?: string
}) {
  const classes = `outline-button ${className}`.trim()

  if (external) {
    return (
      <ExternalAnchor className={classes} href={href}>
        <span>{children}</span>
      </ExternalAnchor>
    )
  }

  return (
    <Link className={classes} href={href}>
      <span>{children}</span>
    </Link>
  )
}

export function ImageCard({
  href,
  src,
  alt,
  label,
  buttonHref,
}: {
  href: string
  src: string | StaticImageData
  alt: string
  label: string
  buttonHref: string
}) {
  return (
    <div className="shop-card">
      <ExternalAnchor className="shop-card__image-link" href={href}>
        <Image
          alt={alt}
          className="shop-card__image"
          height={430}
          src={src}
          width={440}
        />
      </ExternalAnchor>
      <OutlineButton className="shop-card__button" external href={buttonHref}>
        {label}
      </OutlineButton>
    </div>
  )
}

export function InstagramIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect height="14" rx="4" width="14" x="5" y="5" />
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="16.5" cy="7.6" r="1" />
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M14.2 8.3h2.2V5h-2.8c-3.1 0-4.5 1.8-4.5 4.4v2H6.7v3.4h2.4V22h3.7v-7.2h2.8l.5-3.4h-3.3V9.7c0-.9.4-1.4 1.4-1.4Z" />
    </svg>
  )
}

export { ExternalAnchor }
