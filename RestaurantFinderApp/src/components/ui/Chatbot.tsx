// Chatbot — Mini AI assistant (HCI: Help & Documentation, N10, S3 Feedback)
// Simple rule-based responses — demonstrates the HCI pattern
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import clsx from 'clsx';
import { RESTAURANTS } from '../../data/restaurants';

interface Message {
  id: string;
  role: 'bot' | 'user';
  text: string;
}

// Simple rule-based response engine
function getResponse(input: string): string {
  const q = input.toLowerCase().trim();

  if (q === 'reset') return '__RESET__';

  // Greetings
  if (/^(hi|hello|hey|howdy|good\s*(morning|evening|afternoon))/.test(q))
    return 'Hello! 👋 I\'m Epicure\'s assistant. I can help you find restaurants, understand features, or answer booking questions. What would you like to know?';

  // Search
  if (/how.*(search|find|discover)/.test(q) || /where.*search/.test(q))
    return 'Use the search bar on the home page or the Discover page. Type a cuisine (e.g. "Japanese"), a dish, or a restaurant name and press Enter. You can also filter by price, rating, and distance.';

  // Reservation / booking
  if (/(reserv|book|table)/.test(q))
    return 'Open any restaurant page and click "Reserve a Table". The wizard will guide you through selecting a date, time, party size, and your contact details. You\'ll get a confirmation number at the end.';

  // Favourites
  if (/(favourite|saved|wishlist|heart)/.test(q))
    return 'Click the ♥ icon on any restaurant card or detail page to save it. View all your saved restaurants under "Saved" in the top navigation.';

  // Deals
  if (/(deal|discount|offer|promo|cheap)/.test(q))
    return 'Head to the Deals page (top nav) for flash sales, weekend specials, and members-only offers. Deals refresh weekly!';

  // Ratings / reviews
  if (/(rating|review|star|verified)/.test(q))
    return 'Visit the Reviews page to browse all community reviews. You can filter by minimum star rating or show only verified-diner reviews. Ratings are the average of all reviews.';

  // Awards / trending
  if (/(award|michelin|trending|popular|best)/.test(q))
    return 'The Awards page showcases Michelin-starred restaurants, trending picks by booking velocity, and community favourites. Check it out via the top nav!';

  // Keyboard shortcuts
  if (/(shortcut|keyboard|hotkey|key)/.test(q))
    return 'Press ? anywhere to open the shortcuts panel. Default shortcuts include: "g d" → Discover, "g f" → Favourites, "/" → Focus search. All are customisable!';

  // Restaurant hours
  const nameMatch = RESTAURANTS.find(r =>
    q.includes(r.name.toLowerCase()) || q.includes(r.cuisine.toLowerCase())
  );
  if (nameMatch && /(open|close|hour|time)/.test(q))
    return `${nameMatch.name} is currently ${nameMatch.isOpen ? `open until ${nameMatch.openUntil}` : 'closed'}. You can see full opening hours on its detail page.`;

  // Specific restaurant
  if (nameMatch)
    return `${nameMatch.name} is a ${nameMatch.cuisine} restaurant rated ${nameMatch.rating}★ with ${nameMatch.reviewCount.toLocaleString()} reviews. Price: ${'$'.repeat(nameMatch.priceLevel)}. Click here to view: /restaurant/${nameMatch.id}`;

  // Docs
  if (/(help|docs|documentation|guide|how to)/.test(q))
    return 'Visit the Docs page (top nav) for a full guide on searching, filtering, favourites, shortcuts, and more. There\'s also a FAQ section for common issues.';

  // Goodbye
  if (/(bye|goodbye|thanks|thank you|cheers)/.test(q))
    return 'You\'re welcome! Enjoy your dining experience with Epicure. 🍽️';

  return 'I\'m not sure about that yet. Try asking about searching for restaurants, making reservations, deals, reviews, or keyboard shortcuts. Or visit our Docs page for a full guide.';
}

let msgCounter = 0;
const uid = () => `msg-${++msgCounter}`;

const INITIAL: Message[] = [
  {
    id: uid(),
    role: 'bot',
    text: 'Welcome to Epicure! 🍽️ I can help you find restaurants, understand features, or answer booking questions. What can I help you with today?',
  },
];

export function Chatbot() {
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [input,    setInput]    = useState('');
  const [typing,   setTyping]   = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = () => {
    const text = input.trim();
    if (!text) return;
    const response = getResponse(text);
    if (response === '__RESET__') {
      setMessages(INITIAL);
      setInput('');
      return;
    }
    const userMsg: Message = { id: uid(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { id: uid(), role: 'bot', text: response }]);
    }, 700 + Math.random() * 400);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const SUGGESTIONS = ['Find a Japanese restaurant', 'How do I make a reservation?', 'What deals are available?'];

  return (
    <>
      {/* Toggle bubble */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className={clsx(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-modal flex items-center justify-center transition-all duration-300',
          open ? 'bg-brand-deep text-white' : 'bg-brand-primary text-white hover:bg-brand-deep',
        )}
      >
        {open
          ? <X className="w-6 h-6" />
          : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          className="fixed bottom-24 right-6 z-50 w-[340px] max-w-[calc(100vw-3rem)] bg-white border border-cream-border shadow-modal flex flex-col animate-slide-up"
          style={{ maxHeight: 'min(520px, calc(100vh - 120px))' }}
          role="dialog"
          aria-label="Epicure chat assistant"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-cream-border bg-cream-surface flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-base font-semibold text-ink-primary font-serif">Epicure Assistant</p>
              <p className="text-xs text-ink-muted">Ask me anything about restaurants</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map(m => (
              <div
                key={m.id}
                className={clsx('flex items-end gap-2', m.role === 'user' ? 'flex-row-reverse' : '')}
              >
                <div className={clsx(
                  'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0',
                  m.role === 'bot' ? 'bg-brand-primary' : 'bg-cream-elevated border border-cream-border'
                )}>
                  {m.role === 'bot'
                    ? <Bot className="w-3.5 h-3.5 text-white" />
                    : <User className="w-3.5 h-3.5 text-ink-muted" />}
                </div>
                <div className={clsx(
                  'rounded-sm px-3 py-2 max-w-[80%] text-sm leading-relaxed font-serif',
                  m.role === 'bot'
                    ? 'bg-cream-surface text-ink-secondary border border-cream-border'
                    : 'bg-brand-primary text-white'
                )}>
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-2">
                <div className="w-7 h-7 rounded-full bg-brand-primary flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-cream-surface border border-cream-border px-3 py-2 text-sm text-ink-muted font-serif">
                  <span className="animate-pulse">Typing…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick suggestions — only if ≤ 2 messages shown */}
          {messages.length <= 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  onClick={() => { setInput(s); }}
                  className="text-xs px-2.5 py-1 bg-cream-surface border border-cream-border text-ink-muted
                             hover:text-brand-deep hover:border-brand-primary transition-colors font-serif"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="flex items-center gap-2 px-3 py-3 border-t border-cream-border flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKey}
              placeholder="Ask a question…"
              aria-label="Type your message"
              className="flex-1 bg-cream-surface border border-cream-border px-3 py-2 text-sm font-serif
                         text-ink-primary placeholder:text-ink-light outline-none focus:border-brand-primary transition-colors"
            />
            <button
              onClick={send}
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-9 h-9 flex items-center justify-center bg-brand-primary text-white
                         hover:bg-brand-deep transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
