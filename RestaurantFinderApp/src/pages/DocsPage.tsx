// DocsPage — HCI-compliant user guide and troubleshooting
// Satisfies HCI requirement: Documentation, Learnability (N2 Match to real world), Error prevention
import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Search, Heart, Tag, Keyboard, MessageCircle, Globe, Award, Star } from 'lucide-react';


interface DocSection {
  id: string;
  icon: React.ElementType;
  title: string;
  content: React.ReactNode;
}

interface FAQ {
  q: string;
  a: string;
}

const FAQS: FAQ[] = [
  { q: 'Why does my search return no results?', a: 'Check your active filters — a miscombined cuisine + price + distance filter can produce no matches. Click "Clear all" in the filter bar to reset. Also ensure the distance slider is set to at least 5 km.' },
  { q: 'The globe isn\'t responding to my drag.', a: 'The globe requires a pointer device (mouse or touch). On older browsers, WebGL or Canvas may be disabled — try refreshing or use a modern browser like Chrome 120+ or Safari 17+.' },
  { q: 'My saved restaurants disappeared.', a: 'Epicure stores favourites in your browser\'s localStorage. Clearing browser data or using Incognito mode will erase them. We recommend creating an account to save permanently (coming soon).' },
  { q: 'The reservation wizard shows an error.', a: 'Ensure you fill all required fields (name, phone, email) before confirming. Phone numbers must include a country code e.g. +1 415-555-0000.' },
  { q: 'How are ratings calculated?', a: 'Ratings are the arithmetic mean of all verified diner reviews. Only completed reservations made through Epicure are eligible for a verified review.' },
  { q: 'How do I use keyboard shortcuts?', a: 'Press ? or click the ⌨ button in the bottom-left to see all shortcuts. You can edit shortcuts in the Shortcuts panel.' },
  { q: 'The chatbot didn\'t understand my question.', a: 'The assistant understands common queries about restaurants, reservations, and navigation. For complex queries, use the Search page with filters or contact support at help@epicure.example.com.' },
];

function Accordion({ q, a }: FAQ) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-cream-border">
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-cream-surface transition-colors"
      >
        <span className="font-semibold text-ink-primary text-base">{q}</span>
        {open ? <ChevronDown className="w-4 h-4 text-brand-primary flex-shrink-0" /> : <ChevronRight className="w-4 h-4 text-ink-light flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-5 text-ink-secondary text-base leading-relaxed border-t border-cream-border">
          <p className="pt-4">{a}</p>
        </div>
      )}
    </div>
  );
}

const SECTIONS: DocSection[] = [
  {
    id: 'search',
    icon: Search,
    title: 'Searching & Filtering',
    content: (
      <ol className="space-y-3 list-decimal list-inside text-ink-secondary text-base leading-relaxed">
        <li>Type a cuisine, dish name, or restaurant name in the <strong>hero search bar</strong> on the home page or the sticky search bar on the Discover page.</li>
        <li>Press <kbd className="px-1.5 py-0.5 bg-cream-surface border border-cream-border text-sm font-mono rounded">Enter</kbd> or click <strong>Find Table</strong>.</li>
        <li>On the Discover page, open the <strong>Filters</strong> panel (right side) to narrow by cuisine, price range, minimum rating, or distance.</li>
        <li>Active filters appear as <strong>chips</strong> below the search bar. Click <span className="text-brand-danger font-medium">× Clear all</span> to reset.</li>
        <li>Switch between <strong>Grid</strong> and <strong>List</strong> views using the toggle at the top-right of the Discover page.</li>
      </ol>
    ),
  },
  {
    id: 'globe',
    icon: Globe,
    title: 'Interactive Globe',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>🖱 <strong>Drag</strong> the globe to rotate and explore cities worldwide.</li>
        <li>✨ <strong>Hover</strong> over a gold city dot to see the city name.</li>
        <li>🖱 <strong>Click</strong> a city dot to jump straight to the Discover page filtered by that city.</li>
        <li>The globe auto-spins slowly — any interaction pauses it for 2.5 seconds then resumes.</li>
      </ul>
    ),
  },
  {
    id: 'favourites',
    icon: Heart,
    title: 'Saving Favourites',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>Click the <Heart className="inline w-4 h-4 text-brand-primary" /> icon on any restaurant card or detail page to save it.</li>
        <li>A filled red heart means the restaurant is saved; tap again to unsave.</li>
        <li>View all your saved restaurants under <strong>Saved</strong> in the top navigation.</li>
        <li>Favourites are stored in your browser (localStorage). Creating an account will sync them across devices (coming soon).</li>
      </ul>
    ),
  },
  {
    id: 'deals',
    icon: Tag,
    title: 'Deals & Promotions',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>Navigate to <strong>Deals</strong> in the top bar to see all current offers.</li>
        <li>Use the <strong>category chips</strong> (Flash, Weekend, Lunch, Members) to filter by deal type.</li>
        <li>Click a deal card to view the restaurant and proceed to book.</li>
        <li>Flash deals are time-limited — the seats counter shows real-time availability.</li>
      </ul>
    ),
  },
  {
    id: 'shortcuts',
    icon: Keyboard,
    title: 'Keyboard Shortcuts',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>Press <kbd className="px-1.5 py-0.5 bg-cream-surface border border-cream-border text-sm font-mono rounded">?</kbd> anywhere to open the Shortcuts overlay.</li>
        <li>Default shortcuts include <kbd className="px-1 py-0.5 bg-cream-surface border border-cream-border text-sm font-mono rounded">G D</kbd> (Go to Discover), <kbd className="px-1 py-0.5 bg-cream-surface border border-cream-border text-sm font-mono rounded">G F</kbd> (Go to Favourites), <kbd className="px-1 py-0.5 bg-cream-surface border border-cream-border text-sm font-mono rounded">/</kbd> (Focus search).</li>
        <li>All shortcuts are customisable — open the Shortcuts panel and click <strong>Edit</strong> next to any shortcut.</li>
      </ul>
    ),
  },
  {
    id: 'chatbot',
    icon: MessageCircle,
    title: 'AI Assistant',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>Click the chat bubble <MessageCircle className="inline w-4 h-4 text-brand-primary" /> in the bottom-right corner to open the assistant.</li>
        <li>Ask questions like: <em>"Find me a vegetarian French restaurant"</em>, <em>"What time does Seoul Kitchen close?"</em>, or <em>"How do I make a reservation?"</em></li>
        <li>The assistant can answer questions about navigation, restaurant hours, and booking steps.</li>
        <li>Type <strong>reset</strong> to clear the conversation history.</li>
      </ul>
    ),
  },
  {
    id: 'awards',
    icon: Award,
    title: 'Awards & Trending',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>The <strong>Awards</strong> page lists Michelin-starred restaurants, trending picks, and community favourites.</li>
        <li>Michelin recognition is sourced from the official Michelin Guide annual release.</li>
        <li>Trending status updates daily based on booking velocity and new review volume.</li>
      </ul>
    ),
  },
  {
    id: 'reviews',
    icon: Star,
    title: 'Reviews & Ratings',
    content: (
      <ul className="space-y-2 text-ink-secondary text-base leading-relaxed">
        <li>Go to <strong>Reviews</strong> in the top bar to browse all community reviews.</li>
        <li>A <span className="text-brand-deep font-medium">✓ Verified diner</span> badge means the review was written after a confirmed reservation.</li>
        <li>Filter by minimum star rating or show only verified reviews using the toolbar.</li>
        <li>Click the restaurant name inside a review to jump to its full detail page.</li>
      </ul>
    ),
  },
];

export function DocsPage() {


  return (
    <div className="min-h-screen bg-cream-base pt-16 font-serif">
      {/* Header */}
      <div className="bg-white border-b border-cream-border px-8 sm:px-14 lg:px-20 py-12">
        <div className="max-w-7xl mx-auto">
          <p className="eyebrow mb-3 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-brand-primary" /> Help &amp; Documentation
          </p>
          <h1 className="text-5xl font-semibold text-ink-primary">How to use Epicure</h1>
          <p className="text-ink-secondary mt-3 text-lg max-w-xl">
            Everything you need to get the most from your Epicure experience — from searching restaurants to claiming deals.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-12 grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
        {/* Sidebar nav */}
        <aside className="hidden lg:block">
          <nav className="sticky top-24 space-y-1">
            <p className="eyebrow mb-3">Sections</p>
            {SECTIONS.map(s => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-3 px-3 py-2 text-sm font-serif text-ink-secondary hover:text-brand-deep hover:bg-cream-surface transition-colors"
              >
                <s.icon className="w-4 h-4 flex-shrink-0" /> {s.title}
              </a>
            ))}
            <hr className="divider my-3" />
            <a href="#faq" className="flex items-center gap-3 px-3 py-2 text-sm font-serif text-ink-secondary hover:text-brand-deep hover:bg-cream-surface transition-colors">
              <BookOpen className="w-4 h-4" /> FAQ &amp; Troubleshooting
            </a>
          </nav>
        </aside>

        {/* Main content */}
        <div className="space-y-12">
          {SECTIONS.map(s => (
            <section key={s.id} id={s.id}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-cream-surface border border-cream-border flex items-center justify-center">
                  <s.icon className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
                </div>
                <h2 className="text-3xl font-semibold text-ink-primary">{s.title}</h2>
              </div>
              <div className="bg-white border border-cream-border p-6">
                {s.content}
              </div>
            </section>
          ))}

          {/* FAQ */}
          <section id="faq">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-cream-surface border border-cream-border flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-brand-primary" strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl font-semibold text-ink-primary">FAQ &amp; Troubleshooting</h2>
            </div>
            <div className="space-y-2">
              {FAQS.map((f, i) => <Accordion key={i} q={f.q} a={f.a} />)}
            </div>
          </section>

          {/* Contact bar */}
          <div className="bg-cream-surface border border-cream-border p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-ink-primary">Still need help?</h3>
              <p className="text-ink-secondary text-sm mt-1">Our support team responds within 2 business hours.</p>
            </div>
            <a
              href="mailto:help@epicure.example.com"
              className="px-6 py-3 bg-brand-primary text-white font-serif text-sm font-medium tracking-wide hover:bg-brand-deep transition-colors whitespace-nowrap"
            >
              Contact Support →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
