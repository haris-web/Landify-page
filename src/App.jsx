import './App.css';

const navLinks = ['Features', 'Pricing', 'Careers', 'Help'];

const logos = ['airbnb', 'HubSpot', 'Google', 'Microsoft', 'Walmart', 'FedEx'];

const features = [
  {
    title: 'Robust workflow',
    description: 'Build and manage project pipelines with a clear process from idea to release.',
  },
  {
    title: 'Flexibility',
    description: 'Adjust priorities, timelines, and tasks quickly without disrupting the team.',
  },
  {
    title: 'User friendly',
    description: 'Simple navigation keeps every project readable for new and experienced users.',
  },
  {
    title: 'Multiple layouts',
    description: 'Switch between list, board, and timeline views depending on your workflow.',
  },
  {
    title: 'Better components',
    description: 'Use reusable sections and patterns so your pages stay fast and consistent.',
  },
  {
    title: 'Well organised',
    description: 'Sort by owner, stage, and due date to keep teams aligned and accountable.',
  },
];

const testimonials = [
  {
    brand: 'airbnb',
    quote:
      'I used Landify and created a landing page for my startup within a week. It is simple and highly intuitive, so anyone can use it.',
    name: 'Jane Cooper',
    role: 'CEO, Airbnb',
  },
  {
    brand: 'HubSpot',
    quote:
      'To quickly start my startup landing page design, I wanted a flexible UI kit. Landify has become the best landing page kit I have used.',
    name: 'Floyd Miles',
    role: 'Vice President, GoPro',
  },
  {
    brand: 'strapi',
    quote: 'Landify saved our time in designing my company page.',
    name: 'Kristin Watson',
    role: 'Co-Founder, Strapi',
  },
];

const stats = [
  { value: '10,000+', label: 'Downloads per day' },
  { value: '2 Million', label: 'Users' },
  { value: '500+', label: 'Clients' },
  { value: '140', label: 'Countries' },
];

const integrations = [
  { name: 'Intercom', color: 'bg-blue-500' },
  { name: 'Slack', color: 'bg-fuchsia-600' },
  { name: 'Asana', color: 'bg-indigo-500' },
  { name: 'Drive', color: 'bg-emerald-500' },
  { name: 'Dropbox', color: 'bg-blue-700' },
  { name: 'Figma', color: 'bg-yellow-400 text-slate-900' },
  { name: 'Telegram', color: 'bg-sky-500' },
];

const heroPhone =
  'https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=900';

const mobileLeft =
  'https://images.pexels.com/photos/3178818/pexels-photo-3178818.jpeg?auto=compress&cs=tinysrgb&w=800';

const mobileRight =
  'https://images.pexels.com/photos/1586373/pexels-photo-1586373.jpeg?auto=compress&cs=tinysrgb&w=800';

function LogoMark() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-cyan-400 to-violet-600 text-xs font-extrabold text-white">
      L
    </span>
  );
}

function StoreChip({ children }) {
  return (
    <button className="rounded-md border border-white/25 bg-black px-3 py-2 text-left text-[10px] font-semibold leading-tight text-white transition hover:-translate-y-0.5 hover:border-white/50">
      {children}
    </button>
  );
}

function FeatureIcon() {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-5 w-1 rounded bg-cyan-400" />
      <span className="h-5 w-2 rounded bg-violet-600" />
      <span className="h-2 w-1 rounded bg-cyan-300" />
    </span>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#f3f5f8] text-slate-900">
      <header className="relative overflow-hidden bg-gradient-to-br from-violet-100 via-[#f3f5f8] to-[#eafafe]">
        <div className="pointer-events-none absolute bottom-24 -left-28 h-10 w-[45%] -rotate-6 bg-cyan-300/80" />
        <div className="pointer-events-none absolute bottom-28 -right-28 h-10 w-[45%] rotate-6 bg-violet-300/80" />

        <div className="mx-auto max-w-[1120px] px-4 pb-16 pt-6 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LogoMark />
              <span className="text-sm font-extrabold">Landify</span>
            </div>

            <ul className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex">
              {navLinks.map((link) => (
                <li key={link} className="transition hover:text-violet-600">
                  {link}
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-2 sm:flex">
              <StoreChip>Get on Google Play</StoreChip>
              <StoreChip>Download on App Store</StoreChip>
            </div>

            <button className="grid h-9 w-9 place-items-center rounded border border-slate-300 md:hidden" aria-label="Open menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </nav>

          <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="animate-rise">
              <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                The easiest way to manage projects
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600">
                From the small stuff to the big picture, organize work so teams know what to do, why it matters, and how to get it done.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button className="rounded-lg bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-violet-700">
                  Get Started
                </button>
                <button className="rounded-lg border border-violet-200 bg-white px-6 py-3 text-sm font-semibold text-violet-700 transition hover:-translate-y-0.5 hover:border-violet-400">
                  Watch Video
                </button>
              </div>
            </div>

            <div className="animate-rise delay-1 flex justify-center lg:justify-end">
              <div className="phone-frame animate-float">
                <img src={heroPhone} alt="Project app on mobile" className="h-[520px] w-full rounded-[30px] object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-[1120px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 border-y border-slate-200 py-7 text-center text-lg font-semibold text-slate-500 sm:grid-cols-3 lg:grid-cols-6">
            {logos.map((logo) => (
              <p key={logo}>{logo}</p>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-extrabold tracking-tight">Tailor-made features</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Lorem ipsum is common placeholder text used to demonstrate the graphic elements of a document or visual presentation.
            </p>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => (
              <article key={feature.title} className="animate-rise text-center" style={{ animationDelay: `${idx * 0.08}s` }}>
                <FeatureIcon />
                <h3 className="mt-4 text-3xl font-extrabold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#c8eef3] py-14">
          <div className="mx-auto max-w-[1120px] px-4 sm:px-6 lg:px-8">
            <div className="relative max-w-xl">
              <span className="pointer-events-none absolute -left-1 -top-8 text-8xl font-extrabold text-cyan-300/90">“</span>
              <h2 className="text-4xl font-extrabold tracking-tight">Real Stories from Real Customers</h2>
              <p className="mt-2 text-slate-700">Get inspired by these stories.</p>
            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
              <article className="animate-rise rounded bg-white p-6 shadow-sm ring-1 ring-slate-200/70 lg:ml-24">
                <p className="text-2xl font-extrabold text-[#f94747]">HubSpot</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">{testimonials[1].quote}</p>
                <p className="mt-5 text-sm font-bold">{testimonials[1].name}</p>
                <p className="text-xs text-slate-500">{testimonials[1].role}</p>
              </article>

              <div className="grid gap-5">
                <article className="animate-rise rounded bg-white p-6 shadow-sm ring-1 ring-slate-200/70" style={{ animationDelay: '0.1s' }}>
                  <p className="text-2xl font-extrabold text-[#ff4b57]">airbnb</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{testimonials[0].quote}</p>
                  <p className="mt-5 text-sm font-bold">{testimonials[0].name}</p>
                  <p className="text-xs text-slate-500">{testimonials[0].role}</p>
                </article>

                <article className="animate-rise rounded bg-white p-6 shadow-sm ring-1 ring-slate-200/70" style={{ animationDelay: '0.2s' }}>
                  <p className="text-2xl font-extrabold text-violet-700">strapi</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{testimonials[2].quote}</p>
                  <p className="mt-5 text-sm font-bold">{testimonials[2].name}</p>
                  <p className="text-xs text-slate-500">{testimonials[2].role}</p>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight">Our 18 years of achievements</h2>
              <p className="mt-3 text-slate-600">With our super powers we have reached this.</p>
            </div>

            <div className="grid grid-cols-2 gap-7">
              {stats.map((stat, idx) => (
                <article key={stat.value} className="animate-rise" style={{ animationDelay: `${idx * 0.08}s` }}>
                  <FeatureIcon />
                  <p className="mt-2 text-4xl font-extrabold">{stat.value}</p>
                  <p className="text-sm text-slate-600">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1120px] items-center gap-12 border-y border-slate-200 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight">Easy integrations with 170+ tools</h2>
            <p className="mt-3 max-w-md text-slate-600">
              Connect Landify with your favorite tools that you use daily and keep things on track.
            </p>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-t-[160px] bg-violet-100 px-7 pb-6 pt-10">
              <div className="grid grid-cols-4 place-items-center gap-y-5">
                {integrations.map((tool, idx) => (
                  <span
                    key={tool.name}
                    className={`animate-float-delayed grid h-12 w-12 place-items-center rounded-full text-xs font-bold text-white shadow ${tool.color}`}
                    style={{ animationDelay: `${idx * 0.12}s` }}
                    title={tool.name}
                  >
                    {tool.name.slice(0, 1)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-cyan-500 py-14">
          <div className="mx-auto grid max-w-[1120px] items-end gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div className="animate-rise">
              <h2 className="text-4xl font-extrabold leading-tight">Manage all projects from your mobile</h2>
              <p className="mt-4 max-w-md text-slate-900/85">
                Download the app to manage projects, keep track of progress and complete tasks without procrastinating.
              </p>
              <p className="mt-8 text-sm font-semibold">Get the App</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <StoreChip>Google Play</StoreChip>
                <StoreChip>App Store</StoreChip>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="phone-frame animate-float h-auto max-w-[250px] justify-self-center">
                <img src={mobileLeft} alt="Task board phone" className="h-[330px] w-full rounded-[30px] object-cover" loading="lazy" />
              </div>
              <div className="phone-frame animate-float-delayed h-auto max-w-[250px] justify-self-center">
                <img src={mobileRight} alt="Project plan phone" className="h-[330px] w-full rounded-[30px] object-cover" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-10 text-white">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark />
              <span className="text-sm font-extrabold">Landify</span>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-200">
              <a href="#">Download Now</a>
              <a href="#">License</a>
              <a href="#">About</a>
              <a href="#">Features</a>
              <a href="#">Pricing</a>
              <a href="#">News</a>
              <a href="#">Help</a>
              <a href="#">Contact</a>
            </div>

            <p className="mt-5 text-xs text-slate-400">© 2021 Landify UI Kit. All rights reserved</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold">Get the App</p>
            <div className="grid gap-2">
              <StoreChip>App Store</StoreChip>
              <StoreChip>Google Play</StoreChip>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
