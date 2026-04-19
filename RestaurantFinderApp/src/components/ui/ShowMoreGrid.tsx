// ShowMoreGrid — Progressive disclosure with blurred peek
// HCI: Progressive Disclosure (Hick's Law), Visibility of System Status (N1),
//      Affordance (blur preview signals "more content exists below")
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import clsx from 'clsx';

interface ShowMoreGridProps<T> {
  items: T[];
  initialCount?: number;
  peekCount?: number;          // how many blurred "ghost" items to show in preview
  renderItem: (item: T, index: number) => React.ReactNode;
  gridClassName: string;       // pass the full grid/flex class string
  expandLabel?: string;
  collapseLabel?: string;
  /** Background colour for the gradient veil — should match page background */
  bgFrom?: string;
}

export function ShowMoreGrid<T>({
  items,
  initialCount = 6,
  peekCount = 3,
  renderItem,
  gridClassName,
  expandLabel = 'Discover More',
  collapseLabel = 'Show Less',
  bgFrom = '#FAFAF8',
}: ShowMoreGridProps<T>) {
  const [expanded, setExpanded] = useState(false);

  const hasMore = items.length > initialCount;

  // Visible items: first `initialCount` always shown
  const visibleItems = expanded ? items : items.slice(0, initialCount);

  // Peek items: items right after the initial cut, slightly blurred
  const peekItems = !expanded && hasMore
    ? items.slice(initialCount, initialCount + peekCount)
    : [];

  return (
    <div>
      {/* Primary visible grid */}
      <div className={gridClassName} role="list">
        {visibleItems.map((item, i) => (
          <div key={i} role="listitem">
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      {/* ── Show-More region ─────────────────────────────────── */}
      {!expanded && hasMore && (
        <div className="relative mt-5">
          {/* Blurred ghost peek grid — shows next row of items */}
          {peekItems.length > 0 && (
            <div
              className={clsx(gridClassName, 'pointer-events-none select-none')}
              aria-hidden="true"
              style={{ filter: 'blur(4px)', opacity: 0.55 }}
            >
              {peekItems.map((item, i) => (
                <div key={`peek-${i}`}>{renderItem(item, initialCount + i)}</div>
              ))}
            </div>
          )}

          {/* Gradient veil — fades from transparent → bg colour, sits on top of peek */}
          <div
            className="absolute inset-x-0 top-0 bottom-0 pointer-events-none"
            style={{
              background: `linear-gradient(to bottom, transparent 0%, ${bgFrom}CC 42%, ${bgFrom}F5 72%, ${bgFrom} 100%)`,
            }}
          />

          {/* Discover More button — centred over the veil */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-5 pt-12">
            <button
              onClick={() => setExpanded(true)}
              className="group flex items-center gap-2.5 px-8 py-3.5 bg-white border border-cream-border
                         text-ink-primary font-serif text-base font-semibold shadow-card
                         hover:border-brand-primary hover:text-brand-deep hover:shadow-card-hover
                         transition-all duration-300 active:scale-95"
              aria-label={`${expandLabel} — ${items.length - initialCount} more items`}
            >
              <span>{expandLabel}</span>
              <ChevronDown className="w-4 h-4 text-brand-primary group-hover:translate-y-0.5 transition-transform duration-200" />
              <span className="text-sm text-ink-muted font-normal ml-1">
                +{items.length - initialCount} more
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Collapse button — after expanding */}
      {expanded && hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => { setExpanded(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 text-sm text-ink-muted hover:text-brand-deep
                       font-serif transition-colors duration-200 underline underline-offset-4"
          >
            <ChevronUp className="w-4 h-4" /> {collapseLabel}
          </button>
        </div>
      )}
    </div>
  );
}
