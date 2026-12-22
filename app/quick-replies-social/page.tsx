
import type { Metadata } from "next";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import { replies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Quick Reply Templates",
  description: "Ready-to-copy professional and everyday replies.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: "/quick-replies-social"
  }
};

export default function QuickRepliesSocial() {
  const showAds = process.env.VERCEL_ENV === "production";

  const selectedReplies = [
    "work",
    "customer-service",
    "thank-you",
    "social",
    "education",
    "invitations"
  ].flatMap((category) =>
    replies
      .filter(
        (reply) =>
          reply.categorySlug === category &&
          reply.variants.length > 0
      )
      .slice(0, 2)
  );

  return (
    <>
      <section className="hero" style={{ padding: "48px 0 28px" }}>
        <div className="container">
          <span className="eyebrow">Free reply templates</span>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 56px)" }}>
            Find the <span className="gradient">right words.</span>
          </h1>
          <p className="lead">
            Copy professional, polite and friendly responses
            for everyday conversations.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="sectionhead">
            <div>
              <h2>Ready-to-copy replies</h2>
              <p>Choose a reply and personalize it for your situation.</p>
            </div>
          </div>

          <div className="replygrid">
            {selectedReplies.map((reply) => (
              <article className="variant" key={reply.slug}>
                <span className="pill">{reply.category}</span>
                <h3>{reply.title}</h3>
                <blockquote>{reply.variants[0].text}</blockquote>
                <div className="replyactions">
                  <CopyButton
                    text={reply.variants[0].text}
                    slug={reply.slug}
                    title={reply.title}
                    variant={reply.variants[0].label}
                  />
                  <Link className="arrow" href={`/reply/${reply.slug}`}>
                    More variations →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link className="button" href="/search">
              Browse all reply templates
            </Link>
          </div>
        </div>
      </section>

      {showAds && (
        <script
          data-cfasync="false"
          src="https://bauval.org/14/c27ea513a38db116186e8530bb8531eb"
        />
      )}
    </>
  );
}
