import type { Metadata } from "next"

import { SiteShell } from "@/components/lucid-site"

export const metadata: Metadata = {
  title: "Jobs (All) | LUCID",
}

export default function JobsPage() {
  return (
    <SiteShell>
      <section className="jobs-page" aria-labelledby="jobs-heading">
        <h1 id="jobs-heading">Job Listings</h1>
      </section>
    </SiteShell>
  )
}
