import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { describe, getItem, unitPrice } from '../data/store.js';

// The Apex Mobile cart: phones, accessories and trade-in credit lines.
const OrderContext = createContext(null);
const STORAGE_KEY = 'apex-mobile-cart-v1';
export const MAX_QTY = 5;

/** One line per distinct product + configuration, so "16 Pro · 256 GB" and "16 Pro · 512 GB" stay separate. */
const lineKey = (id, opts) =>
  [
    id,
    opts.storage || '',
    opts.colour || '',
    opts.condition || '',
    opts.option || '',
    opts.care ? 'care' : '',
    (opts.note || '').trim().toLowerCase(),
    (opts.trade || '').trim().toLowerCase(),
    opts.credit || '',
  ].join('|');

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((l) => getItem(l.id) && l.qty > 0) : [];
  } catch {
    return [];
  }
}

function reducer(lines, a) {
  switch (a.type) {
    case 'add': {
      const key = lineKey(a.id, a.opts);
      const single = getItem(a.id)?.kind === 'trade'; // a trade-in is always one phone
      const found = lines.find((l) => l.key === key);
      if (found) return single ? lines : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(MAX_QTY, l.qty + a.qty) } : l));
      return [...lines, { key, id: a.id, opts: a.opts, qty: single ? 1 : Math.min(MAX_QTY, a.qty) }];
    }
    case 'qty':
      return lines.map((l) => (l.key === a.key ? { ...l, qty: Math.min(MAX_QTY, a.qty) } : l)).filter((l) => l.qty > 0);
    case 'remove':
      return lines.filter((l) => l.key !== a.key);
    case 'clear':
      return [];
    default:
      return lines;
  }
}

export function OrderProvider({ children }) {
  const [raw, dispatch] = useReducer(reducer, undefined, load);
  const [open, setOpen] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
    } catch {
      /* storage unavailable: the cart still works in memory */
    }
  }, [raw]);

  const add = useCallback((id, opts, qty = 1) => {
    dispatch({ type: 'add', id, opts, qty });
    setBump((b) => b + 1);
  }, []);
  const setQty = useCallback((key, qty) => dispatch({ type: 'qty', key, qty }), []);
  const remove = useCallback((key) => dispatch({ type: 'remove', key }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const openOrder = useCallback(() => setOpen(true), []);
  const closeOrder = useCallback(() => setOpen(false), []);

  const value = useMemo(() => {
    const lines = raw.map((l) => {
      const item = getItem(l.id);
      const unit = unitPrice(item, l.opts);
      return { ...l, item, unit, total: unit * l.qty, summary: describe(item, l.opts) };
    });
    const goods = lines.filter((l) => l.item.kind !== 'trade');
    const goodsTotal = goods.reduce((n, l) => n + l.total, 0);
    const credit = -lines.filter((l) => l.item.kind === 'trade').reduce((n, l) => n + l.total, 0);
    return {
      lines,
      count: goods.reduce((n, l) => n + l.qty, 0),
      goodsTotal,
      // trade-in credit can reduce the order to zero, never below
      credit: Math.min(credit, goodsTotal),
      subtotal: Math.max(0, goodsTotal - credit),
      hasGoods: goods.length > 0,
      open,
      bump,
      add,
      setQty,
      remove,
      clear,
      openOrder,
      closeOrder,
    };
  }, [raw, open, bump, add, setQty, remove, clear, openOrder, closeOrder]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export const useOrder = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside <OrderProvider>');
  return ctx;
};
