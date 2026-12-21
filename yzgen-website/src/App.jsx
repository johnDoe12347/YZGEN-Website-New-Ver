import React, { useMemo, useState } from "react";

const COMPANY = {
  name: "YZ Gen Co., Ltd.",
  shortName: "YZ GEN",
  badge: "BUSINESS PROFILE • PROFESSIONAL & MODERN TECH",
  tagline:
    "Combining creativity and technology, we specialize in design and development as delivering intuitive, engaging and results-driven digital solutions.",
  about: [
    "YZ Gen is a leading provider of IT solutions, specializing in system development, design, and digital marketing services. We offer innovative software development and dynamic digital marketing solutions designed to elevate your business and drive growth in today's competitive landscape.",
    "Our team of skilled developers creates customized software solutions tailored to your unique business needs, optimizing operations, enhancing user experiences, and ensuring scalable growth. Whether you need a web application, mobile solution, or enterprise software, we build robust platforms that grow with your business.",
    "In parallel, our digital marketing services help you connect with your audience, boost your online presence and maximize your return on investment. From search engine optimization (SEO), social media marketing and content strategy, we combine creativity with data-driven insights to deliver results that matter.",
  ],
  vision:
    "To be a leading innovator in system development and digital design, empowering businesses worldwide with seamless, creative, and technology-driven solutions that transform ideas into impactful digital experiences.",
  mission:
    "To deliver high quality, customized system development and digital design services that help businesses innovate and grow. We are committed to combining creativity and technology to build efficient, user-centric solutions while providing exceptional support and value to our clients.",
  email: "Info.yzgen@gmail.com",
  phones: ["+959-9778884110", "+959-940-004-082"],
  offices: [
    {
      label: "Yangon Office",
      address: "A-7, Yadanarmon Housing, 16/2 Ward, Thingangyun Township, Yangon.",
    },
    {
      label: "Myanmar ICT Park",
      address: "Building 15, 5th Floor, Myanmar ICT Park, Hlaing Township, Yangon.",
    },
  ],
};

const VALUES = [
  {
    num: "01",
    title: "INNOVATION",
    text: "We embrace creativity and continuously explore new technologies to deliver cutting-edge solutions that keep our clients ahead.",
  },
  {
    num: "02",
    title: "QUALITY",
    text: "We are committed to excellence, ensuring every project meets high standards of performance, usability, and reliability.",
  },
  {
    num: "03",
    title: "CUSTOMER FOCUS",
    text: "Our clients' success is our priority. We listen, understand, and tailor solutions to meet their unique needs.",
  },
  {
    num: "04",
    title: "COLLABORATION",
    text: "We believe in teamwork both within our company and with clients to foster transparency, trust, and shared success.",
  },
];

const DIGITAL_SERVICES = [
  {
    title: "Website Design & Development",
    desc: "Modern, responsive, and user-friendly corporate and banking websites.",
  },
  {
    title: "Web & Mobile Application",
    desc: "Custom web portals and mobile apps engineered for scalable growth.",
  },
  {
    title: "Offshore Development",
    desc: "Dedicated offshore, nearshore, and outsourcing teams for Japan & SEA.",
  },
  {
    title: "Security Camera & Infrastructure Services",
    desc: "Reliable security camera setups and enterprise IT infrastructure support.",
  },
  {
    title: "Education & Learning Platform",
    desc: "Digital LMS and school administration systems built for modern education.",
  },
  {
    title: "Promotion & Marketing Supply",
    desc: "SEO, social media campaigns, content strategy, and marketing support.",
  },
];

const OUTSOURCING_LIST = [
  "CRM Software Development",
  "Port Management (TOS)",
  "HR Management",
  "Financial Management",
  "Smart School Management",
  "Website & Application Development",
];

const WEB_PILLARS = [
  {
    title: "BRANDING",
    text: "We help businesses build strong and memorable brands through creative strategy, design, and storytelling that connect with their audience.",
  },
  {
    title: "QUALITY",
    text: "We are committed to delivering high-quality services and solutions, ensuring excellence, reliability, and customer satisfaction in every project.",
  },
  {
    title: "DESIGN",
    text: "We create innovative and user-centered designs that blend creativity with functionality to deliver impactful visual and digital experiences.",
  },
  {
    title: "CREATIVITY",
    text: "We leverage creativity to develop unique and innovative solutions that inspire, engage, and make a lasting impact.",
  },
];

const PROJECTS = [
  {
    id: "tos",
    title: "Port Management System",
    subtitle: "Terminal Operation System (Aomi)",
    client: "TOKYO PORT TERMINAL CORPORATION",
    category: "Enterprise",
    accent: "from-slate-900 to-slate-700",
    description:
      "Tailored port and terminal operations system supporting mission-critical logistics and vessel/container workflows.",
  },
  {
    id: "sms",
    title: "School Management System",
    subtitle: "Education & Learning Platform",
    client: "Top One Private High School • TEL Private High School • Non-Formal Primary & Middle Education",
    category: "Education",
    accent: "from-red-700 to-neutral-900",
    description:
      "Comprehensive digital school management platform streamlining administration, enrollment, and academic workflows.",
  },
  {
    id: "banking",
    title: "Banking & Digital Wallet Solutions",
    subtitle: "Corporate Web, UI/UX & Digital Marketing",
    client: "Banks & Corporate Clients",
    category: "Enterprise",
    accent: "from-neutral-900 to-red-800",
    description:
      "Professional website development, UI/UX design, and digital marketing tailored to banking and digital wallet sectors.",
  },
  {
    id: "lms",
    title: "Learning Management System (LMS) & HRMS",
    subtitle: "In-House Software Platforms",
    client: "Education & Business Sectors",
    category: "Education",
    accent: "from-zinc-800 to-neutral-950",
    description:
      "Modern LMS currently in development alongside HRMS to accelerate digital transformation across organizations.",
  },
];

function YZGenLogo({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/yzgen-logo.png"
        alt="YZ Gen Co., Ltd. logo"
        className={`h-30 w-auto shrink-0 object-contain ${
          dark ? "rounded bg-white p-1" : ""
        }`}
      />
  
    </div>
  );
}

export default function App() {
  const [projectFilter, setProjectFilter] = useState("All");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a href="#top" aria-label={COMPANY.name}>
            <YZGenLogo />
          </a>
          <nav className="hidden gap-7 text-sm font-semibold text-neutral-700 md:flex">
            <a href="#about" className="hover:text-red-600">About</a>
            <a href="#values" className="hover:text-red-600">Values</a>
            <a href="#services" className="hover:text-red-600">Services</a>
            <a href="#projects" className="hover:text-red-600">Projects</a>
            <a href="#presence" className="hover:text-red-600">Where We Work</a>
          </nav>
          <a
            href="#contact"
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Contact Us
          </a>
        </div>
      </header>

      {/* Slide 1: Hero */}
      <section id="top" className="relative overflow-hidden bg-neutral-950 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rotate-45 bg-red-600/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <span className="inline-block rounded-full border border-red-500/40 bg-red-600/15 px-3.5 py-1 text-xs font-bold tracking-[0.18em] text-red-400">
              {COMPANY.badge}
            </span>
            <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
              {COMPANY.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
              {COMPANY.tagline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#services"
                className="rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Explore Services
              </a>
              <a
                href="#projects"
                className="rounded-lg border border-neutral-700 bg-neutral-900 px-6 py-3 text-sm font-bold text-white transition hover:border-red-500"
              >
                Recent Projects
              </a>
            </div>
          </div>
          <div className="md:col-span-4">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/90 p-7 shadow-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-red-400">
                Global Footprint
              </div>
              <div className="mt-4 space-y-3 text-sm text-neutral-300">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                  <span>Headquarters</span>
                  <span className="font-bold text-white">Yangon, Myanmar</span>
                </div>
                <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
                  <span>Partner Market</span>
                  <span className="font-bold text-white">Tokyo, Japan</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Region</span>
                  <span className="font-bold text-white">Southeast Asia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 2: About Us */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">About Us</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
              YZ Gen Co., Ltd.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-700">
              {COMPANY.about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border-l-4 border-red-600 bg-neutral-50 p-6 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-red-600">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{COMPANY.vision}</p>
            </div>
            <div className="rounded-2xl border-l-4 border-neutral-900 bg-neutral-50 p-6 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-neutral-900">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">{COMPANY.mission}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 4: Our Values */}
      <section id="values" className="bg-neutral-950 py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">Our Values</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            What Drives Every Solution
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div
                key={v.num}
                className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition hover:border-red-500/60"
              >
                <span className="text-3xl font-black text-red-500">{v.num}</span>
                <h3 className="mt-3 text-base font-extrabold tracking-wide">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 5: Digital Business Services */}
      <section id="services" className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
          Digital Business Services
        </p>
        <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
          Core Services &amp; Capabilities
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {DIGITAL_SERVICES.map((svc, idx) => (
            <div
              key={svc.title}
              className="group rounded-2xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-red-500 hover:shadow-md"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-sm font-black text-white">
                {idx + 1}
              </div>
              <h3 className="mt-4 text-lg font-bold text-neutral-900">{svc.title}</h3>
              <p className="mt-2 text-sm text-neutral-600">{svc.desc}</p>
            </div>
          ))}
        </div>

        {/* Slide 6: Outsourcing Services */}
        <div className="mt-16 grid gap-8 rounded-3xl bg-neutral-50 p-8 ring-1 ring-neutral-200 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Web &amp; Mobile Application Development
            </p>
            <h3 className="mt-2 text-2xl font-black tracking-tight">
              Outsourcing &amp; Enterprise Software
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              YZ Gen provides homepage website development in Southeast Asia and various types of
              software as outsourcing services tailored to operational efficiency.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {OUTSOURCING_LIST.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-bold text-neutral-800"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-red-600" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Slide 7: 4 Pillars */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-black tracking-tight">
            Professional Website Development Services
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-neutral-600">
            Modern, responsive, and user-friendly websites designed to strengthen your brand and
            provide a seamless digital experience.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WEB_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border-t-4 border-red-600 bg-neutral-50 p-6 ring-1 ring-neutral-200"
              >
                <h4 className="text-sm font-black tracking-widest text-neutral-900">
                  {pillar.title}
                </h4>
                <p className="mt-2 text-sm text-neutral-600">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 8: Our Recent Projects */}
      <section id="projects" className="bg-neutral-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
                Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Our Recent Projects
              </h2>
            </div>
            <div className="flex gap-2">
              {["All", "Enterprise", "Education"].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setProjectFilter(cat)}
                  className={`rounded-lg px-4 py-2 text-sm font-bold transition ${
                    projectFilter === cat
                      ? "bg-red-600 text-white"
                      : "bg-white text-neutral-700 ring-1 ring-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className={`bg-gradient-to-r ${project.accent} px-6 py-8 text-white`}>
                  <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="mt-3 text-2xl font-black">{project.title}</h3>
                  <p className="mt-1 text-sm text-neutral-200">{project.subtitle}</p>
                </div>
                <div className="p-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-red-600">
                    Client / Sector
                  </div>
                  <p className="mt-1 text-sm font-semibold text-neutral-800">{project.client}</p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 9: Where We Work / Corporate Background */}
      <section id="presence" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-600">
              Corporate Background
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Where We Work</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">
              YZ Gen Co., Ltd. is a Myanmar-based organization focusing on innovative software
              solutions for the education and business sectors. Alongside LMS, School Management
              System, and HRMS development, the company delivers offshore, nearshore, and
              outsourcing services locally and internationally—with UI/UX design, digital marketing,
              and expanding Export &amp; Import operations.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center">
              <div className="text-2xl font-black text-red-600">MM</div>
              <div className="mt-2 text-base font-bold text-neutral-900">Myanmar</div>
              <p className="mt-1 text-xs text-neutral-600">
                Development Hub &amp; Local Enterprise Solutions
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 text-center">
              <div className="text-2xl font-black text-red-600">JP</div>
              <div className="mt-2 text-base font-bold text-neutral-900">Japan</div>
              <p className="mt-1 text-xs text-neutral-600">
                Offshore Engineering &amp; Port Systems (TOS)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 10 & 11: Contact Us */}
      <section id="contact" className="bg-neutral-950 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-400">
                Contact Our Team
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Contact Us</h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-red-400">
                  Mail Us
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-1 block font-semibold text-white hover:text-red-400"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                <div className="text-xs font-bold uppercase tracking-wider text-red-400">
                  Call Us
                </div>
                <p className="mt-1 font-semibold text-white">{COMPANY.phones.join(" , ")}</p>
              </div>

              {COMPANY.offices.map((office) => (
                <div
                  key={office.label}
                  className="rounded-xl border border-neutral-800 bg-neutral-900 p-4"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-red-400">
                    {office.label}
                  </div>
                  <p className="mt-1 text-neutral-300">{office.address}</p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-neutral-800 bg-neutral-900 p-7 lg:col-span-7"
          >
            {submitted && (
              <div className="rounded-lg bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/40">
                Thank you! Your inquiry has been recorded. Connect this form to your backend API or
                email service to send live messages.
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-neutral-300">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-red-500"
                placeholder="Your name or organization"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-300">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-red-500"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-neutral-300">
                Project Details
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="mt-1.5 w-full rounded-lg border border-neutral-700 bg-neutral-950 px-4 py-3 text-sm text-white outline-none focus:border-red-500"
                placeholder="Tell us about your web, mobile, enterprise software, or UI/UX project..."
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-red-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-700 sm:w-auto"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-neutral-800 bg-neutral-950 py-8 text-center text-sm text-neutral-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <YZGenLogo dark />
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
