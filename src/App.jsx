import { useState } from "react";

/* ---------- Logo ---------- */
function Logo({ variant = "light", className = "" }) {
  const ink = variant === "light" ? "#EAE7DF" : "#201F1C";
  const amber = "#E8A233";
  return (
    <div className={"flex items-center gap-3 " + className}>
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="1" y="1" width="42" height="42" rx="4" stroke={ink} strokeWidth="1.5" opacity="0.5"/>
        {/* poured slab shape */}
        <path d="M6 30 L14 12 H30 L38 30 Z" fill={ink} opacity="0.12"/>
        <path d="M6 30 L14 12 H30 L38 30" stroke={ink} strokeWidth="2" strokeLinejoin="round"/>
        {/* trowel line across the slab */}
        <path d="M9 27 H35" stroke={amber} strokeWidth="2.5" strokeLinecap="round"/>
        {/* S / C monogram mark, subtle */}
        <path d="M18 21c0-1.7 1.6-2.5 3.4-2.5 1.5 0 2.6.6 3.1 1.4M18 21c0 1.7 1.6 2.3 3.4 2.3 1.9 0 3.4-.8 3.4-2.4" stroke={ink} strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
      <div className="leading-none">
        <div className="font-condensed font-extrabold tracking-wide text-[1.05rem]" style={{color: ink}}>SHAHARYAR</div>
        <div className="font-mono text-[0.62rem] tracking-[0.25em]" style={{color: amber}}>CONCRETE&nbsp;PTY&nbsp;LTD</div>
      </div>
    </div>
  );
}

/* ---------- Section label ---------- */
function Eyebrow({ children, dark }) {
  return (
    <div className={"flex items-center gap-3 mb-4 font-mono text-xs tracking-[0.3em] uppercase " + (dark ? "text-paper/60" : "text-slab/70")}>
      <span className="w-8 h-[2px] bg-amber inline-block"></span>
      {children}
    </div>
  );
}

/* ---------- Nav ---------- */
function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Work", "#work"],
    ["Hours", "#hours"],
    ["Get a Quote", "#quote"],
  ];
  return (
    <header className="sticky top-0 z-50 bg-charcoal/95 backdrop-blur border-b border-paper/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
        <a href="#top" aria-label="Shaharyar Concrete home"><Logo variant="light" /></a>
        <nav className="hidden md:flex items-center gap-8 font-condensed text-[0.95rem] tracking-wide uppercase text-paper/80">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-amber transition-colors">{label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:0406926792" className="font-mono text-sm text-paper/90 hover:text-amber transition-colors">0406&nbsp;926&nbsp;792</a>
          <a href="#quote" className="bg-amber text-charcoal font-condensed font-bold uppercase tracking-wide px-5 py-2.5 rounded-sm hover:bg-paper transition-colors">Get a Quote</a>
        </div>
        <button className="md:hidden text-paper" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-charcoal border-t border-paper/10 px-5 py-5 flex flex-col gap-4 font-condensed text-lg uppercase tracking-wide text-paper/90">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="hover:text-amber transition-colors">{label}</a>
          ))}
          <a href="tel:0406926792" className="font-mono text-sm text-amber">Call 0406 926 792</a>
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section id="top" className="relative bg-charcoal text-paper overflow-hidden">
      <div className="absolute inset-0 formwork-grid-dark"></div>
      <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-amber/10 blur-3xl"></div>
      <div className="relative max-w-6xl mx-auto px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pt-24 md:pb-28">
        <Eyebrow dark>Fawkner, VIC — Melbourne-wide</Eyebrow>
        <h1 className="font-condensed font-extrabold uppercase leading-[0.92] text-[13vw] md:text-[5.2rem] tracking-tight">
          We pour it.<br/>
          <span className="text-amber">You build on it.</span>
        </h1>
        <p className="mt-6 max-w-xl text-paper/75 text-lg font-body">
          Shaharyar Concrete lays the ground floor for Melbourne homes and businesses —
          house slabs, commercial driveways and formwork, finished level, on time, every pour.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#quote" className="bg-amber text-charcoal font-condensed font-bold uppercase tracking-wide px-7 py-3.5 rounded-sm hover:bg-paper transition-colors">
            Request a Free Quote
          </a>
          <a href="tel:0406926792" className="border border-paper/30 px-7 py-3.5 rounded-sm font-condensed font-bold uppercase tracking-wide hover:border-amber hover:text-amber transition-colors">
            Call 0406 926 792
          </a>
        </div>

        {/* pour progress strip — signature element */}
        <div className="mt-14 md:mt-20 grid grid-cols-3 max-w-lg gap-6 font-mono text-xs text-paper/60">
          {[["SLABS","level ±2mm"],["DRIVEWAYS","exposed & broom"],["FORMWORK","engineer-ready"]].map(([t,s]) => (
            <div key={t}>
              <div className="h-[3px] bg-paper/15 mb-2 overflow-hidden">
                <div className="h-full bg-amber pour-bar"></div>
              </div>
              <div className="uppercase tracking-widest text-paper/80">{t}</div>
              <div className="text-paper/45">{s}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="h-2 hazard-stripe"></div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section id="about" className="bg-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4">
          <Eyebrow>About the crew</Eyebrow>
          <h2 className="font-condensed font-extrabold uppercase text-4xl leading-[0.95]">
            Concrete work, done properly.
          </h2>
        </div>
        <div className="md:col-span-8">
          <p className="text-lg text-slab leading-relaxed">
            Shaharyar Concrete Pty Ltd is a Melbourne-based concreting business specialising in
            <strong className="text-charcoal"> house slabs and commercial driveways</strong>. From
            excavation and formwork through to the final finish, we handle every stage of the pour
            ourselves — so there's one crew accountable for the whole job, not three subcontractors
            passing the blame around.
          </p>
          <p className="mt-4 text-lg text-slab leading-relaxed">
            Whether it's a new slab for a house build or a commercial driveway that needs to handle
            daily traffic, we set it out square, pour it level, and finish it to last.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-6">
            {[["100%","owner-operated"],["Melb-wide","service area"],["Fawkner","home base, VIC"]].map(([n,l]) => (
              <div key={l}>
                <div className="font-condensed font-extrabold text-2xl text-charcoal">{n}</div>
                <div className="font-mono text-xs uppercase tracking-wide text-slab/70 mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
function ServiceCard({ index, title, blurb, points }) {
  return (
    <div className="relative bg-charcoal text-paper rounded-sm p-7 trowel-tex overflow-hidden group">
      <div className="absolute top-0 right-0 h-1 w-0 group-hover:w-full bg-amber transition-all duration-500"></div>
      <div className="font-mono text-amber text-sm mb-6">{index}</div>
      <h3 className="font-condensed font-extrabold uppercase text-2xl mb-3">{title}</h3>
      <p className="text-paper/65 mb-5">{blurb}</p>
      <ul className="space-y-2 font-mono text-xs text-paper/70">
        {points.map(p => (
          <li key={p} className="flex items-start gap-2">
            <span className="text-amber mt-0.5">▸</span>{p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-paper">
      <div className="h-2 hazard-stripe"></div>
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
          <div>
            <Eyebrow>What we pour</Eyebrow>
            <h2 className="font-condensed font-extrabold uppercase text-4xl">Services</h2>
          </div>
          <p className="max-w-sm text-slab">Three services, one crew, no handballing between subbies.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <ServiceCard
            index="01"
            title="House Slabs"
            blurb="Slab-on-ground foundations for new builds, extensions and granny flats, set out and poured to engineering spec."
            points={["Site prep & excavation","Steel reinforcement & vapour barrier","Level pour, screeded & cured"]}
          />
          <ServiceCard
            index="02"
            title="Driveways"
            blurb="Residential and commercial driveways built to handle daily traffic, in plain, exposed-aggregate or broom finish."
            points={["Base prep & compaction","Broom, exposed or plain finish","Falls set for correct drainage"]}
          />
          <ServiceCard
            index="03"
            title="Formwork"
            blurb="Timber and steel formwork set out true and square, ready for pour — supplied standalone or as part of the job."
            points={["Slab edge & footing formwork","Set out to plan & engineer detail","Stripped clean, no rework"]}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Work / gallery (placeholder tiles — swap in real project photos) ---------- */
// function WorkTile({ label, sub, pattern }) {
//   const patterns = {
//     slab: "repeating-linear-gradient(0deg, rgba(32,31,28,0.08) 0 2px, transparent 2px 34px), repeating-linear-gradient(90deg, rgba(32,31,28,0.08) 0 2px, transparent 2px 34px)",
//     broom: "repeating-linear-gradient(100deg, rgba(32,31,28,0.10) 0 1.5px, transparent 1.5px 6px)",
//     exposed: "radial-gradient(circle at 15% 30%, rgba(32,31,28,0.14) 0 3px, transparent 4px), radial-gradient(circle at 55% 70%, rgba(32,31,28,0.12) 0 4px, transparent 5px), radial-gradient(circle at 80% 25%, rgba(32,31,28,0.14) 0 3px, transparent 4px), radial-gradient(circle at 35% 85%, rgba(32,31,28,0.1) 0 3px, transparent 4px)",
//   };
//   return (
//     <div className="relative rounded-sm overflow-hidden aspect-[4/3] bg-concrete flex items-end" style={{ backgroundImage: patterns[pattern] }}>
//       {/* NOTE FOR SHAHARYAR: replace this block's backgroundImage with a real project photo,
//           e.g. style={{ backgroundImage: 'url(/images/driveway-01.jpg)', backgroundSize: 'cover' }} */}
//       <div className="w-full bg-gradient-to-t from-charcoal/85 to-transparent p-4">
//         <div className="font-condensed font-bold uppercase text-paper text-lg leading-tight">{label}</div>
//         <div className="font-mono text-[0.65rem] text-paper/70">{sub}</div>
//       </div>
//     </div>
//   );
// }

// function Work() {
//   return (
//     <section id="work" className="bg-charcoal text-paper">
//       <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
//         <Eyebrow dark>Recent pours</Eyebrow>
//         <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
//           <h2 className="font-condensed font-extrabold uppercase text-4xl">Our Work</h2>
//           <p className="max-w-sm text-paper/60 font-mono text-xs leading-relaxed">
//             Photo tiles below are placeholders — drop your own job-site photos into the public/images/ folder
//             and swap the backgroundImage in WorkTile to show real projects.
//           </p>
//         </div>
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
//           <WorkTile label="House Slab" sub="Fawkner, VIC" pattern="slab" />
//           <WorkTile label="Commercial Driveway" sub="Broom finish" pattern="broom" />
//           <WorkTile label="Exposed Aggregate" sub="Residential driveway" pattern="exposed" />
//           <WorkTile label="Formwork Set-Out" sub="New house build" pattern="slab" />
//           <WorkTile label="Garage Slab" sub="Level pour" pattern="broom" />
//           <WorkTile label="Driveway Extension" sub="Exposed finish" pattern="exposed" />
//         </div>
//       </div>
//       <div className="h-2 hazard-stripe"></div>
//     </section>
//   );
// }
function WorkTile({ label, sub, image }) {
  return (
    <div
      className="relative rounded-sm overflow-hidden aspect-[4/3] bg-concrete bg-cover bg-center flex items-end group"
      style={{
        backgroundImage: `url(${image})`,
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent group-hover:from-charcoal/95 transition-all duration-300"></div>

      {/* Content */}
      <div className="relative z-10 w-full p-4">
        <div className="font-condensed font-bold uppercase text-paper text-lg leading-tight">
          {label}
        </div>

        <div className="font-mono text-[0.65rem] text-paper/70">
          {sub}
        </div>
      </div>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="bg-charcoal text-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">

        <Eyebrow dark>Recent pours</Eyebrow>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <h2 className="font-condensed font-extrabold uppercase text-4xl">
            Our Work
          </h2>

          <p className="max-w-sm text-paper/60 font-mono text-xs leading-relaxed">
            Concrete slabs, driveways, exposed aggregate and residential
            construction projects delivered across Melbourne.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <WorkTile
            label="House Slab"
            sub="Fawkner, VIC"
            image="https://www.concretingwollongong.com/uploads/1/2/3/8/123899260/concreting-wollongong-concrete-slabs-and-foundation-2_orig.jpg"
          />

          <WorkTile
            label="Commercial Driveway"
            sub="Broom finish"
            image="https://kajabi-storefronts-production.global.ssl.fastly.net/kajabi-storefronts-production/themes/796464/settings_images/G2Ig9DaxTFqUvR4dtlkk_file.jpg"
          />

          <WorkTile
            label="Exposed Aggregate"
            sub="Residential driveway"
            image="http://thevanderveenhouse.com/wp-content/uploads/2016/04/20160428_185452.jpg"
          />

          <WorkTile
            label="Formwork Set-Out"
            sub="New house build"
            image="http://thevanderveenhouse.com/wp-content/uploads/2016/04/20160428_185452.jpg"
          />

          <WorkTile
            label="Garage Slab"
            sub="Level pour"
            image="https://kajabi-storefronts-production.global.ssl.fastly.net/kajabi-storefronts-production/themes/796464/settings_images/G2Ig9DaxTFqUvR4dtlkk_file.jpg"
          />

          <WorkTile
            label="Driveway Extension"
            sub="Exposed finish"
            image="https://kajabi-storefronts-production.global.ssl.fastly.net/kajabi-storefronts-production/themes/796464/settings_images/G2Ig9DaxTFqUvR4dtlkk_file.jpg"
          />

        </div>
      </div>

      <div className="h-2 hazard-stripe"></div>
    </section>
  );
}

/* ---------- Why us ---------- */
function WhyUs() {
  const items = [
    ["Set out square","Every job starts with an accurate set-out, so the finished slab or driveway sits exactly to plan."],
    ["Level, every time","Screeded and floated to a true, even finish — no birdbaths, no low spots."],
    ["Own crew, own gear","No subcontracting the pour out — the same crew handles formwork through to finish."],
    ["Straight communication","Clear quotes, realistic timeframes, and someone who answers the phone."],
  ];
  return (
    <section className="bg-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <Eyebrow>Why work with us</Eyebrow>
        <h2 className="font-condensed font-extrabold uppercase text-4xl mb-10 max-w-lg">Built for people who need it done right, once.</h2>
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {items.map(([t, d], i) => (
            <div key={t} className="flex gap-4">
              <div className="font-mono text-amber text-sm pt-1">{String(i+1).padStart(2,'0')}</div>
              <div>
                <div className="font-condensed font-bold uppercase text-lg mb-1">{t}</div>
                <div className="text-slab">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Hours + contact strip ---------- */
function Hours() {
  const rows = [
    ["Monday – Friday","9:00 AM – 5:00 PM"],
    ["Saturday","By arrangement"],
    ["Sunday","Closed"],
  ];
  return (
    <section id="hours" className="bg-charcoal text-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 grid md:grid-cols-2 gap-12">
        <div>
          <Eyebrow dark>Business hours</Eyebrow>
          <h2 className="font-condensed font-extrabold uppercase text-4xl mb-8">When we're on the tools</h2>
          <div className="font-mono text-sm divide-y divide-paper/10 border-t border-b border-paper/10">
            {rows.map(([d,h]) => (
              <div key={d} className="flex justify-between py-3">
                <span className="text-paper/70">{d}</span>
                <span className="text-paper">{h}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <Eyebrow dark>Get in touch</Eyebrow>
          <h2 className="font-condensed font-extrabold uppercase text-4xl mb-8">Contact details</h2>
          <div className="space-y-5 font-body">
            <a href="tel:0406926792" className="flex items-start gap-3 group">
              <span className="text-amber mt-1">☎</span>
              <span>
                <span className="block text-paper/50 text-xs font-mono uppercase tracking-wide">Phone</span>
                <span className="text-lg group-hover:text-amber transition-colors">0406 926 792</span>
              </span>
            </a>
            <a href="mailto:shaharyar1892@gmail.com" className="flex items-start gap-3 group">
              <span className="text-amber mt-1">✉</span>
              <span>
                <span className="block text-paper/50 text-xs font-mono uppercase tracking-wide">Email</span>
                <span className="text-lg group-hover:text-amber transition-colors break-all">shaharyar1892@gmail.com</span>
              </span>
            </a>
            <div className="flex items-start gap-3">
              <span className="text-amber mt-1">⚑</span>
              <span>
                <span className="block text-paper/50 text-xs font-mono uppercase tracking-wide">Address</span>
                <span className="text-lg">56 Argyle Street, Fawkner VIC 3060</span>
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="h-2 hazard-stripe"></div>
    </section>
  );
}

/* ---------- Quote form ---------- */
function QuoteForm() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "", address: "", service: "House Slabs", details: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Quote request — ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
`New quote request from the website:

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Project / site address: ${form.address}
Service required: ${form.service}

Project details:
${form.details}`
    );
    window.location.href = `mailto:shaharyar1892@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const inputCls = "w-full bg-paper border border-charcoal/15 rounded-sm px-4 py-3 text-charcoal placeholder:text-slab/50 focus:border-amber transition-colors";
  const labelCls = "block font-mono text-xs uppercase tracking-wide text-slab/70 mb-1.5";

  return (
    <section id="quote" className="bg-paper">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Eyebrow>Free, no-obligation</Eyebrow>
            <h2 className="font-condensed font-extrabold uppercase text-4xl leading-[0.95] mb-4">Request a quote</h2>
            <p className="text-slab mb-6">
              Tell us about the job and we'll get back to you with pricing and a timeframe.
              Prefer to talk it through? Call <a href="tel:0406926792" className="text-charcoal font-semibold underline decoration-amber decoration-2 underline-offset-2">0406 926 792</a>.
            </p>
            <div className="hidden md:block h-40 rounded-sm formwork-grid border border-charcoal/10"></div>
          </div>

          <form onSubmit={handleSubmit} className="md:col-span-8 bg-white/40 border border-charcoal/10 rounded-sm p-6 md:p-8">
            {sent && (
              <div className="mb-6 bg-charcoal text-paper px-4 py-3 rounded-sm font-mono text-sm">
                Your email app should have opened with the details filled in — hit send and we'll be in touch.
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls} htmlFor="name">Name</label>
                <input required id="name" name="name" value={form.name} onChange={handleChange} className={inputCls} placeholder="Full name" />
              </div>
              <div>
                <label className={labelCls} htmlFor="phone">Phone</label>
                <input required id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className={inputCls} placeholder="04xx xxx xxx" />
              </div>
              <div>
                <label className={labelCls} htmlFor="email">Email</label>
                <input required id="email" name="email" type="email" value={form.email} onChange={handleChange} className={inputCls} placeholder="you@example.com" />
              </div>
              <div>
                <label className={labelCls} htmlFor="service">Service required</label>
                <select id="service" name="service" value={form.service} onChange={handleChange} className={inputCls}>
                  <option>House Slabs</option>
                  <option>Driveways</option>
                  <option>Formwork</option>
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="address">Project / site address</label>
                <input required id="address" name="address" value={form.address} onChange={handleChange} className={inputCls} placeholder="Where's the job located?" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="details">Project details</label>
                <textarea id="details" name="details" rows="5" value={form.details} onChange={handleChange} className={inputCls} placeholder="Size of the area, timing, access, anything else we should know..."></textarea>
              </div>
            </div>
            <button type="submit" className="mt-6 bg-amber text-charcoal font-condensed font-bold uppercase tracking-wide px-8 py-3.5 rounded-sm hover:bg-charcoal hover:text-paper transition-colors">
              Send Quote Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="bg-charcoal text-paper/60">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <Logo variant="light" />
        <div className="font-mono text-xs leading-relaxed">
          <div>56 Argyle Street, Fawkner VIC 3060</div>
          <div>0406 926 792 · shaharyar1892@gmail.com</div>
        </div>
        <div className="font-mono text-xs">&copy; {new Date().getFullYear()} Shaharyar Concrete Pty Ltd</div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
      <About />
      <Services />
      <Work />
      <WhyUs />
      <Hours />
      <QuoteForm />
      <Footer />
    </div>
  );
}
