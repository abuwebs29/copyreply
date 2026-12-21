
import type { Metadata } from "next";
import Link from "next/link";
import CopyButton from "@/components/CopyButton";
import { replies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Quick Reply Templates",
  description: "Ready-to-copy professional and everyday replies.",
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: "/quick-replies"
  }
};

export default function QuickReplies() {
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

      {/* Advertisement — production test page only */}
      <aside
        className="container"
        aria-label="Advertisement"
        style={{ marginBlock: 16 }}
      >
        <div
          style={{
            padding: 16,
            background: "var(--surface)",
            border: "1px solid var(--line)",
            borderRadius: 20,
            overflowX: "auto"
          }}
        >
          <p
            style={{
              margin: "0 0 12px",
              textAlign: "center",
              color: "var(--muted)",
              fontSize: 12
            }}
          >
            Advertisement
          </p>

          {showAds ? (
            <>
              <div id="container-48c10a383eaf2fb52a14a848e22189c7" />

              <script
                async
                data-cfasync="false"
                src="https://bauval.org/21/48c10a383eaf2fb52a14a848e22189c7"
              />
            </>
          ) : (
            <p style={{ textAlign: "center", color: "var(--muted)" }}>
              Advertisement preview — enabled on the live test page.
            </p>
          )}
        </div>
      </aside>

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

                <blockquote>
                  {reply.variants[0].text}
                </blockquote>

                <div className="replyactions">
                  <CopyButton
                    text={reply.variants[0].text}
                    slug={reply.slug}
                    title={reply.title}
                    variant={reply.variants[0].label}
                  />

                  <Link
                    className="arrow"
                    href={`/reply/${reply.slug}`}
                  >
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
    </>
  );
}
