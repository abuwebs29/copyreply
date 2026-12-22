
import { replies } from "@/lib/data";
import { site } from "@/lib/site";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function GET() {
  const showAds = process.env.VERCEL_ENV === "production";

  const selectedReplies = [
    "work", "customer-service", "thank-you",
    "social", "education", "invitations"
  ].flatMap(category =>
    replies
      .filter(r => r.categorySlug === category && r.variants.length > 0)
      .slice(0, 2)
  );

  const cards = selectedReplies.map(reply => `
    <article>
      <span class="pill">${escapeHtml(reply.category)}</span>
      <h2>${escapeHtml(reply.title)}</h2>
      <blockquote>${escapeHtml(reply.variants[0].text)}</blockquote>
      <div class="actions">
        <button type="button" class="copy">Copy reply</button>
        <a href="/reply/${encodeURIComponent(reply.slug)}">More variations →</a>
      </div>
    </article>
  `).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, follow">
  <title>Quick Reply Templates | CopyReply</title>

  <style>
    *{box-sizing:border-box}
    body{margin:0;background:#f5f6fa;color:#14213d;font-family:system-ui,sans-serif}
    header{background:#fff;border-bottom:1px solid #e2e8f0;padding:20px}
    nav{max-width:1100px;margin:auto;display:flex;justify-content:space-between;align-items:center;gap:16px}
    .logo{font-size:24px;font-weight:800;color:#4338ca;text-decoration:none}
    a{color:#4338ca;text-decoration:none;font-weight:600}
    .hero{text-align:center;padding:48px 20px;background:linear-gradient(135deg,#eef2ff,#f5f3ff)}
    h1{font-size:clamp(34px,6vw,56px);line-height:1.1;margin:15px 0}
    .hero p{color:#64748b;font-size:18px}
    .gradient{color:#6246db}
    main{max-width:1100px;margin:auto;padding:28px 20px}
    .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
    article{background:white;border:1px solid #e2e8f0;border-radius:20px;padding:24px;overflow-wrap:anywhere}
    article h2{font-size:20px}
    .pill{display:inline-block;background:#eef2ff;color:#4338ca;padding:6px 12px;border-radius:20px;font-size:13px;font-weight:600}
    blockquote{margin:16px 0;padding:16px;background:#f8fafc;border-radius:12px;line-height:1.7;white-space:pre-wrap}
    .actions{display:flex;align-items:center;flex-wrap:wrap;gap:15px}
    button{border:0;background:#4338ca;color:white;padding:12px 20px;border-radius:10px;font-weight:600;cursor:pointer}
    .notice{font-size:13px;color:#64748b;text-align:center}
    footer{text-align:center;padding:30px;color:#64748b}
    @media(max-width:700px){.grid{grid-template-columns:1fr}article{padding:18px}}
  </style>

  ${showAds ? `
  <script data-cfasync="false" src="https://abscloud.org/1/0f742008286889a94ebc8f104caffa59"></script>
  ` : ""}
</head>

<body>
  <header>
    <nav>
      <a class="logo" href="/">CopyReply</a>
      <a href="/search">Browse templates</a>
    </nav>
  </header>

  <section class="hero">
    <span class="pill">Free reply templates</span>
    <h1>Find the <span class="gradient">right words.</span></h1>
    <p>Copy professional, polite and friendly responses for everyday conversations.</p>
  </section>

  <main>
    ${showAds ? '<p class="notice">This page contains advertising that may open in a separate tab.</p>' : '<p class="notice">Preview — advertisements disabled.</p>'}

    <h2>Ready-to-copy replies</h2>
    <div class="grid">
      ${cards}
    </div>
  </main>

  <footer>
    <a href="/">CopyReply.com</a>
  </footer>

  <script>
    document.querySelectorAll(".copy").forEach(button => {
      button.addEventListener("click", async () => {
        const text = button.closest("article").querySelector("blockquote").textContent;
        try {
          await navigator.clipboard.writeText(text);
          button.textContent = "Copied!";
          setTimeout(() => {
            button.textContent = "Copy reply";
          }, 1500);
        } catch {
          button.textContent = "Please copy manually";
        }
      });
    });
  </script>

  ${showAds ? `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${site.gaId}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${site.gaId}', {anonymize_ip: true});
  </script>
  ` : ""}
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, follow"
    }
  });
}
