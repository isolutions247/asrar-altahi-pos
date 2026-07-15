import { Search, Plus, Minus, Trash2, Receipt, CreditCard, Banknote, Wallet, Globe, Bell, LayoutGrid, Utensils, ClipboardList, Package, Ticket, BarChart3, Settings, FileText, LogOut, Zap, ArrowRight } from "lucide-react";

const items = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, cat: "Mandi" },
  { name: "Mutton Kabsa", ar: "كبسة لحم", price: 45, cat: "Kabsa" },
  { name: "Beef Biryani", ar: "برياني لحم", price: 32, cat: "Biryani" },
  { name: "Chicken Karahi", ar: "كرهي دجاج", price: 38, cat: "Karahi" },
  { name: "Tandoori Chicken", ar: "تندوري دجاج", price: 30, cat: "Grill" },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, cat: "Grill" },
  { name: "Tamees Bread", ar: "تميس", price: 4, cat: "Bread" },
  { name: "Mint Lemonade", ar: "ليمون نعناع", price: 12, cat: "Drinks" },
];

const cart = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, qty: 2 },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, qty: 1 },
  { name: "Tamees Bread", ar: "تميس", price: 4, qty: 3 },
];

const cats = [
  { name: "All", count: 64 }, { name: "Mandi", count: 8 }, { name: "Kabsa", count: 6 },
  { name: "Biryani", count: 5 }, { name: "Karahi", count: 7 }, { name: "Grill", count: 9 },
  { name: "Bread", count: 4 }, { name: "Drinks", count: 12 },
];

const nav = [
  { name: "Billing", icon: Receipt, active: true },
  { name: "Menu", icon: Utensils },
  { name: "Tickets", icon: Ticket },
  { name: "Inventory", icon: Package },
  { name: "Orders", icon: ClipboardList },
  { name: "Reports", icon: BarChart3 },
  { name: "Documents", icon: FileText },
  { name: "Settings", icon: Settings },
];

export function Onyx() {
  const gross = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = 5;
  const total = gross - discount;
  const subtotal = total / 1.15;
  const vat = total - subtotal;

  return (
    <div className="min-h-screen w-full bg-[#0a0d12] font-['Inter'] text-zinc-200 antialiased relative overflow-hidden">
      {/* glow orbs */}
      <div className="pointer-events-none absolute -top-40 -right-40 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl" />

      <div className="flex h-screen relative">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-zinc-950/80 backdrop-blur-xl border-r border-zinc-800/80 flex flex-col">
          <div className="px-5 py-5 border-b border-zinc-800/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 grid place-items-center text-zinc-900 font-black shadow-lg shadow-emerald-500/40">A</div>
              <div className="leading-tight">
                <div className="font-bold text-white text-[15px]">Asrar Altahi</div>
                <div className="text-[10px] text-emerald-400 font-mono tracking-[0.18em]">ALMOMAIZ · POS</div>
              </div>
            </div>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-0.5">
            {nav.map((n) => (
              <button key={n.name} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition relative ${n.active ? "bg-emerald-500/10 text-emerald-300" : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"}`}>
                {n.active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />}
                <n.icon className="w-[18px] h-[18px]" strokeWidth={2} />
                <span>{n.name}</span>
              </button>
            ))}
          </nav>
          <div className="m-3 rounded-xl p-4 bg-gradient-to-br from-emerald-500/10 to-zinc-900 border border-emerald-500/20 relative overflow-hidden">
            <Zap className="absolute -right-2 -top-2 w-16 h-16 text-emerald-500/10" strokeWidth={1.5} />
            <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold font-mono">Today / اليوم</div>
            <div className="text-2xl font-black text-white mt-1 tabular-nums">١٢٤٨<span className="text-sm font-semibold text-emerald-400 ms-1">ر.س</span></div>
            <div className="text-xs text-emerald-300/70 mt-0.5 font-mono">42 ord · ↑12%</div>
          </div>
          <div className="px-4 py-3 border-t border-zinc-800/80 flex items-center gap-2 text-xs">
            <div className="w-7 h-7 rounded-full bg-emerald-500/20 ring-2 ring-emerald-500/40 grid place-items-center text-emerald-300 font-bold">A</div>
            <div className="flex-1"><div className="text-zinc-100 font-semibold text-[13px]">Admin</div><div className="text-[10px] text-zinc-500 font-mono">MANAGER</div></div>
            <LogOut className="w-4 h-4 text-zinc-500" />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="h-16 px-7 flex items-center gap-4 border-b border-zinc-800/80 bg-zinc-950/40 backdrop-blur">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold font-mono">// Billing</div>
              <div className="text-lg font-bold text-white leading-tight font-mono">ORD-١٠٤٢</div>
            </div>
            <div className="flex-1 max-w-md mx-auto relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input placeholder="Search menu... ابحث في القائمة" className="w-full h-10 pl-9 pr-4 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500" />
              <kbd className="hidden md:block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-zinc-500 border border-zinc-700 rounded px-1.5 py-0.5 font-mono">⌘K</kbd>
            </div>
            <div className="flex items-center gap-2">
              <button className="h-10 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm font-semibold flex items-center gap-1.5 text-zinc-300"><Globe className="w-4 h-4" /> EN</button>
              <button className="h-10 w-10 grid place-items-center rounded-lg bg-zinc-900 border border-zinc-800 relative text-zinc-300"><Bell className="w-4 h-4" /><span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,1)]" /></button>
            </div>
          </header>

          <div className="flex-1 grid grid-cols-[1fr_400px] overflow-hidden">
            <section className="overflow-y-auto p-7">
              <div className="flex gap-2 flex-wrap mb-6">
                {cats.map((c, i) => (
                  <button key={c.name} className={`h-9 px-4 rounded-lg text-xs font-bold uppercase tracking-wider border flex items-center gap-2 transition ${i === 0 ? "bg-emerald-400 text-zinc-900 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.4)]" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-100 hover:border-zinc-700"}`}>
                    {c.name}<span className={`text-[10px] font-mono ${i === 0 ? "text-zinc-700" : "text-zinc-600"}`}>·{c.count}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                {items.map((it) => (
                  <div key={it.name} className="group relative bg-zinc-900/60 backdrop-blur rounded-2xl border border-zinc-800 p-4 hover:border-emerald-500/50 hover:bg-zinc-900 transition cursor-pointer overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">{it.cat}</span>
                      <button className="w-8 h-8 rounded-lg bg-emerald-400 text-zinc-900 grid place-items-center opacity-0 group-hover:opacity-100 transition shadow-[0_0_15px_rgba(52,211,153,0.6)]"><Plus className="w-4 h-4" strokeWidth={3} /></button>
                    </div>
                    <div className="mt-6">
                      <div className="font-bold text-white text-[15px] leading-tight">{it.name}</div>
                      <div className="text-[12px] text-zinc-500 leading-tight mt-0.5" dir="rtl">{it.ar}</div>
                    </div>
                    <div className="flex items-end justify-between mt-4 pt-3 border-t border-zinc-800">
                      <div>
                        <div className="text-[9px] font-mono uppercase text-zinc-600 tracking-wider">Price</div>
                        <div className="text-xl font-black text-white tabular-nums leading-none mt-0.5">{it.price.toFixed(2)}<span className="text-xs font-semibold text-emerald-400 ms-1">ر.س</span></div>
                      </div>
                      <div className="text-[10px] font-mono text-zinc-600">incl VAT</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside className="border-l border-zinc-800/80 bg-zinc-950/60 backdrop-blur flex flex-col overflow-hidden">
              <div className="px-6 py-5 border-b border-zinc-800/80 flex items-center justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold font-mono">// Order</div>
                  <div className="font-bold text-white">Table 7 · Dine-in</div>
                </div>
                <button className="w-9 h-9 grid place-items-center rounded-lg bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/20"><Trash2 className="w-4 h-4" /></button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-2">
                {cart.map((c) => (
                  <div key={c.name} className="bg-zinc-900/60 rounded-xl p-3 border border-zinc-800 flex gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-[13px] text-white truncate">{c.name}</div>
                      <div className="text-[11px] text-zinc-500" dir="rtl">{c.ar}</div>
                      <div className="text-[11px] font-mono text-emerald-400 mt-1 tabular-nums">{c.price.toFixed(2)} × {c.qty}</div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <div className="font-black text-sm tabular-nums text-white">{(c.price * c.qty).toFixed(2)}</div>
                      <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                        <button className="w-6 h-6 grid place-items-center rounded text-zinc-400 hover:text-white"><Minus className="w-3 h-3" strokeWidth={3} /></button>
                        <span className="text-xs font-bold w-5 text-center tabular-nums text-white">{c.qty}</span>
                        <button className="w-6 h-6 grid place-items-center rounded bg-emerald-400 text-zinc-900"><Plus className="w-3 h-3" strokeWidth={3} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-zinc-800/80 bg-zinc-950">
                <div className="space-y-1.5 text-sm mb-4 font-mono">
                  <div className="flex justify-between text-zinc-500"><span>SUBTOTAL</span><span className="tabular-nums text-zinc-300">{subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-zinc-500"><span>VAT 15%</span><span className="tabular-nums text-zinc-300">{vat.toFixed(2)}</span></div>
                  <div className="flex justify-between text-rose-400"><span>DISCOUNT</span><span className="tabular-nums">−{discount.toFixed(2)}</span></div>
                  <div className="flex justify-between items-end pt-3 mt-2 border-t border-dashed border-zinc-800">
                    <span className="font-bold text-white text-base">TOTAL</span>
                    <span className="text-3xl font-black text-emerald-400 tabular-nums leading-none drop-shadow-[0_0_12px_rgba(52,211,153,0.5)]">{total.toFixed(2)}<span className="text-sm ms-1">ر.س</span></span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <button className="h-11 rounded-lg border border-emerald-400 bg-emerald-400/10 text-emerald-300 font-bold text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-0.5"><Banknote className="w-4 h-4" /> Cash</button>
                  <button className="h-11 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-500 font-semibold text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-0.5"><CreditCard className="w-4 h-4" /> Card</button>
                  <button className="h-11 rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-500 font-semibold text-[11px] uppercase tracking-wider flex flex-col items-center justify-center gap-0.5"><Wallet className="w-4 h-4" /> STC</button>
                </div>

                <button className="w-full h-12 rounded-lg bg-emerald-400 text-zinc-900 font-black text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(52,211,153,0.5)] hover:shadow-[0_0_40px_rgba(52,211,153,0.7)] transition flex items-center justify-center gap-2">
                  Place Order <ArrowRight className="w-4 h-4" strokeWidth={3} />
                </button>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
