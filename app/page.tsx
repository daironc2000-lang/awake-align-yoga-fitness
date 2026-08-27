import Image from 'next/image'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Reveal } from '@/components/reveal'
import { ResearchLightbox } from '@/components/research-lightbox'

const findings = [
  'Physical pain, stress, and nervous-system overload',
  'Fear of judgment or feeling intimidated',
  'A history of fitness that felt punishing or exclusive',
  'A desire for strength, calm, connection, and relief',
]

const trustSignals = [
  'Warm, non-judgmental instructors',
  'Small, intimate class sizes',
  'Personalized modifications for injury or limitation',
  'A visible, welcoming mix of ages and abilities',
  'Fast, thoughtful communication before the first class',
]

const quoteCategories = [
  {
    id: 'current-state',
    label: '01. Current State',
    prompt: 'How do they describe their life right now, in their own words?',
    quotes: [
      'Chronic back pain',
      'When six different surgeons could not help with my chronic back pain',
      "I've always hated exercise and I've been overweight/obese the majority of my life",
      'I lost several young family members around 4 years ago. It led me to depression and a sedentary lifestyle for a couple years',
      'I was diagnosed with breast cancer, had a DMX, and really had shoulder issues from surgery',
      "I also don't have any family where I currently live and my studio has become a second home for me",
      'I work from home and would always have neck/back pain',
      'I have a couple chronic pain conditions including osteoarthritis',
      'I have been depressed and physically ill which led me to spend a lot of time in bed',
      'Liked it but felt like I was terrible at it',
      'I was somehow weak or unbalanced',
      "Dieted down to 130 and still the same body I didn't like",
    ],
  },
  {
    id: 'dream-state',
    label: '02. Dream State',
    prompt: 'How do they describe the version of themselves they want to become?',
    quotes: [
      'I have seen many positive results in how I look and feel',
      'I want to get fit and healthy',
      'Feeling strong and energized',
      'And no more back and neck pain!',
      'A game-changer for both my strength and mobility',
      'I leave feeling stronger, more aligned, and better educated about how my body moves',
      'I am proud of how strong and confident I am becoming!',
      'Meeting a whole new group of friends, better mental clarity, balance and mobility improvements. It\u2019s been life changing for me. I\u2019ll never not do Pilates.',
      'Strength, flexibility, good posture. Things that I desperately needed as a new mother',
      "At 62 I've made peace with my body (mostly)",
      "My life is easier now because I'm fit",
      'It has really helped me with my tennis performance',
    ],
  },
  {
    id: 'roadblocks',
    label: '03. Roadblocks',
    prompt: 'What fears or doubts do they mention when talking about making a change?',
    quotes: [
      'I was initially very skeptical of Pilates',
      'Had you told me I would be doing Pilates today I would have said you were crazy',
      'As someone who always found group classes intimidating',
      'The equipment seemed intimidating at first',
      'I was very nervous to start Pilates',
      'I was initially intimidated since I\u2019d never used a reformer',
      "I'm not athletic at all, with zero flexibility and strength",
      "Struggled with anxiety, fear of embarrassing myself, or being too weak to do the movements",
      'Been kind of conscious of whether I would like it or if I would look like a total fool',
      "Every time I thought of going, I would say I'm not strong enough and put it off",
      'I had the exact same feelings going into my first class, and I even canceled the first one I booked and tried again a week later',
      'I never felt weird about being new to the studio or new to Pilates, which was so nice',
    ],
  },
  {
    id: 'solutions',
    label: '04. Solutions',
    prompt: 'What have they already tried that didn\u2019t work, and what wins them over?',
    quotes: [
      'Tried crazy hard workouts that didn\u2019t produce the results I\u2019d hoped for and left me feeling beat up (I even ended up with adrenal issues that have taken years to resolve.)',
      'Felt like gym / bodybuilding was too masculine for me, wanted something challenging but not exhausting',
      'Unlike lifting (for me, personally!), Pilates does not exhaust me and leave me out of energy, instead it\u2019s energizing yet calming at the same time',
      'I HATE getting sweaty and out of breath',
      'The thing about Pilates is you only have YOURSELF to compare to',
      'There is no crippling soreness, recovery, there are no burpees, it\u2019s a peaceful workout, no bright lights or crazy music',
      'Great full body workout that only takes about 45 minutes!',
      'Meets you where you\u2019re at and offers modifications',
      'Their staff has been extremely responsive to texts, emails and calls',
      'I was always interested but thought it was expensive',
      'And at a 50% discount I couldn\u2019t say no. That first session changed me!!',
      'Pilates feels like a hobby and not exercise',
    ],
  },
  {
    id: 'products',
    label: '05. The Business',
    prompt: 'What makes them trust or distrust a specific studio?',
    quotes: [
      'It\u2019s a place where you feel supported, welcomed, and seen',
      'Warm, friendly, and supportive environment',
      'Classes are small and intimate, providing a positive workout environment',
      'The studio is always very clean and the equipment is all new',
      'They are able to work with you, regardless of your fitness level, in a stress-free way',
      'Barbara and her team are incredibly knowledgeable, professional and motivating',
      'Every muscle is carefully worked and stretched. I feel taller and stronger after every class',
      'Looking for a small, welcoming environment',
      'She explains everything clearly and makes you feel confident',
      'Most of the patrons are lovely and range from young college girls to vibrant ladies well into their 70s!',
      'Teachers are incredibly thoughtful, engaged and impactful',
      'I highly recommend a studio that helps you feel fit, healthy, and at home',
    ],
  },
]

export default function Page() {
  return (
    <main className="wellness-page min-h-screen overflow-hidden bg-transparent text-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10" aria-label="Primary">
        <a href="#top" className="group flex items-center gap-3">
          <Image
            src="/images/awake-align-logo.avif"
            alt="Awake & Align Yoga & Fitness logo"
            width={44}
            height={44}
            className="size-11 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
          />
          <span className="font-serif text-xl tracking-tight text-foreground">Awake & Align Yoga & Fitness</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#reality" className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">The reality</a>
          <a href="#voices" className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">Their words</a>
          <a href="#opportunity" className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">The opportunity</a>
          <a href="#takeaway" className="relative transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full">The takeaway</a>
        </div>
        <span className="flex items-center gap-2 rounded-full border border-border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full motion-safe:animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>
          Research readout
        </span>
      </nav>

      <section id="top" className="mx-auto grid min-w-0 max-w-7xl gap-12 px-6 pb-24 pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:pb-32 lg:pt-24">
        <div className="flex min-w-0 flex-col justify-center">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-primary motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">What the market is telling us</p>
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-6 motion-safe:duration-700 motion-safe:delay-100 motion-safe:fill-mode-both">People aren&apos;t buying one workout.<br /><em className="text-primary">They&apos;re finding a way back to themselves.</em></h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:delay-200 motion-safe:fill-mode-both">A concise readout of the language, fears, and hopes shaping the audience for Awake & Align Yoga & Fitness &mdash; not our opinion, their actual words.</p>
          <a href="#voices" className="group mt-10 flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/25 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:delay-300 motion-safe:fill-mode-both">Read it in their own words <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-y-0.5 motion-safe:animate-bounce">↓</span></a>
        </div>
        <div className="relative flex min-h-[420px] items-end justify-center overflow-hidden rounded-[2rem] bg-secondary p-8 lg:min-h-[560px] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-8 motion-safe:duration-700 motion-safe:delay-200 motion-safe:fill-mode-both">
          <div className="absolute left-8 top-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">The shift</div>
          <Image
            src="/images/awake-align-movement.png"
            alt="Illustration of two adults practicing yoga and Pilates movement together"
            width={420}
            height={520}
            className="pointer-events-none absolute bottom-0 right-0 w-40 opacity-90 mix-blend-multiply sm:w-52"
          />
          <div className="relative z-10 w-full max-w-sm rounded-[1.5rem] bg-card p-8 shadow-sm transition-shadow duration-500 hover:shadow-xl motion-safe:animate-[gentle-float_5s_ease-in-out_infinite]">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">From → To</p>
            <div className="mt-8 flex flex-col gap-6">
              <div className="group cursor-default transition-transform duration-300 hover:translate-x-1"><p className="text-sm text-muted-foreground">Punishment</p><p className="mt-1 font-serif text-3xl transition-colors duration-300 group-hover:text-primary">Relief</p></div>
              <div className="h-px bg-border" />
              <div className="group cursor-default transition-transform duration-300 hover:translate-x-1"><p className="text-sm text-muted-foreground">Intimidation</p><p className="mt-1 font-serif text-3xl transition-colors duration-300 group-hover:text-primary">Belonging</p></div>
              <div className="h-px bg-border" />
              <div className="group cursor-default transition-transform duration-300 hover:translate-x-1"><p className="text-sm text-muted-foreground">Starting over</p><p className="mt-1 font-serif text-3xl transition-colors duration-300 group-hover:text-primary">Coming home</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="reality" className="border-y border-border bg-transparent">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.7fr_1.3fr] lg:px-10 lg:py-28">
          <Reveal><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">01 / Current state</p><h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight tracking-tight sm:text-5xl">The audience is carrying more than a workout problem.</h2></div></Reveal>
          <div className="grid gap-10">
            <Reveal><p className="max-w-2xl text-2xl leading-relaxed text-pretty">The starting point is rarely “I&apos;m fine, I just want to optimize.” Most people are looking for relief from some combination of physical pain and emotional weight.</p></Reveal>
            <div className="grid gap-3 sm:grid-cols-2">{findings.map((finding, index) => <Reveal key={finding} delay={index * 80}><div className="group flex items-start gap-3 border-t border-border pt-4 text-sm leading-6 transition-colors duration-300 hover:border-primary"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-150" />{finding}</div></Reveal>)}</div>
            <Reveal>
              <div className="flex items-center gap-6 overflow-hidden rounded-[1.5rem] bg-secondary px-6 pt-5 sm:px-8">
                <Image src="/images/awake-align-people.png" alt="Illustration of a diverse group practicing yoga, Pilates, strength training, and breathwork" width={700} height={360} className="w-full max-w-xl object-contain object-bottom" />
              </div>
            </Reveal>
            <Reveal><blockquote className="border-l-2 border-primary pl-6 font-serif text-3xl leading-tight text-pretty">“I&apos;ll never do Pilates.”</blockquote></Reveal>
            <Reveal><p className="max-w-xl text-muted-foreground">That line is a positioning gift. It reveals that the real decision is not whether someone wants exercise; it is whether they believe this space can feel safe enough to enter.</p></Reveal>
          </div>
        </div>
      </section>

      <section id="voices" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="mb-14 grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
          <Reveal>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">The unfiltered evidence</p>
              <h2 className="mt-5 max-w-sm font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Not our summary. Their exact words.</h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">Every line below is a verbatim quote pulled directly from customer reviews and interviews &mdash; nothing paraphrased, nothing softened. This is what marketing built on real research sounds like.</p>
          </Reveal>
        </div>

        <Tabs defaultValue="current-state" className="gap-8">
          <TabsList className="!h-auto w-full flex-col items-stretch justify-start gap-2 bg-transparent p-0 md:w-fit md:flex-row md:flex-wrap">
            {quoteCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="h-auto min-h-10 w-full flex-none rounded-full border border-border bg-card px-5 py-2 text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-md data-[state=active]:shadow-primary/20 md:w-auto"
              >
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {quoteCategories.map((category) => (
            <TabsContent
              key={category.id}
              value={category.id}
              className="rounded-[2rem] border border-border bg-card p-6 sm:p-10 motion-safe:data-[state=active]:animate-in motion-safe:data-[state=active]:fade-in motion-safe:data-[state=active]:slide-in-from-bottom-2 motion-safe:data-[state=active]:duration-500"
            >
              <p className="mb-8 max-w-2xl font-serif text-2xl leading-snug text-pretty text-foreground/90">{category.prompt}</p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.quotes.map((quote, index) => (
                  <blockquote
                    key={index}
                    className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:fill-mode-both rounded-2xl bg-secondary/60 p-5 font-mono text-sm leading-6 text-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-secondary hover:shadow-md"
                    style={{ animationDelay: `${(index % 6) * 60}ms`, animationDuration: '500ms' }}
                  >
                    <span className="text-primary">&ldquo;</span>{quote}<span className="text-primary">&rdquo;</span>
                  </blockquote>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section className="border-y border-border bg-transparent">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10 lg:py-28">
          <Reveal>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">The source</p>
              <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">This came straight from a real research document.</h2>
              <p className="mt-6 max-w-md text-muted-foreground leading-7">No assumptions, no guesswork &mdash; this is the actual customer research write-up the quotes and themes on this page were pulled from.</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <ResearchLightbox source="pilates" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Pilates research / customer language</p>
              </div>
              <div>
                <ResearchLightbox source="yoga" />
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Yoga research / audience needs</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="opportunity" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2">
          <Reveal><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">02 / Dream state</p><h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-6xl">The transformation is functional first. Then it becomes personal.</h2><p className="mt-8 max-w-lg text-muted-foreground leading-7">The strongest desire is not a better-looking body in isolation. It is a body that feels capable again — and an identity that grows with it.</p></div></Reveal>
          <div className="grid content-start gap-0 border-t border-border">{['Relief & regulation', 'Strength & mobility', 'Confidence & identity', 'Belonging & community'].map((item, index) => <Reveal key={item} delay={index * 80}><div className="group flex items-center justify-between border-b border-border py-6 transition-all duration-300 hover:translate-x-2"><span className="font-serif text-2xl transition-colors duration-300 group-hover:text-primary">{item}</span><span className="font-mono text-xs text-muted-foreground">0{index + 1}</span></div></Reveal>)}</div>
        </div>
        <div className="mt-20 grid gap-6 md:grid-cols-3">
          <Reveal><div className="rounded-[1.5rem] bg-secondary p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Why an integrated practice</p><p className="mt-6 font-serif text-3xl leading-tight">Yoga, Pilates, and movement that build strength without punishment.</p></div></Reveal>
          <Reveal delay={100}><div className="rounded-[1.5rem] border border-border p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"><p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">The desired feeling</p><p className="mt-6 text-lg leading-7">Energizing, not depleting. Calm, not competitive. A practice that meets people where they are.</p></div></Reveal>
          <Reveal delay={200}><div className="rounded-[1.5rem] border border-border p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"><p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">The language</p><p className="mt-6 text-lg leading-7">“I&apos;m proud of how strong and confident I am becoming.”</p></div></Reveal>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28"><div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]"><Reveal><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-primary-foreground/70">03 / The barrier</p><h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-6xl">The first sale is psychological safety.</h2></div></Reveal><Reveal delay={100}><div><p className="max-w-2xl text-2xl leading-relaxed">Price and time matter. But intimidation matters more: fear of looking foolish, being judged, or not being “fit enough” to belong.</p><p className="mt-8 max-w-xl leading-7 text-primary-foreground/75">The studios that win are the ones that engineer away the fear before a person ever walks through the door.</p></div></Reveal></div></div></section>

      <section id="takeaway" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal><div><p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">04 / Strategic takeaway</p><h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Make the promise feel safe before you make it feel aspirational.</h2></div></Reveal>
          <div>
            <Reveal><p className="mb-8 text-lg leading-8 text-muted-foreground">Every trust signal in the research points to the same opportunity: Awake & Align Yoga & Fitness can own the space between clinical relief and personal confidence.</p></Reveal>
            <div className="grid gap-3">{trustSignals.map((signal, index) => <Reveal key={signal} delay={index * 70}><div className="group flex items-center gap-4 border-b border-border py-4 text-lg transition-colors duration-300 hover:border-primary"><span className="flex size-7 items-center justify-center rounded-full bg-secondary font-mono text-xs text-primary transition-transform duration-300 group-hover:scale-125 group-hover:bg-primary group-hover:text-primary-foreground">✓</span>{signal}</div></Reveal>)}</div>
          </div>
        </div>
        <Reveal delay={150}>
          <div className="mt-20 rounded-[2rem] bg-secondary px-6 py-12 text-center sm:px-12 sm:py-16 motion-safe:animate-[breathe_6s_ease-in-out_infinite]">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">The opportunity in one line</p>
            <p className="mx-auto mt-6 max-w-4xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Help people feel strong enough to become themselves again.</p>
          </div>
        </Reveal>
      </section>

      <section id="meta-ads" className="border-t border-border bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:px-10 lg:py-28">
          <Reveal>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary">Next move / Meta Ads</p>
              <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] text-balance sm:text-7xl">Stop selling a class. Start showing people where they belong.</h2>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-col items-start gap-7 lg:items-end lg:text-right">
              <p className="max-w-md text-lg leading-8 text-background/70">Turn the research into thumb-stopping Meta Ads that meet hesitation with empathy, then make the first step feel possible.</p>
              <a href="#takeaway" className="group inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/25">Build the campaign <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span></a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/images/awake-align-logo.avif"
              alt="Awake & Align Yoga & Fitness logo"
              width={36}
              height={36}
              className="size-9 shrink-0 rounded-full"
            />
            <span className="font-serif text-lg text-foreground">Awake & Align Yoga & Fitness</span>
          </div>
          <span>Built from customer language, not assumptions.</span>
        </div>
      </footer>
    </main>
  )
}
