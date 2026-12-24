import { Search, ShoppingBag } from 'lucide-react';

function Header({ onOpenBag }: { onOpenBag: () => void }) {
  return (
    <header className="flex items-center justify-between gap-3 text-cocoa">
      {/* Brand */}
      <a href="/" className="flex flex-col no-underline">
        <span className="font-heading text-2xl font-bold">
          TinkerBliss Treats
        </span>
        <span className="font-body text-xs">A Little Bliss in Every Bite</span>
      </a>

      {/* Header actions */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Search"
          className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-pink"
        >
          <Search size={20} strokeWidth={1.8} />
        </button>

        <button
          type="button"
          aria-label="Shopping cart"
          className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-pink"
          onClick={onOpenBag}
        >
          <ShoppingBag size={20} strokeWidth={1.8} />
        </button>
      </div>
    </header>
  );
}

export default Header;
