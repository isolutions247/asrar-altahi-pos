import { Search, Plus, Minus, Trash2, Receipt, CreditCard, Banknote, Wallet, Globe, Bell, Utensils, ClipboardList, Package, Ticket, BarChart3, Settings, FileText, LogOut, ChevronRight } from "lucide-react";

const items = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, cat: "Mandi", note: "Tender, slow-roasted" },
  { name: "Mutton Kabsa", ar: "كبسة لحم", price: 45, cat: "Kabsa", note: "Aged basmati, saffron" },
  { name: "Beef Biryani", ar: "برياني لحم", price: 32, cat: "Biryani", note: "House masala blend" },
  { name: "Chicken Karahi", ar: "كرهي دجاج", price: 38, cat: "Karahi", note: "Wok-seared, ginger" },
  { name: "Tandoori Chicken", ar: "تندوري دجاج", price: 30, cat: "Grill", note: "Charcoal-fired clay" },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, cat: "Grill", note: "Chef's selection" },
  { name: "Tamees Bread", ar: "تميس", price: 4, cat: "Bread", note: "Stone-baked daily" },
  { name: "Mint Lemonade", ar: "ليمون نعناع", price: 12, cat: "Drinks", note: "House-pressed" },
];

const cart = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, qty: 2 },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, qty: 1 },
  { name: "Tamees Bread", ar: "تميس", price: 4, qty: 3 },
];

const cats = ["All", "Mandi", "Kabsa", "Biryani", "Karahi", "Grill", "Bread", "Drinks"];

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

export function Editorial() {
  const gross = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = 5;
  const total = gross - discount;
  const subtotal = total / 1.15;
  const vat = total - subtotal;

  return (
    <div className="min-h-screen w-full bg-[#fbf6ec] font-['Inter'] text-stone-800 antialiased">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Cormorant+Garamond:wght@400;500;600&display=swap" />

      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-[#1f2a23] text-stone-200 flex flex-col border-r border-stone-900">
          <div className="px-6 py-6 border-b border-stone-700/40">
            <div className="text-[10px] tracking-[0.32em] uppercase text-amber-400/80 font-semibold">Est. 2014 · Riyadh</div>
            <div className="font-['Playfair_Display'] font-black text-2xl text-white leading-tight mt-1">Asrar Altahi</div>
            <div className="font-['Playfair_Display'] italic text-amber-300/90 text-base leading-tight">Almomaiz</div>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-0.5">
            {nav.map((n) => (
              <button key={n.name} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] transition ${n.active ? "bg-amber-300/10 text-amber-200 font-semibold" : "text-stone-400 hover:text-stone-100"}`}>
                {n.active && <span className="w-0.5 h-5 -ml-1 bg-amber-300 rounded-full" />}
                <n.icon className="w-[16px] h-[16px]" strokeWidth={1.6} />
                <span className="font-['Cormorant_Garamond'] text-[15px]">{n.name}</span>
              </button>
            ))}
          </nav>
          <div className="mx-4 my-3 p-4 rounded-md bg-stone-900/40 border border-amber-500/20">
            <div className="text-[10px] tracking-[0.25em] uppercase text-amber-400/80 font-semibold">Today's Receipts</div>
            <div className="font-['Playfair_Display'] text-3xl text-amber-300 mt-1 tabular-nums">١٢٤٨<span className="text-sm font-sans text-amber-400/70 ms-1">ر.س</span></div>
            <div className="text-[11px] text-stone-400 mt-1 font-['Cormorant_Garamond'] italic">Across 42 covers · up 12%</div>
          </div>
          <div className="px-5 py-4 border-t border-stone-700/40 flex items-center gap-3 text-xs">
            <div className="w-8 h-8 rounded-full bg-amber-300 grid place-items-center text-stone-900 font-['Playfair_Display'] font-bold">A</div>
            <div className="flex-1"><div className="text-stone-100 font-semibold text-[13px]">Admin</div><div className="text-[10px] text-stone-500 tracking-wider uppercase">Manager</div></div>
            <LogOut className="w-4 h-4 text-stone-500" />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col overflow-hidden bg-[#fbf6ec]">
          {/* Header */}
          <header className="px-9 pt-7 pb-5 border-b border-stone-300/60 bg-[#fbf6ec]">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[10px] tracking-[0.32em] uppercase text-amber-700 font-semibold">Order ledger · No. ١٠٤٢</div>
                <h1 className="font-['Playfair_Display'] font-black text-4xl text-stone-900 leading-tight mt-1">The Bill of Fare</h1>
                <p className="font-['Cormorant_Garamond'] italic text-stone-500 text-base mt-0.5">Curate the guest's order with intent.</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input placeholder="Search the menu..." className="h-11 w-72 pl-9 pr-4 rounded-full bg-white border border-stone-300/80 text-sm placeholder:text-stone-400 focus:outline-none focus:border-amber-500 font-['Cormorant_Garamond']" />
                </div>
                <button className="h-11 px-4 rounded-full bg-white border border-stone-300/80 text-sm font-semibold flex items-center gap-1.5 text-stone-700"><Globe className="w-4 h-4" /> EN</button>
                <button className="h-11 w-11 grid place-items-center rounded-full bg-white border border-stone-300/80 text-stone-700 relative"><Bell className="w-4 h-4" /><span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-amber-500" /></button>
              </div>
            </div>
          </header>

          <div className="flex-1 grid grid-cols-[1fr_420px] overflow-hidden">
            <section className="overflow-y-auto px-9 py-6">
              {/* Categories — editorial tabs */}
              <div className="flex items-center gap-1 mb-7 border-b border-stone-300/60">
                {cats.map((c, i) => (
                  <button key={c} className={`relative px-4 py-3 text-sm transition ${i === 0 ? "text-stone-900 font-bold" : "text-stone-500 hover:text-stone-800"}`}>
                    <span className="font-['Cormorant_Garamond'] text-[17px] tracking-wide">{c}</span>
                    {i === 0 && <span className="absolute bottom-[-1px] left-3 right-3 h-0.5 bg-amber-600" />}
                  </button>
                ))}
              </div>

              <div className="flex items-baseline justify-between mb-4">
                <h2 className="font-['Playfair_Display'] text-2xl font-bold text-stone-900">House Selections</h2>
                <span className="font-['Cormorant_Garamond'] italic text-sm text-stone-500">Eight items shown</span>
              </div>

              <div className="grid grid-cols-2 gap-5">
                {items.map((it) => (
                  <div key={it.name} className="group bg-white rounded-md border border-stone-300/60 p-5 hover:shadow-[0_8px_30px_rgba(120,80,30,0.08)] hover:border-amber-500/50 transition cursor-pointer">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="text-[10px] tracking-[0.25em] uppercase text-amber-700 font-bold">{it.cat}</div>
                        <h3 className="font-['Playfair_Display'] font-bold text-stone-900 text-xl leading-tight mt-1">{it.name}</h3>
                        <div className="font-['Cormorant_Garamond'] text-stone-500 text-[15px] leading-tight" dir="rtl">{it.ar}</div>
                        <p className="font-['Cormorant_Garamond'] italic text-stone-500 text-sm mt-2">{it.note}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-['Playfair_Display'] font-black text-3xl text-stone-900 tabular-nums leading-none">{it.price.toFixed(2)}</div>
                        <div className="text-[11px] tracking-widest uppercase text-stone-500 mt-0.5">ر.س · SAR</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-dashed border-stone-300">
                      <span className="text-[11px] text-stone-400 italic font-['Cormorant_Garamond']">VAT included · ١٥٪</span>
                      <button className="px-4 h-9 rounded-full bg-stone-900 text-amber-100 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 hover:bg-amber-700 transition">
                        Add <Plus className="w-3.5 h-3.5" strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside className="border-l border-stone-300/60 bg-white/70 flex flex-col overflow-hidden">
              <div className="px-7 py-4 border-b border-stone-300/60 shrink-0">
                <div className="text-[10px] tracking-[0.32em] uppercase text-amber-700 font-semibold">The Account</div>
                <h2 className="font-['Playfair_Display'] font-black text-xl text-stone-900 leading-tight mt-0.5">Table Seven</h2>
                <p className="font-['Cormorant_Garamond'] italic text-stone-500 text-xs">Dine-in · 2 guests</p>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto px-7 py-4 space-y-3">
                {cart.map((c) => (
                  <div key={c.name} className="pb-3 border-b border-dashed border-stone-300 last:border-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-['Playfair_Display'] font-bold text-stone-900 text-[16px] leading-tight">{c.name}</h3>
                      <div className="font-['Playfair_Display'] font-bold tabular-nums text-stone-900 text-lg">{(c.price * c.qty).toFixed(2)}</div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <div className="font-['Cormorant_Garamond'] text-stone-500 text-sm" dir="rtl">{c.ar}</div>
                      <div className="text-[11px] text-stone-400 tabular-nums font-['Cormorant_Garamond']">{c.qty} × {c.price.toFixed(2)}</div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <button className="w-7 h-7 grid place-items-center rounded-full border border-stone-300 text-stone-600 hover:border-amber-600 hover:text-amber-700"><Minus className="w-3 h-3" strokeWidth={2.5} /></button>
                      <span className="text-sm font-semibold w-5 text-center tabular-nums">{c.qty}</span>
                      <button className="w-7 h-7 grid place-items-center rounded-full bg-stone-900 text-amber-100"><Plus className="w-3 h-3" strokeWidth={2.5} /></button>
                      <button className="ms-auto text-xs text-stone-400 hover:text-rose-600 flex items-center gap-1 font-['Cormorant_Garamond'] italic"><Trash2 className="w-3 h-3" /> remove</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-7 py-4 border-t border-stone-300/60 bg-[#f5ecdc] shadow-[0_-12px_24px_-12px_rgba(120,80,30,0.15)] shrink-0">
                <div className="space-y-1.5 text-sm mb-5 font-['Cormorant_Garamond'] text-[15px]">
                  <div className="flex justify-between text-stone-600"><span>Subtotal</span><span className="tabular-nums">{subtotal.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between text-stone-600"><span>Value-Added Tax (15%)</span><span className="tabular-nums">{vat.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between text-amber-800"><span>Courtesy discount</span><span className="tabular-nums">−{discount.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between items-end pt-3 mt-2 border-t border-stone-400/50">
                    <span className="font-['Playfair_Display'] font-bold text-stone-900 text-lg">Total Due</span>
                    <span className="font-['Playfair_Display'] font-black text-stone-900 tabular-nums text-3xl leading-none">{total.toFixed(2)}<span className="text-sm font-sans font-semibold text-stone-500 ms-1">ر.س</span></span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <button className="h-12 rounded-md border-2 border-stone-900 bg-stone-900 text-amber-100 font-['Cormorant_Garamond'] font-semibold text-[13px] flex flex-col items-center justify-center gap-0.5"><Banknote className="w-4 h-4" /> Cash</button>
                  <button className="h-12 rounded-md border border-stone-300 bg-white text-stone-600 font-['Cormorant_Garamond'] font-semibold text-[13px] flex flex-col items-center justify-center gap-0.5"><CreditCard className="w-4 h-4" /> Card</button>
                  <button className="h-12 rounded-md border border-stone-300 bg-white text-stone-600 font-['Cormorant_Garamond'] font-semibold text-[13px] flex flex-col items-center justify-center gap-0.5"><Wallet className="w-4 h-4" /> Wallet</button>
                </div>

                <button className="w-full h-12 rounded-md bg-amber-700 text-amber-50 font-['Cormorant_Garamond'] font-bold text-base tracking-wider hover:bg-amber-800 transition flex items-center justify-center gap-2">
                  Settle the Account <ChevronRight className="w-4 h-4" />
                </button>
                <p className="text-center text-[11px] text-stone-400 italic font-['Cormorant_Garamond'] mt-3">Receipt printed in English & العربية</p>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
