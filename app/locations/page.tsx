import Image from "next/image"
import type { Metadata } from "next"

import {
  ExternalAnchor,
  FacebookIcon,
  InstagramIcon,
  ShadowRule,
  SiteShell,
} from "@/components/lucid-site"

export const metadata: Metadata = {
  title: "Locations | LUCID Cannabis Co.",
  description:
    "LUCID has been providing premier recreational and medical cannabis retail stores across Washington, Michigan and Nevada.",
}

const locationCards = [
  {
    name: "AUBURN",
    image: "/lucid/location-auburn.jpg",
    alt: "LUCID Auburn storefront",
    menu: "https://ecomm-app.posabit.com/lucid/auburn",
    phone: "(253) 249-7730",
    phoneHref: "tel:509-559-5904",
    address: "3310 Auburn Way N, Auburn, WA",
    addressHref:
      "https://www.google.com/maps/place/Lucid+MJ/@47.4980086,-117.566303,17z/data=!3m2!4b1!5s0x549e38bfaf7943b3:0x4414e9e4a7b79296!4m5!3m4!1s0x549e38bfa99dfe59:0x564a8b5ec19b3646!8m2!3d47.4980864!4d-117.5642999",
    instagram: "https://www.instagram.com/lucidauburnmj/",
    facebook: "https://www.facebook.com/LUCIDAuburn",
    vendor: "https://calendar.app.google/Tskn75FFF2Zp2tT18",
    hours: [
      "Monday: 8AM - 12AM",
      "Tuesday: 8AM - 12AM",
      "Wednesday: 8 AM - 12AM",
      "Thursday: 8AM - 12AM",
      "Friday: 8AM - 12AM",
      "Saturday: 8AM - 12AM",
      "Sunday: 8AM - 12AM",
    ],
  },
  {
    name: "PUYALLUP",
    image: "/lucid/location-puyallup.jpg",
    alt: "LUCID Puyallup sign",
    menu: "https://ecomm-app.posabit.com/lucid/puyallup",
    phone: "(253) 604-7156",
    phoneHref: "tel:253-604-7156",
    address: "7924 River Rd E, Puyallup, WA",
    addressHref:
      "https://www.google.com/maps/place/LUCID+PUYALLUP/@47.2068072,-122.32554,17z/data=!3m2!4b1!5s0x5490fec8ae1b401f:0xedd8ca82da9ab127!4m5!3m4!1s0x5490fec8af7314b9:0xb5d5a985302780e3!8m2!3d47.2068036!4d-122.3233513",
    instagram: "https://www.instagram.com/lucidpuyallupmj/",
    facebook: "https://www.facebook.com/LUCID-Puyallup-563893337046528",
    vendor: "https://calendar.app.google/E2bpiDezCUWgUarA6",
    hours: [
      "Monday: 8AM - 12AM",
      "Tuesday: 8AM - 12AM",
      "Wednesday: 8 AM - 12AM",
      "Thursday: 8AM - 12AM",
      "Friday: 8AM - 12AM",
      "Saturday: 8AM - 12AM",
      "Sunday: 8AM - 12AM",
    ],
  },
  {
    name: "WINNEMUCCA",
    image: "/lucid/location-winnemucca.jpg",
    alt: "LUCID Winnemucca team",
    menu: "https://ecomm-app.posabit.com/lucid/winnemucca",
    phone: "(775) 421-1358",
    phoneHref: "tel:253-604-7156",
    address: "3555 Construction Way, Winnemucca, NV",
    addressHref:
      "https://www.google.com/maps/place/LUCID+PUYALLUP/@47.2068072,-122.32554,17z/data=!3m2!4b1!5s0x5490fec8ae1b401f:0xedd8ca82da9ab127!4m5!3m4!1s0x5490fec8af7314b9:0xb5d5a985302780e3!8m2!3d47.2068036!4d-122.3233513",
    instagram: "https://www.instagram.com/lucidpuyallupmj/",
    facebook: "https://www.facebook.com/LUCID-Puyallup-563893337046528",
    vendor:
      "https://calendar.google.com/calendar/appointments/AcZssZ18A6AdiLotAVOe7hMpselJR8uSior4__d67vc=",
    hours: [
      "Monday: 8AM - 11PM",
      "Tuesday: 8AM - 11PM",
      "Wednesday: 8 AM -11PM",
      "Thursday: 8AM - 11PM",
      "Friday: 8AM - 11PM",
      "Saturday: 8AM - 11PM",
      "Sunday: 8AM - 11PM",
    ],
  },
]

export default function LocationsPage() {
  return (
    <SiteShell active="locations">
      <section className="locations-page" aria-labelledby="locations-heading">
        <h1 id="locations-heading">LUCID LOCATIONS</h1>
        <ShadowRule className="locations-page__rule" />
        <div className="locations-grid">
          {locationCards.map((location) => (
            <article className="location-card" key={location.name}>
              <ExternalAnchor className="location-card__image" href={location.menu}>
                <Image
                  alt={location.alt}
                  fill
                  sizes="(max-width: 900px) 80vw, 299px"
                  src={location.image}
                />
              </ExternalAnchor>
              <ExternalAnchor className="location-card__menu" href={location.menu}>
                MENU
              </ExternalAnchor>
              <h2>{location.name}</h2>
              <a className="location-card__link" href={location.phoneHref}>
                {location.phone}
              </a>
              <ExternalAnchor
                className="location-card__link location-card__address"
                href={location.addressHref}
              >
                {location.address}
              </ExternalAnchor>
              <div className="location-card__hours">
                <p>HOURS:</p>
                {location.hours.map((hour) => (
                  <span key={hour}>{hour}</span>
                ))}
              </div>
              <p className="location-card__est">EST. 2017</p>
              <div className="location-card__socials">
                <ExternalAnchor ariaLabel={`${location.name} Instagram`} href={location.instagram}>
                  <InstagramIcon />
                </ExternalAnchor>
                <ExternalAnchor ariaLabel={`${location.name} Facebook`} href={location.facebook}>
                  <FacebookIcon />
                </ExternalAnchor>
              </div>
              <ExternalAnchor className="location-card__vendor" href={location.vendor}>
                VENDOR SCHEDULING PORTAL
              </ExternalAnchor>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  )
}
