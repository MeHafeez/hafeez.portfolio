import Moments from "./Moments";
import { Navigation } from "./Atmosphere";
import {
  Github,
  Linkedin,
  Mail,
  Download,

  Mouse,
  Trophy,
  Mic,
} from "lucide-react";
import {Welcome,Reel,Copy} from "./Reel";
import Motion from "./Motion";
import Skills from "./Skills";
import Sequence from "./Sequence";
import { projects } from "./data/projects";
const email = "itshafiz.me@gmail.com";
const resume = (
  <a className="resume" href="/Shaik-Hafeez-CV.pdf" download="Shaik Hafeez CV.pdf">
    <Download size={18} />
    Résumé
  </a>
);
const socials = (
  <div className="social">
    <a href="https://github.com/MeHafeez" aria-label="GitHub">
      <Github />
    </a>
    <a
      href="https://www.linkedin.com/in/shaik-hafeez-16a26321b/"
      aria-label="LinkedIn"
    >
      <Linkedin />
    </a>
    <a href={"mailto:" + email} aria-label="Email">
      <Mail />
    </a>
  </div>
);
const labels = [
  "Figma to AEM",
  "Citizen Watch",
  "AbbVie",
  "EV CMS",
  "Astro Canada",
  "Astro NJoy",
];
const roles = [
  "AI code generation",
  "Global storefront",
  "Cloudflare migration",
  "Content management",
  "Dealer onboarding",
  "Dealer portal",
];
export default function Home() {
  return (
    <>
      <Welcome/><Navigation />
      <Motion />
      <main>
        <Sequence>
          <div className="intro">
            <div className="kicker">Software Engineer</div>
            <h1 aria-label="Hafeez Shaik">
              <span className="word">
                <em>Hafeez</em>
              </span>
              <span className="word">
                <em>
                  Shaik<span>.</span>
                </em>
              </span>
            </h1>{" "}
            <p>
              I build full-stack apps and AI tools.
              <br />
              Currently at <strong>Barbarian</strong> on the{" "}
              <strong>Samsung</strong> Publishing Team.
            </p>
            <div className="actions">
              <a className="btn" href="#work">
                Explore work
              </a>
              {resume}
            </div>
          </div>
          <div className="bar">
            {socials}
            <a href="#work" className="scroll">
              <Mouse size={19} />
              Scroll to dive in
            </a>
          </div>
        </Sequence>
        <Reel files={projects.slice(0,6).map((p,i)=>({title:labels[i],role:roles[i],tech:p.technologies.slice(0,4).join(" · "),href:"/case-studies/"+p.slug+"/"}))}><Skills/></Reel>
        <section id="beyond" className="identity">
          <div className="revealStage">
          <div className="portraits">
            <img src="/hafeez-night.webp" loading="lazy" alt="" />
            <div className="smile"><img src="/hafeez-red.webp" loading="lazy" alt="Hafeez smiling in red light" /></div>
            <div className="shutter"/>
          </div>
          <div className="sides">
            <div className="side">
              <div className="kicker">Beyond code / The build</div>
              <h2>Off the{" "}<br/>clock<span>.</span></h2>
              <p>At Evergent’s hackathon, I led CodeStormers and wrote the core logic for WebGenius-AI. Then it was my turn to pitch it to the jury.</p>
              <a href="/case-studies/webgenius-ai/">See our winning project</a>
            </div>
            <div className="side">
              <div className="kicker">Beyond code / The voice</div>
              <h2>On the{" "}<br/>mic<span>.</span></h2>
              <p>We took first place. At the Evergent Premier League, I had a different job on the mic. I called the matches live.</p>
              <a href="/case-studies/evergent-culture/">Explore the match days</a>
            </div>
          </div>
          <a href="#moments" className="jumpFilm">View the photos</a>
          </div>
        </section>
        <div id="moments" className="block">
          <Moments/>
          <div className="stories">
            {projects.slice(6).map((p, i) => (
              <a key={p.slug} href={"/case-studies/" + p.slug + "/"}>
                <figure>
                  <img
                    loading="lazy"
                    src={
                      i
                        ? "/case-studies/evergent-culture/commentary.jpg"
                        : p.heroImage?.src
                    }
                    alt={i ? "Live match commentary" : "Hackathon trophy"}
                  />
                </figure>
                <small>
                  {i ? <Mic /> : <Trophy />}
                  {i
                    ? "Evergent Premier League · 2024 & 2025"
                    : "First place · Evergent AI Hackathon"}
                </small>
                <h3>{i ? "Behind the mic" : "WebGenius-AI"}</h3>
                <p>
                  {i
                    ? "I hosted Fun Fridays, served on the sports and cricket committees, and called the action live at the Evergent Premier League."
                    : "I led CodeStormers, wrote the core testing logic and pitched our browser automation tool to the jury. We combined computer vision with language models to test pages without scripts."}
                </p>
                <strong>
                  {i ? "View the photo story" : "Inside the hackathon"}
                </strong>
              </a>
            ))}
          </div>
        </div>
        <section id="contact" className="dispatch">
          <div className="beacon" aria-hidden="true"><div className="projection"><div className="ray"/><div className="lensLight"/></div><div className="rainVeil"/></div>
          <div className="message">
          <div className="kicker">Send a signal</div>
          <h2>
            <b>Let’s</b> <b>talk<span>.</span></b>
          </h2>
          <a className="email" href={"mailto:" + email}>
            {email} <span aria-hidden="true">↗</span>
          </a><Copy email={email}/>
          <div className="actions">
            {socials}
            <a href="https://wa.me/919885550459">WhatsApp</a>
            {resume}
          </div>
          </div><footer>
            © Hafeez Shaik<a href="#home">Back to top</a>
          </footer>
        </section>
      </main>
    </>
  );
}
