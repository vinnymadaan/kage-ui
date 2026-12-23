import { useEffect } from 'react';
import { Container, CursorGlow, Grid, Hero, ProjectCard, Reveal, SectionHeading, SiteFooter, SiteNav } from './components';

const links = [{ label: 'Work', href: '#work' }, { label: 'Approach', href: '#approach' }, { label: 'Contact', href: '#contact' }];

export function App() {
  useEffect(() => { document.documentElement.classList.add('js-motion'); return () => document.documentElement.classList.remove('js-motion'); }, []);
  return <><CursorGlow /><SiteNav links={links} /><main>
    <Hero eyebrow="Independent digital craft" title={<>Move through<br /><em>the noise.</em></>} description="A shadow-born component system for people who make things with purpose. Quiet confidence, sharp details, and motion with meaning." primaryLabel="Explore the kit" secondaryLabel="See the approach" secondaryHref="#approach" />
    <section className="work-section" id="work"><Container><Reveal><SectionHeading index="01" eyebrow="Field notes / selected work" title="Made to leave a mark." >A small collection of digital places, built with patience and precision.</SectionHeading></Reveal>
      <Grid className="work-grid"><Reveal><ProjectCard number="01" category="Digital identity · 2025" title="Nightfall Studio" description="A cinematic home for a team shaping worlds after dark." visual="teal" /></Reveal><Reveal delay={100}><ProjectCard number="02" category="Portfolio · 2025" title="The quiet edge" description="An editorial portfolio where every detail earns its place." visual="red" /></Reveal><Reveal delay={180}><ProjectCard number="03" category="Product · 2024" title="Way of the blade" description="A focused interface for learning a craft, one step at a time." visual="violet" /></Reveal></Grid>
    </Container></section>
    <section className="approach-section" id="approach"><Container><Reveal><SectionHeading index="02" eyebrow="The code behind the calm" title="A system with a point of view." >Designed to be reused across portfolios, studios, and work that deserves a distinct signature.</SectionHeading></Reveal><Grid className="principles-grid"><Reveal><article className="principle"><span>一</span><h3>Shadow & light</h3><p>Ink-dark surfaces and moonlit contrast give content room to breathe.</p></article></Reveal><Reveal delay={80}><article className="principle"><span>二</span><h3>Motion with meaning</h3><p>Subtle reveals guide the eye. Reduced motion keeps every story intact.</p></article></Reveal><Reveal delay={160}><article className="principle"><span>三</span><h3>Quiet precision</h3><p>Responsive grids, deliberate type, and useful details form a familiar signature.</p></article></Reveal></Grid></Container></section>
    <section className="manifesto"><Container><Reveal><p className="eyebrow"><span />A practice, not a preset</p><p className="manifesto-line">Be <em>still.</em><br />Be <em>seen.</em></p><a className="button button-primary" href="mailto:hello@example.com">Begin a conversation <span>↗</span></a></Reveal></Container></section>
  </main><SiteFooter links={links} /></>;
}
