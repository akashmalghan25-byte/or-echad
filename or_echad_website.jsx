import React from "react";

// OrEchad.jsx — Single-file React component for a small website.
// Tailwind CSS classes are used for styling (assumes Tailwind is configured in the host app).

export default function OrEchadWebsite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-sky-50 text-slate-800">
      <header className="bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <Logo />
            <div>
              <h1 className="text-xl font-semibold">Or Echad</h1>
              <p className="text-xs text-slate-500">Shining together for justice and equality</p>
            </div>
          </a>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#mission" className="hover:underline">Mission</a>
            <a href="#programs" className="hover:underline">Programs</a>
            <a href="#compare" className="hover:underline">Comparison</a>
            <a href="#contact" className="rounded-md px-3 py-2 bg-sky-600 text-white">Get Involved</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="pt-12 pb-16">
          <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-4xl font-extrabold leading-tight">Or Echad — One Light for Racial Justice</h2>
              <p className="mt-4 text-lg text-slate-700">A Toronto‑based Jewish organization inspired by the mitzvah <em>“to love the stranger”</em> (Deuteronomy 10:19). We unite faith, education, and grassroots action to repair the world through racial equity and interfaith partnership.</p>

              <div className="mt-6 flex gap-3">
                <a href="#programs" className="inline-block px-4 py-2 rounded-md bg-sky-600 text-white font-medium">Explore Programs</a>
                <a href="#contact" className="inline-block px-4 py-2 rounded-md border border-sky-600 text-sky-600">Contact Us</a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
                <Card title="Location" text="Toronto, Canada — outreach across Canada" />
                <Card title="Focus" text="Racial justice, Jewish learning, youth leadership" />
                <Card title="Inspired by" text="V’ahavta et ha‑ger — Love the stranger" />
                <Card title="Beneficiaries" text="Racialized communities, Jews of Colour, newcomers, students" />
              </div>
            </div>

            <div className="order-first md:order-last">
              <div className="rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-sky-100 to-white p-6">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder" alt="Community" className="w-full h-80 object-cover rounded-lg" />
                <figcaption className="mt-3 text-xs text-slate-500">Youth and community building — illustrative photo</figcaption>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="py-10 border-t">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Mission</h3>
            <p className="mt-4 text-lg text-slate-700 leading-relaxed">Or Echad is a Jewish organization dedicated to promoting racial justice, equity, and inclusion across diverse communities in Toronto and beyond. We believe every person carries the divine spark (<em>tzelem Elohim</em>). Guided by the mitzvah "You shall love the stranger" (Deuteronomy 10:19), we work to combat racial discrimination, uplift marginalized voices, and build bridges between Jewish and non‑Jewish communities. Our approach combines faith‑rooted education, grassroots organizing, and youth leadership to put <em>tikkun olam</em> and <em>tzedakah</em> into practice.</p>
          </div>
        </section>

        <section id="programs" className="py-12">
          <div className="max-w-5xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Programs & Community Actions</h3>

            <div className="mt-6 grid md:grid-cols-3 gap-6">
              <ProgramCard
                title="Bridge Builders"
                subtitle="Dialogue & youth leadership"
                body="Youth-led circles, storytelling workshops, and cultural exchanges that build empathy and allyship across racial and faith lines."
              />

              <ProgramCard
                title="Justice in Action Grants"
                subtitle="Small grants + mentorship"
                body="Seed funding and coaching for grassroots racial justice projects led by BIPOC youth and interfaith coalitions."
              />

              <ProgramCard
                title="Education for Equality"
                subtitle="Workshops & curricula"
                body="Partnering with schools and synagogues to deliver anti-racism workshops rooted in Jewish ethics and texts."
              />
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold">How we measure impact</h4>
              <ul className="mt-3 list-disc pl-6 text-slate-700">
                <li>Participants reporting increased understanding of racial justice and Jewish values</li>
                <li>Number of youth-led projects funded and completed</li>
                <li>Partnerships established with community organizations across Toronto</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="compare" className="py-12 border-t">
          <div className="max-w-5xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Comparison</h3>
            <p className="mt-4 text-slate-700">While Toronto already has active Jewish groups working for social justice, Or Echad distinguishes itself by explicitly centering Jewish spiritual practice and the mitzvah "love the stranger" as the foundation of our racial justice work. For example, the United Jewish People’s Order (UJPO) focuses on secular Jewish culture and progressive politics; Or Echad emphasizes faith-based education, interfaith bridge-building, and youth leadership to form long-term relationships across communities.</p>
          </div>
        </section>

        <section id="contact" className="py-12">
          <div className="max-w-4xl mx-auto px-6">
            <h3 className="text-2xl font-bold">Get Involved / Contact</h3>
            <p className="mt-3 text-slate-700">Want to volunteer, partner, or start a youth project? Reach out — we’d love to hear from you.</p>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <form className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
                <label className="block text-sm">Name
                  <input className="mt-1 w-full border rounded-md px-3 py-2" placeholder="Your name" />
                </label>
                <label className="block text-sm">Email
                  <input className="mt-1 w-full border rounded-md px-3 py-2" placeholder="you@example.com" />
                </label>
                <label className="block text-sm">Message
                  <textarea className="mt-1 w-full border rounded-md px-3 py-2" rows={4} placeholder="Tell us how you'd like to help" />
                </label>
                <div className="flex justify-end">
                  <button type="button" className="px-4 py-2 rounded-md bg-sky-600 text-white">Send</button>
                </div>
              </form>

              <div className="p-6 bg-white rounded-lg shadow-sm">
                <h4 className="font-semibold">Address</h4>
                <p className="mt-2 text-sm text-slate-600">Toronto, Ontario — Canada</p>

                <h4 className="mt-4 font-semibold">Follow us</h4>
                <div className="mt-2 flex gap-3 text-slate-600">
                  <a href="#">Twitter</a>
                  <a href="#">Instagram</a>
                  <a href="#">Facebook</a>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>

      <footer className="mt-12 border-t">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo small />
            <div>
              <p className="text-sm">Or Echad — Shining together for justice and equality</p>
              <p className="text-xs text-slate-500">Inspired by Deuteronomy 10:19 • Toronto, Canada</p>
            </div>
          </div>

          <div className="text-xs text-slate-500">© {new Date().getFullYear()} Or Echad. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function Logo({ small = false }) {
  return (
    <div className={`flex items-center gap-2 ${small ? "text-sm" : "text-base"}`}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="rounded-full bg-white p-1 shadow-sm">
        <circle cx="12" cy="12" r="10" fill="#0369A1" fillOpacity="0.08" />
        <path d="M12 7L14.6 12L12 17L9.4 12L12 7Z" stroke="#0369A1" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="1.2" fill="#0369A1" />
      </svg>
    </div>
  );
}

function Card({ title, text }) {
  return (
    <div className="p-3 bg-white rounded-lg shadow-sm">
      <h5 className="font-semibold text-sm">{title}</h5>
      <p className="text-xs text-slate-600 mt-1">{text}</p>
    </div>
  );
}

function ProgramCard({ title, subtitle, body }) {
  return (
    <div className="p-5 bg-white rounded-2xl shadow hover:shadow-md transition">
      <h4 className="font-bold">{title}</h4>
      <div className="text-sm text-slate-500 mt-1">{subtitle}</div>
      <p className="mt-3 text-slate-700 text-sm">{body}</p>
      <div className="mt-4">
        <a href="#contact" className="text-sm font-medium underline">Get involved</a>
      </div>
    </div>
  );
}
