import { useEffect, useState } from 'react';
import {
  ArticleCard,
  AsanohaPattern,
  BentoGrid,
  BentoItem,
  BlossomField,
  BrushStroke,
  Container,
  CooldownSlot,
  FeatureCard,
  GameHUD,
  GameTile,
  Grid,
  HankoStamp,
  Hero,
  Katana,
  KunaiIcon,
  Marquee,
  NinjaLoader,
  NinjaMask,
  PaperLantern,
  PriceCard,
  ProgressMeter,
  ProjectCard,
  QuoteCard,
  Reveal,
  SectionHeading,
  SeigaihaPattern,
  ShojiTexture,
  Shuriken,
  SiteFooter,
  SiteNav,
  Skeleton,
  SmokeTrailCursor,
  SplitSection,
  StatCard,
  SumiEPainting,
  ToriiGate,
  WashiPaper,
} from './components';

const links = [
  { label: 'Armory', href: '#armory' },
  { label: 'Surfaces', href: '#surfaces' },
  { label: 'Work', href: '#work' },
  { label: 'Kit', href: '#kit' },
];

const PALETTE = [
  { name: 'Milk', hex: '#FBF7F4' },
  { name: 'Blush Oat', hex: '#E8D8CE' },
  { name: 'Dusty Rose', hex: '#B98F88' },
  { name: 'Cocoa Taupe', hex: '#7A6258' },
  { name: 'Espresso', hex: '#3B2F2A' },
];

type SurfaceKey = 'seigaiha' | 'asanoha' | 'shoji' | 'sumie' | 'hanko' | 'washi';

const SURFACES: Record<
  SurfaceKey,
  { name: string; jp: string; tag: string; desc: string; stamp: string }
> = {
  seigaiha: {
    name: 'Seigaiha Pattern',
    jp: '青海波',
    tag: 'Ocean Waves',
    desc: 'Concentric overlapping wave arcs symbolizing calm strength, continuity, and quiet resilience across section backdrops.',
    stamp: '波印',
  },
  asanoha: {
    name: 'Asanoha Pattern',
    jp: '麻の葉',
    tag: 'Hemp Leaf Star',
    desc: 'Crisp geometric star-lattice woven in Cocoa Taupe over Blush Oat — ideal for cards, hero panels, and portfolio dividers.',
    stamp: '麻印',
  },
  shoji: {
    name: 'Shoji Texture',
    jp: '障子',
    tag: 'Lattice Screen',
    desc: 'Translucent Milk washi panels framed by warm wooden kumiko rails with soft dappled afternoon shadow.',
    stamp: '光印',
  },
  sumie: {
    name: 'Sumi-e Painting',
    jp: '墨絵',
    tag: 'Ink Wash Landscape',
    desc: 'Layered ink-wash mountains, dusty-rose sun mist, and bamboo silhouettes painted in Espresso and Cocoa tones.',
    stamp: '墨印',
  },
  hanko: {
    name: 'Hanko Stamp',
    jp: '判子',
    tag: 'Carved Seal',
    desc: 'Authentic carved signature seal on warm Washi paper. Click the seal to stamp your mark onto any portfolio section.',
    stamp: '影印',
  },
  washi: {
    name: 'Washi Paper',
    jp: '和紙',
    tag: 'Mulberry Fibers',
    desc: 'Tactile handmade mulberry paper texture with delicate organic fibers and soft warm tonal grain.',
    stamp: '紙印',
  },
};

const MISSIONS = [
  {
    id: 'bamboo',
    level: 'MISSION 01',
    title: 'THE BAMBOO PASS',
    subtitle: 'Stage 01 · 3 secrets found',
    score: '008420',
    vitality: 92,
    ki: 76,
    state: 'complete' as const,
  },
  {
    id: 'temple',
    level: 'MISSION 02',
    title: 'TEMPLE IN THE FOG',
    subtitle: 'Stage 02 · active contract',
    score: '012950',
    vitality: 78,
    ki: 64,
    state: 'ready' as const,
  },
  {
    id: 'moon',
    level: 'MISSION 03',
    title: 'THE DUSTY MOON',
    subtitle: 'Complete stage 02 to unlock',
    score: '000000',
    vitality: 100,
    ki: 100,
    state: 'locked' as const,
  },
];

export function App() {
  const [activeSurface, setActiveSurface] = useState<SurfaceKey>('sumie');
  const [activeMissionId, setActiveMissionId] = useState<string>('temple');
  const [cooldowns, setCooldowns] = useState({ q: 100, e: 68, r: 42 });

  useEffect(() => {
    document.documentElement.classList.add('js-motion');
    return () => document.documentElement.classList.remove('js-motion');
  }, []);

  // Recharge cooldown slots smoothly over time
  useEffect(() => {
    const id = window.setInterval(() => {
      setCooldowns((prev) => ({
        q: Math.min(100, prev.q + 3),
        e: Math.min(100, prev.e + 2.5),
        r: Math.min(100, prev.r + 4),
      }));
    }, 180);
    return () => window.clearInterval(id);
  }, []);

  const triggerAbility = (key: 'q' | 'e' | 'r') => {
    setCooldowns((prev) => (prev[key] >= 100 ? { ...prev, [key]: 0 } : prev));
  };

  const activeMission = MISSIONS.find((m) => m.id === activeMissionId) ?? MISSIONS[1];
  const surfaceInfo = SURFACES[activeSurface];

  const renderSurfaceStage = () => {
    const content = (
      <>
        <div className="surface-stage-header">
          <span className="surface-stage-badge">
            {surfaceInfo.jp} · {surfaceInfo.tag}
          </span>
          <HankoStamp
            kanji={surfaceInfo.stamp}
            shape={activeSurface === 'hanko' ? 'circle' : 'square'}
            size={activeSurface === 'hanko' ? 'large' : 'medium'}
            label={activeSurface === 'hanko' ? 'Click to stamp' : undefined}
          />
        </div>
        <div className="surface-stage-footer">
          <h3>{surfaceInfo.name}</h3>
          <p>{surfaceInfo.desc}</p>
        </div>
      </>
    );

    switch (activeSurface) {
      case 'seigaiha':
        return <SeigaihaPattern tone="milk">{content}</SeigaihaPattern>;
      case 'asanoha':
        return <AsanohaPattern tone="oat">{content}</AsanohaPattern>;
      case 'shoji':
        return <ShojiTexture tone="milk">{content}</ShojiTexture>;
      case 'sumie':
        return <SumiEPainting tone="milk">{content}</SumiEPainting>;
      case 'hanko':
        return <WashiPaper tone="milk">{content}</WashiPaper>;
      case 'washi':
        return <WashiPaper tone="oat">{content}</WashiPaper>;
    }
  };

  return (
    <>
      <BlossomField count={20} groundCount={60} />
      <SmokeTrailCursor density={0.9} />
      <SiteNav links={links} />
      <main>
        <Hero
          eyebrow="Reusable shinobi component library"
          title={
            <>
              Quiet craft,
              <br />
              <em>sharp motion.</em>
            </>
          }
          description="A warm washi-paper and sumi-ink ninja component system built for portfolios and interactive storytelling. Move your cursor along the bottom edge to sweep the fallen sakura petals and leaves."
          primaryLabel="Explore the armory"
          primaryHref="#armory"
          secondaryLabel="Japanese surfaces"
          secondaryHref="#surfaces"
        >
          <div className="hero-palette-strip" aria-label="Theme color palette">
            {PALETTE.map((swatch) => (
              <span className="palette-chip" key={swatch.hex}>
                <span className="palette-dot" style={{ background: swatch.hex }} />
                {swatch.name}
              </span>
            ))}
          </div>
        </Hero>

        {/* SECTION 01: Interactive Ninja Components */}
        <section className="kit-section" id="armory">
          <Container>
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="Interactive ninja armory"
                title="Reusable shinobi components."
              >
                Click, hover, and test every piece directly. Each component is self-contained and styled with your warm palette.
              </SectionHeading>
            </Reveal>

            <div className="armory-grid">
              <Reveal>
                <article className="armory-card">
                  <div className="armory-top">
                    <span className="armory-tag">01 / NinjaMask</span>
                    <span className="armory-tag">Eyes follow cursor</span>
                  </div>
                  <div className="armory-stage">
                    <NinjaMask size={154} />
                  </div>
                  <div className="armory-meta">
                    <h3>Ninja Mask</h3>
                    <p>Tracks pointer gaze naturally and toggles into veiled stealth mode on click.</p>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={70}>
                <article className="armory-card">
                  <div className="armory-top">
                    <span className="armory-tag">02 / Shuriken</span>
                    <span className="armory-tag">Physics spin</span>
                  </div>
                  <div className="armory-stage">
                    <Shuriken size={132} points={4} />
                  </div>
                  <div className="armory-meta">
                    <h3>Shuriken</h3>
                    <p>Hover for a steady glide or click repeatedly to impart realistic spin momentum.</p>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={140}>
                <article className="armory-card armory-card-dark">
                  <div className="armory-top">
                    <span className="armory-tag">03 / Katana</span>
                    <span className="armory-tag">Unsheathe & slash</span>
                  </div>
                  <div className="armory-stage">
                    <Katana />
                  </div>
                  <div className="armory-meta">
                    <h3>Katana Blade</h3>
                    <p>Draws smoothly from its scabbard with a hamon temper line and dusty-rose slash arc.</p>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={60}>
                <article className="armory-card">
                  <div className="armory-top">
                    <span className="armory-tag">04 / BrushStroke</span>
                    <span className="armory-tag">Sumi-e ink</span>
                  </div>
                  <div className="armory-stage">
                    <BrushStroke variant="enso" color="#3B2F2A">
                      影
                    </BrushStroke>
                  </div>
                  <div className="armory-meta">
                    <h3>Brush Strokes</h3>
                    <p>Click the Zen Enso circle to repaint it live. Also supports slash and underline variants.</p>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={120}>
                <article className="armory-card">
                  <div className="armory-top">
                    <span className="armory-tag">05 / ToriiGate</span>
                    <span className="armory-tag">Shrine mist</span>
                  </div>
                  <div className="armory-stage">
                    <ToriiGate />
                  </div>
                  <div className="armory-meta">
                    <h3>Torii Gate</h3>
                    <p>Traditional shrine silhouette with drifting mist, shimenawa rope, and toggleable warm sun.</p>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={180}>
                <article className="armory-card armory-card-dark">
                  <div className="armory-top">
                    <span className="armory-tag">06 / PaperLantern</span>
                    <span className="armory-tag">Gentle sway</span>
                  </div>
                  <div className="armory-stage">
                    <PaperLantern kanji="忍" size={114} />
                  </div>
                  <div className="armory-meta">
                    <h3>Paper Lantern</h3>
                    <p>Chochin lantern with bamboo ribs, gentle pendulum sway, and clickable warm glow.</p>
                  </div>
                </article>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* SECTION 02: Japanese Patterns & Backgrounds Studio */}
        <section className="kit-section kit-secondary" id="surfaces">
          <Container>
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="Japanese backgrounds & textures"
                title="Washi, ink, and heritage patterns."
              >
                Select any surface below to preview it live. Wrap any section or card in these reusable background components.
              </SectionHeading>
            </Reveal>

            <div className="surface-studio">
              <div className="surface-stage-wrap">{renderSurfaceStage()}</div>

              <div className="surface-picker-grid" role="tablist" aria-label="Japanese background surfaces">
                {(Object.keys(SURFACES) as SurfaceKey[]).map((key) => {
                  const item = SURFACES[key];
                  const active = key === activeSurface;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`surface-swatch-btn${active ? ' is-active' : ''}`}
                      onClick={() => setActiveSurface(key)}
                    >
                      {key === 'seigaiha' && <SeigaihaPattern tone="milk" className="swatch-preview" />}
                      {key === 'asanoha' && <AsanohaPattern tone="oat" className="swatch-preview" />}
                      {key === 'shoji' && <ShojiTexture tone="milk" className="swatch-preview" />}
                      {key === 'sumie' && <SumiEPainting tone="milk" className="swatch-preview" />}
                      {key === 'hanko' && (
                        <WashiPaper tone="milk" className="swatch-preview">
                          <span style={{ fontFamily: 'var(--jp)', color: '#9E5E57', fontWeight: 700, border: '1.5px solid #9E5E57', padding: '3px 7px', borderRadius: 4, fontSize: 13 }}>
                            影印
                          </span>
                        </WashiPaper>
                      )}
                      {key === 'washi' && <WashiPaper tone="oat" className="swatch-preview" />}
                      <strong>{item.name}</strong>
                      <span>
                        {item.jp} · {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        {/* SECTION 03: Selected Work */}
        <section className="work-section" id="work">
          <Container>
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Field notes / portfolio cards"
                title="Made to leave a mark."
              >
                Reusable project cards styled in warm Espresso, Dusty Rose, and Blush Oat ink washes.
              </SectionHeading>
            </Reveal>
            <Grid className="work-grid">
              <Reveal>
                <ProjectCard
                  number="01"
                  category="Digital identity · 2025"
                  title="Nightfall Studio"
                  description="A refined home for a studio shaping tactile digital worlds."
                  visual="espresso"
                  symbol="影"
                />
              </Reveal>
              <Reveal delay={90}>
                <ProjectCard
                  number="02"
                  category="Portfolio · 2025"
                  title="The quiet edge"
                  description="An editorial portfolio where every brush stroke earns its place."
                  visual="rose"
                  symbol="桜"
                />
              </Reveal>
              <Reveal delay={170}>
                <ProjectCard
                  number="03"
                  category="Product · 2024"
                  title="Way of the blade"
                  description="A focused interface for learning a craft, one step at a time."
                  visual="taupe"
                  symbol="風"
                />
              </Reveal>
            </Grid>
          </Container>
        </section>

        {/* SECTION 04: Layout Patterns & Bento */}
        <section className="kit-section kit-secondary" id="kit">
          <Container>
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Layout patterns"
                title="Build a world from blocks."
              >
                Bento layouts, stat tiles, quotes, and split stories ready to drop into your future portfolio.
              </SectionHeading>
            </Reveal>
            <BentoGrid>
              <BentoItem size="wide">
                <FeatureCard icon="⛩" eyebrow="01 / Interface" title="A place with atmosphere">
                  Pair warm Washi paper and Espresso ink with interactive shinobi details for an unforgettable signature.
                </FeatureCard>
              </BentoItem>
              <BentoItem>
                <StatCard label="Components" value="28+" detail="Ready to reuse" trend="up" />
              </BentoItem>
              <BentoItem>
                <StatCard label="Focus" value="100%" detail="Zero clutter" />
              </BentoItem>
              <BentoItem size="tall">
                <QuoteCard
                  quote="The details are the design. The silence between them is the feeling."
                  author="A. Mori"
                  role="Creative director"
                />
              </BentoItem>
              <BentoItem size="wide">
                <ArticleCard
                  category="Field note"
                  title="Designing for the first impression"
                  excerpt="How natural petal physics, brush strokes, and warm tonal contrast make a portfolio feel alive."
                  date="12.04.25"
                />
              </BentoItem>
              <BentoItem>
                <FeatureCard icon="✣" eyebrow="02 / Motion" title="A softer landing">
                  Reveal content smoothly as it enters view, with reduced-motion support built in.
                </FeatureCard>
              </BentoItem>
            </BentoGrid>
          </Container>
        </section>

        {/* SECTION 05: Interactive Game Layer */}
        <section className="kit-section">
          <Container>
            <Reveal>
              <SectionHeading
                index="05"
                eyebrow="Play / pause / repeat"
                title="The interactive game layer."
              >
                Click any unlocked mission to update the HUD, or click a ready ability slot to cast and watch it recharge.
              </SectionHeading>
            </Reveal>
            <div className="game-showcase">
              <GameHUD level={activeMission.level} title={activeMission.title} score={activeMission.score}>
                <ProgressMeter label="Vitality" value={activeMission.vitality} tone="rose" />
                <ProgressMeter label="Ki energy" value={activeMission.ki} tone="taupe" />
              </GameHUD>
              <div className="game-side">
                {MISSIONS.map((m) => (
                  <GameTile
                    key={m.id}
                    title={m.title}
                    subtitle={m.subtitle}
                    state={m.state}
                    active={m.id === activeMissionId}
                    onClick={() => setActiveMissionId(m.id)}
                  />
                ))}
                <div className="cooldown-row">
                  <CooldownSlot
                    name="Shadowstep"
                    keyHint="Q"
                    progress={cooldowns.q}
                    icon="◈"
                    onClick={() => triggerAbility('q')}
                  />
                  <CooldownSlot
                    name="Smoke veil"
                    keyHint="E"
                    progress={cooldowns.e}
                    icon="◌"
                    onClick={() => triggerAbility('e')}
                  />
                  <CooldownSlot
                    name="Kunai"
                    keyHint="R"
                    progress={cooldowns.r}
                    icon={<KunaiIcon />}
                    onClick={() => triggerAbility('r')}
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* SECTION 06: Story & Feedback */}
        <section className="kit-section kit-secondary">
          <Container>
            <Reveal>
              <SectionHeading
                index="06"
                eyebrow="Feedback, loading & story"
                title="Keep the quiet details useful."
              >
                Status loaders, progress meters, split story layouts, and package cards in the exact same palette.
              </SectionHeading>
            </Reveal>

            <SplitSection
              media={
                <div className="scene-card">
                  <span className="scene-moon" />
                  <span className="scene-silhouette">忍</span>
                  <span className="scene-caption">THE LONG WAY HOME · 01</span>
                </div>
              }
            >
              <p className="eyebrow">
                <span />
                Chapter one / intent
              </p>
              <h2 className="split-title">
                Quiet work.
                <br />
                <BrushStroke variant="underline" color="#B98F88">
                  <em>Lasting impact.</em>
                </BrushStroke>
              </h2>
              <p className="split-text">
                Combine reusable split layouts with sumi-e brush underlines, washi textures, and tactile motion for case studies or portfolio hero moments.
              </p>
              <div className="skill-meter">
                <ProgressMeter label="Design systems" value={92} tone="espresso" />
                <ProgressMeter label="Motion craft" value={84} tone="rose" />
              </div>
            </SplitSection>

            <div className="feedback-grid">
              <div className="feedback-panel">
                <span className="component-caption">Loading state</span>
                <NinjaLoader label="Preparing the next scene" />
                <div className="skeleton-stack">
                  <Skeleton height={11} width="43%" />
                  <Skeleton height={28} width="88%" />
                  <Skeleton height={11} width="97%" />
                  <Skeleton height={11} width="76%" />
                </div>
              </div>
              <div className="feedback-panel">
                <span className="component-caption">Project progress</span>
                <ProgressMeter label="Discovery" value={100} tone="espresso" />
                <ProgressMeter label="Design" value={78} tone="rose" />
                <ProgressMeter label="Build" value={46} tone="taupe" />
                <ProgressMeter label="Launch" value={12} showValue={false} tone="rose" />
              </div>
              <div className="feedback-panel">
                <span className="component-caption">Plans and packages</span>
                <PriceCard
                  name="The focused page"
                  price="$1,200"
                  period="starting at"
                  description="For a portfolio, launch page, or single clear story."
                  features={[
                    'Art direction and layout',
                    'Reusable shinobi components',
                    'Natural motion essentials',
                  ]}
                  action="View the package"
                />
              </div>
            </div>
          </Container>
        </section>

        <Marquee>
          <>Move with intent · Washi & Sumi Ink · Leave a mark · </>
        </Marquee>

        <section className="manifesto">
          <Container>
            <Reveal>
              <p className="eyebrow">
                <span />A practice, not a preset
              </p>
              <p className="manifesto-line">
                Be <em>still.</em>
                <br />
                Be <em>seen.</em>
              </p>
              <a className="button button-primary" href="mailto:hello@example.com">
                Begin a conversation <span>↗</span>
              </a>
            </Reveal>
          </Container>
        </section>
      </main>
      <SiteFooter links={links} />
    </>
  );
}
