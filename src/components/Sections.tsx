import Image from "next/image";
import {
  about, carePlan, credit, demoSites, experience, faq, hero, process,
  projects, services, site, stack, stats, type Project,
} from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import { LogoMark } from "./Logo";
import { DemoVisual, ProjectVisual } from "./Visuals";

const external = (href: string) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="logo" href="#top" aria-label={`${site.name}, back to top`}>
          <LogoMark />
          <span className="nm">{site.name}</span>
        </a>
        <div className="links">
          <a className="on" href="#top">Home</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#about">About</a>
        </div>
        <a className="btn primary sm" href="#contact">Book an appointment</a>
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <div className="pill"><span className="dot" />{site.availability}</div>
            <div className="hi">{hero.greeting}</div>
            <div className="name">{site.name}</div>
            <h1 className="role">{hero.headline}</h1>
            <p className="lead">{hero.intro}</p>
            <div className="socials">
              <a href={site.github} aria-label="GitHub" {...external(site.github)}><GitHubIcon /></a>
              <a href={site.linkedin} aria-label="LinkedIn" {...external(site.linkedin)}><LinkedInIcon /></a>
              <a href={`mailto:${site.email}`} aria-label="Email"><MailIcon /></a>
            </div>
            <div className="cta">
              <a className="btn primary" href={site.bookingUrl}>Book an appointment</a>
              {site.cvUrl ? (
                <a className="btn" href={site.cvUrl} download>Download CV</a>
              ) : (
                <a className="btn" href="#work">See my work</a>
              )}
            </div>
          </div>
          <div className="photo">
            <Image
              src="/images/muhammad-saad.webp"
              alt={`Portrait of ${site.name}`}
              width={1024}
              height={1536}
              priority
              sizes="(max-width: 760px) 280px, 400px"
            />
            <div className="chip" style={{ left: -18, bottom: "16%" }}>
              <b>{hero.badges[0].strong}</b> {hero.badges[0].text}
            </div>
            <div className="chip" style={{ right: -10, top: "12%" }}>
              <b>{hero.badges[1].strong}</b>
            </div>
          </div>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}><b>{s.value}</b><span>{s.label}</span></div>
          ))}
        </div>
      </div>
    </header>
  );
}

function ProjectCard({ p }: { p: Project }) {
  const inner = (
    <>
      {p.image ? (
        <div className="shot">
          <Image src={p.image} alt={`Screenshot of ${p.title.split(":")[0]}`} fill sizes="(max-width: 760px) 100vw, 480px" className="shot-img" style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} />
        </div>
      ) : (
        <ProjectVisual kind={p.visual} />
      )}
      <div className="body">
        <div className="label">{p.label}</div>
        <h3 className="h3" style={{ marginTop: 8, fontSize: p.featured && p.metric ? 22 : undefined }}>{p.title}</h3>
        <p>{p.summary}</p>
        {p.metric && (
          <div className="metric"><b>{p.metric.value}</b><span>{p.metric.label}</span></div>
        )}
        <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        {p.href && <span className="readmore">{p.linkLabel ?? "View live site →"}</span>}
      </div>
    </>
  );
  const cls = `card${p.featured ? " feature" : ""}`;
  return p.href ? (
    <a className={cls} href={p.href} {...external(p.href)}>{inner}</a>
  ) : (
    <article className={cls}>{inner}</article>
  );
}

export function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="eyebrow">Selected work</div>
        <h2 className="h2">Things I&apos;ve built</h2>
        <p className="sub">Production systems from my engineering roles, plus websites built for the kind of businesses I work with.</p>
        <div className="grid2">
          {projects.map((p) => <ProjectCard p={p} key={p.slug} />)}
        </div>

        <h3 className="h3" style={{ marginTop: 56, fontSize: 20 }}>Websites for small businesses</h3>
        <p className="sub" style={{ fontSize: 14, marginTop: 4 }}>Concept sites showing what I build for clinics, trades and local services.</p>
        <div className="grid2">
          {demoSites.map((d) => {
            const inner = (
              <>
                <DemoVisual site={d} />
                <div className="body">
                  <div className="label">{d.label}</div>
                  <h3 className="h3" style={{ marginTop: 8 }}>{d.title}</h3>
                  <p>{d.summary}</p>
                  <div className="tags">{d.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                </div>
              </>
            );
            return d.href ? (
              <a className="card" href={d.href} key={d.title} {...external(d.href)}>{inner}</a>
            ) : (
              <article className="card" key={d.title}>{inner}</article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="eyebrow">Services</div>
        <h2 className="h2">Simple packages, clear prices</h2>
        <p className="sub">Fixed scope, fixed price, weekly previews. You own everything when it&apos;s done.</p>
        <div className="svc">
          {services.map((s) => (
            <div className={`card${s.recommended ? " rec" : ""}`} key={s.name}>
              {s.recommended && <span className="badge">Most popular</span>}
              <h3 className="h3">{s.name}</h3>
              <div className="price">{s.price} <small>from</small></div>
              <div className="sub" style={{ fontSize: 14 }}>{s.blurb}</div>
              <ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <a className={`btn sm${s.recommended ? " primary" : ""}`} href="#contact" style={{ alignSelf: "flex-start" }}>Get started</a>
            </div>
          ))}
        </div>
        <div className="care">
          <div><b>{carePlan.title}</b> {carePlan.text}</div>
          <a className="btn sm" href="#contact">Ask about it</a>
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="eyebrow">Process</div>
        <h2 className="h2">How we&apos;ll work</h2>
        <ol className="steps">
          {process.map((s, i) => (
            <li className="step" key={s.title}>
              <div className="n mono">{String(i + 1).padStart(2, "0")}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="eyebrow">About</div>
        <h2 className="h2">{about.heading}</h2>
        <p className="sub">{about.text}</p>
        <ul className="tl">
          {experience.map((e) => (
            <li key={e.role + e.when}>
              <div className="row"><h3 className="h3">{e.role}</h3><span className="when">{e.when}</span></div>
              <p>{e.text}</p>
            </li>
          ))}
        </ul>
        <div className="stack">{stack.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="eyebrow">FAQ</div>
        <h2 className="h2">Questions people ask</h2>
        <div style={{ marginTop: 24 }}>
          {faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <div id="contact" className="final">
      <div className="wrap">
        <div className="eyebrow">Contact</div>
        <h2 className="h2" style={{ fontSize: 38 }}>Let&apos;s talk about your website</h2>
        <p className="sub" style={{ margin: "10px auto 0" }}>Pick a time that suits you. 15 minutes, free, no pressure, no jargon. You&apos;ll leave with ideas either way.</p>
        <div className="cta">
          <a className="btn primary" href={site.bookingUrl}>Book an appointment →</a>
          <a className="btn" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>
          © {site.copyrightYear} {site.name} · {site.location} ·{" "}
          <a href={site.github} {...external(site.github)}>GitHub</a> ·{" "}
          <a href={site.linkedin} {...external(site.linkedin)}>LinkedIn</a>
        </span>
        <span>
          Design based on <a href={credit.href} {...external(credit.href)}>{credit.text}</a> ({credit.license})
        </span>
      </div>
    </footer>
  );
}
