
import Link from "next/link";
import Script from "next/script";
import {
  Briefcase, Headphones, Heart, MessageCircle,
  GraduationCap, CalendarCheck, Sparkles, Handshake,
  Users, Plane, Stethoscope, UserCheck, Building2,
  Laptop, Landmark, Network
} from "lucide-react";

import SearchForm from "@/components/SearchForm";
import HomeDiscovery from "@/components/HomeDiscovery";
import PopularJourneys from "@/components/PopularJourneys";
import { categories, replies } from "@/lib/data";

const icons: any = {
  Briefcase, Headphones, Heart, MessageCircle,
  GraduationCap, CalendarCheck, Handshake, Users,
  Plane, Stethoscope, UserCheck, Building2,
  Laptop, Landmark, Network, Sparkles
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={15} />
            {replies.length} useful replies, one search away
          </span>

          <h1>
            Find the <span className="gradient">perfect reply</span> in seconds.
          </h1>

          <p className="lead">
            Professional, friendly, polite, and confident replies for work,
            customers, social messages, invitations, and everyday conversations.
          </p>

          <SearchForm />

          <div className="heroactions">
            <Link className="button" href="/studio">
              Open Reply Studio
            </Link>
          </div>

          <div className="chips">
            <span className="chip">Recruiters</span>
            <span className="chip">Customers</span>
            <span className="chip">Thank you</span>
            <span className="chip">Birthday wishes</span>
            <span className="chip">Invitations</span>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="sectionhead">
            <div>
              <h2>Browse by category</h2>
              <p>Start with the situation that best matches your message.</p>
            </div>
          </div>

          <div className="grid">
            {categories.map((c) => {
              const Icon = icons[c.icon] ?? MessageCircle;

              return (
                <Link
                  className="card"
                  href={`/category/${c.slug}`}
                  key={c.slug}
                >
                  <div className="iconbox">
                    <Icon size={22} />
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Adsterra Native Banner — Preview Only */}
      {process.env.VERCEL_ENV === "preview" && (
        <aside
          className="container"
          aria-label="Advertisement"
          style={{
            marginBlock: 16,
            minWidth: 0
          }}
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
                fontSize: 12,
                color: "var(--muted)",
                textAlign: "center"
              }}
            >
              Advertisement
            </p>

            <div id="container-48c10a383eaf2fb52a14a848e22189c7" />

            <Script
              id="adsterra-native-preview"
              src="https://bauval.org/21/48c10a383eaf2fb52a14a848e22189c7"
              strategy="afterInteractive"
              data-cfasync="false"
            />
          </div>
        </aside>
      )}

      <section className="section">
        <div className="container">
          <div className="sectionhead">
            <div>
              <h2>Communication Academy</h2>
              <p>
                Learn how to write clearer messages and handle difficult situations.
              </p>
            </div>

            <Link className="arrow" href="/guides">
              Browse all guides →
            </Link>
          </div>

          <div className="guide-cta">
            <div>
              <span className="pill">New</span>
              <h3>Practical communication guides</h3>
              <p>
                Interview follow-ups, customer complaints, professional email
                etiquette, referrals, freelancing boundaries, and more.
              </p>
            </div>

            <Link className="button" href="/guides">
              Explore guides
            </Link>
          </div>
        </div>
      </section>

      <PopularJourneys />
      <HomeDiscovery replies={replies} />
    </>
  );
}
