import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Plus, Minus, ShoppingBag, RotateCcw, ArrowUpDown, Sparkles } from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  stock: number;
}

const INITIAL_CANTEEN_MENU: MenuItem[] = [
  { id: 'dosa', name: 'Masala Dosa', price: 45, stock: 8 },
  { id: 'meals', name: 'Veg Meals', price: 70, stock: 5 },
  { id: 'idli', name: 'Idli (2 pcs)', price: 30, stock: 12 },
  { id: 'coffee', name: 'Filter Coffee', price: 20, stock: 10 },
];

export function CanteenSystemPreview() {
  const [menu, setMenu] = useState<MenuItem[]>(INITIAL_CANTEEN_MENU);
  const [cart, setCart] = useState<Record<string, number>>({ dosa: 1, coffee: 1 });
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string }>({
    type: 'ok',
    text: 'JDBC MySQL link ready · Add items to test stock validation',
  });

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setFeedback({ type: 'ok', text: 'Cart updated · Bill recalculated' });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      if ((next[id] || 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  };

  const totalBill = menu.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);
  const totalCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  const handleCheckout = () => {
    if (totalCount === 0) {
      setFeedback({ type: 'err', text: 'Checkout blocked: cart is empty.' });
      return;
    }

    for (const item of menu) {
      const requested = cart[item.id] || 0;
      if (requested > item.stock) {
        setFeedback({
          type: 'err',
          text: `Insufficient stock for ${item.name} (${item.stock} left).`,
        });
        return;
      }
    }

    setMenu((prev) =>
      prev.map((item) => ({
        ...item,
        stock: item.stock - (cart[item.id] || 0),
      }))
    );
    setCart({});
    setFeedback({
      type: 'ok',
      text: `Checkout complete (₹${totalBill}) · MySQL stock levels updated`,
    });
  };

  const handleReset = () => {
    setMenu(INITIAL_CANTEEN_MENU);
    setCart({ dosa: 1, coffee: 1 });
    setFeedback({ type: 'ok', text: 'Inventory reset to initial stock' });
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5 text-zinc-100 select-none"
    >
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-zinc-800/90">
        <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
          <ShoppingBag className="w-3.5 h-3.5 text-[#3B82F6]" />
          <span>Canteen POS &amp; Stock Simulator</span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset canteen inventory"
          className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Menu & Stock Grid */}
      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {menu.map((item) => {
          const qty = cart[item.id] || 0;
          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800/90"
            >
              <div className="min-w-0">
                <div className="text-xs font-medium text-white truncate">{item.name}</div>
                <div className="mt-0.5 text-[11px] font-mono text-zinc-400 tabular-nums">
                  ₹{item.price} · Stock: {item.stock}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                  className="w-6 h-6 rounded-md bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-300 cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-4 text-center font-mono text-xs tabular-nums text-white">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(item.id)}
                  aria-label={`Add ${item.name}`}
                  className="w-6 h-6 rounded-md bg-zinc-800 hover:bg-[#2563EB] flex items-center justify-center text-zinc-200 cursor-pointer transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Checkout Bar */}
      <div className="mt-4 pt-3 border-t border-zinc-800/90 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-mono text-zinc-400 tabular-nums">
            Cart: {totalCount} items · Total: <span className="text-white font-medium">₹{totalBill}</span>
          </div>
          <div
            className={`mt-0.5 text-[11px] truncate ${
              feedback.type === 'err' ? 'text-rose-400' : 'text-[#60A5FA]'
            }`}
          >
            {feedback.text}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCheckout}
          className="px-3.5 py-2 text-xs font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          Checkout &amp; Update Stock
        </button>
      </div>
    </div>
  );
}

export function GravityFlipPreview() {
  const [inverted, setInverted] = useState(false);
  const [flips, setFlips] = useState(0);
  const [obstacleTick, setObstacleTick] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setInterval(() => {
      setObstacleTick((t) => (t + 1) % 100);
    }, 1800);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const triggerFlip = () => {
    setInverted((prev) => !prev);
    setFlips((f) => f + 1);
  };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full rounded-xl border border-zinc-200/90 bg-[#FAFAFB] p-4 flex flex-col justify-between select-none"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
        <span className="tabular-nums">Polarity: {inverted ? 'Ceiling (−g)' : 'Floor (+g)'}</span>
        <span className="tabular-nums">Flips: {flips}</span>
      </div>

      {/* Playable Gravity Arena */}
      <button
        type="button"
        onClick={triggerFlip}
        aria-label="Flip gravity in mini game preview"
        className="my-3 relative w-full h-28 rounded-lg bg-[#09090B] border border-zinc-800 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
      >
        {/* Top & Bottom Rails */}
        <div className="absolute inset-x-3 top-2.5 h-px bg-zinc-800" />
        <div className="absolute inset-x-3 bottom-2.5 h-px bg-zinc-800" />

        {/* Moving Obstacle Block */}
        <motion.div
          key={obstacleTick}
          initial={shouldReduceMotion ? { x: 120 } : { x: 260 }}
          animate={{ x: -30 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 1.75, ease: 'linear' }}
          className={`absolute w-3.5 h-7 rounded-xs bg-zinc-700 ${
            obstacleTick % 2 === 0 ? 'bottom-3' : 'top-3'
          }`}
        />

        {/* Runner Block */}
        <motion.div
          animate={{ y: inverted ? -54 : 0, rotate: inverted ? 180 : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.05 }
              : { type: 'spring', stiffness: 420, damping: 24 }
          }
          className="absolute left-7 bottom-3.5 w-6 h-6 rounded-md bg-[#2563EB] shadow-sm flex items-center justify-center"
        >
          <span className="w-1.5 h-1.5 rounded-xs bg-white" />
        </motion.div>

        <span className="absolute right-3 bottom-2 text-[10px] font-mono text-zinc-500">
          Tap to invert
        </span>
      </button>

      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-500">Interactive mechanics preview</span>
        <button
          type="button"
          onClick={triggerFlip}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#09090B] hover:bg-[#2563EB] rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowUpDown className="w-3 h-3" />
          <span>Flip Gravity</span>
        </button>
      </div>
    </div>
  );
}

const DECOR_THEMES = [
  { id: 'floral', label: 'Floral Stage', subtitle: 'Bespoke botanical arches & warm ambient drapery' },
  { id: 'lights', label: 'Canopy Lights', subtitle: 'Suspended filament grids for evening receptions' },
  { id: 'minimal', label: 'Minimal Ivory', subtitle: 'Clean architectural fabric & neutral florals' },
] as const;

export function CloudsDecoratorsPreview() {
  const [activeTheme, setActiveTheme] = useState(0);
  const current = DECOR_THEMES[activeTheme];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full rounded-xl border border-zinc-200/90 bg-[#FAFAFB] p-4 flex flex-col justify-between select-none"
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500">
        <span>Clouds Decorators</span>
        <span>StackBlitz · Codex</span>
      </div>

      {/* Mini Brand Site Frame */}
      <div className="my-3 rounded-lg border border-zinc-200 bg-white p-3.5">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-100">
          <span className="font-display text-xs font-semibold text-[#09090B]">
            Clouds Decorators
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
        </div>

        <div className="mt-3">
          <div className="text-xs font-medium text-[#09090B]">{current.label}</div>
          <p className="mt-1 text-[11px] text-zinc-500 leading-relaxed">{current.subtitle}</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1 bg-zinc-100 p-1 rounded-lg">
          {DECOR_THEMES.map((theme, idx) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => setActiveTheme(idx)}
              className={`px-2 py-1 text-[10px] font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                activeTheme === idx
                  ? 'bg-white text-[#09090B] shadow-xs'
                  : 'text-zinc-600 hover:text-[#09090B]'
              }`}
            >
              {theme.label}
            </button>
          ))}
        </div>
      </div>

      <div className="text-[11px] text-zinc-500">
        Event styling showcase built with Codex &amp; StackBlitz
      </div>
    </div>
  );
}
