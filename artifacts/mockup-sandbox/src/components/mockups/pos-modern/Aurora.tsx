import { Search, Plus, Minus, Trash2, Receipt, CreditCard, Banknote, Wallet, Globe, Bell, ChevronRight, LayoutGrid, Utensils, ClipboardList, Package, Ticket, BarChart3, Settings, FileText, LogOut } from "lucide-react";

const items = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, cat: "Mandi", emoji: "🍗" },
  { name: "Mutton Kabsa", ar: "كبسة لحم", price: 45, cat: "Kabsa", emoji: "🍖" },
  { name: "Beef Biryani", ar: "برياني لحم", price: 32, cat: "Biryani", emoji: "🍛" },
  { name: "Chicken Karahi", ar: "كرهي دجاج", price: 38, cat: "Karahi", emoji: "🥘" },
  { name: "Tandoori Chicken", ar: "تندوري دجاج", price: 30, cat: "Grill", emoji: "🍗" },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, cat: "Grill", emoji: "🍢" },
  { name: "Tamees Bread", ar: "تميس", price: 4, cat: "Bread", emoji: "🥖" },
  { name: "Mint Lemonade", ar: "ليمون نعناع", price: 12, cat: "Drinks", emoji: "🥤" },
];

const cart = [
  { name: "Chicken Mandi", ar: "مندي دجاج", price: 28, qty: 2 },
  { name: "Mix Grill", ar: "مشاوي مشكلة", price: 55, qty: 1 },
  { name: "Tamees Bread", ar: "تميس", price: 4, qty: 3 },
];

const cats = [
  { name: "All", icon: LayoutGrid, count: 64 },
  { name: "Mandi", icon: Utensils, count: 8 },
  { name: "Kabsa", icon: Utensils, count: 6 },
  { name: "Biryani", icon: Utensils, count: 5 },
  { name: "Karahi", icon: Utensils, count: 7 },
  { name: "Grill", icon: Utensils, count: 9 },
  { name: "Bread", icon: Utensils, count: 4 },
  { name: "Drinks", icon: Utensils, count: 12 },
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

export function Aurora() {
  const gross = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = 5;
  const total = gross - discount;
  const subtotal = total / 1.15;
  const vat = total - subtotal;

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-emerald-50 via-white to-amber-50 font-['Inter'] text-slate-800 antialiased">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="w-64 shrink-0 bg-white/70 backdrop-blur-xl border-r border-emerald-100/80 flex flex-col">
          <div className="px-5 py-5 border-b border-emerald-100/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-700 grid place-items-center text-white font-black shadow-lg shadow-emerald-500/30">A</div>
              <div className="leading-tight">
                <div className="font-bold text-slate-900 text-[15px]">Asrar Altahi</div>
                <div className="text-[11px] text-emerald-600 font-medium tracking-wide">ALMOMAIZ · POS</div>
              </div>
            </div>
          </div>
          <nav className="flex-1 px-3 py-4 space-y-1">
            {nav.map((n) => (
              <button key={n.name} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${n.active ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/25" : "text-slate-600 hover:bg-emerald-50"}`}>
                <n.icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                <span>{n.name}</span>
                {n.active && <ChevronRight className="w-4 h-4 ms-auto" />}
              </button>
            ))}
          </nav>
          <div className="m-3 rounded-2xl p-4 bg-gradient-to-br from-emerald-100 to-amber-100/60 border border-emerald-200/60">
            <div className="text-[11px] uppercase tracking-wider text-emerald-700 font-bold">Today</div>
            <div className="text-2xl font-black text-emerald-900 mt-1 tabular-nums">١٢٤٨ <span className="text-sm font-semibold text-emerald-700">ر.س</span></div>
            <div className="text-xs text-emerald-700/80 mt-0.5">42 orders · ↑ 12%</div>
          </div>
          <div className="px-4 py-3 border-t border-emerald-100/80 flex items-center gap-2 text-xs text-slate-500">
            <div className="w-7 h-7 rounded-full bg-emerald-100 grid place-items-center text-emerald-700 font-bold">A</div>
            <div className="flex-1"><div className="text-slate-700 font-semibold text-[13px]">Admin</div><div className="text-[10px]">Manager</div></div>
            <LogOut className="w-4 h-4" />
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Top bar */}
          <header className="h-16 px-7 flex items-center gap-4 border-b border-emerald-100/60 bg-white/40 backdrop-blur">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-emerald-600 font-bold">Billing</div>
              <div className="text-lg font-bold text-slate-900 leading-tight">New Order #ORD-١٠٤٢</div>
            </div>
            <div className="flex-1 max-w-md mx-auto relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input placeholder="Search menu... ابحث في القائمة" className="w-full h-10 pl-9 pr-4 rounded-full bg-white/80 border border-emerald-100 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
            </div>
            <div className="flex items-center gap-2">
              <button className="h-10 px-3 rounded-full bg-white border border-emerald-100 text-sm font-semibold flex items-center gap-1.5"><Globe className="w-4 h-4" /> EN</button>
              <button className="h-10 w-10 grid place-items-center rounded-full bg-white border border-emerald-100 relative"><Bell className="w-4 h-4" /><span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-rose-400" /></button>
            </div>
          </header>

          <div className="flex-1 grid grid-cols-[1fr_400px] overflow-hidden">
            {/* Menu panel */}
            <section className="overflow-y-auto p-7">
              {/* Category chips */}
              <div className="flex gap-2 flex-wrap mb-6">
                {cats.map((c, i) => (
                  <button key={c.name} className={`h-10 pl-3 pr-4 rounded-full text-sm font-semibold border flex items-center gap-2 transition ${i === 0 ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-700 border-emerald-100 hover:border-emerald-300"}`}>
                    <c.icon className="w-4 h-4" />
                    {c.name}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${i === 0 ? "bg-white/20 text-white" : "bg-emerald-50 text-emerald-700"}`}>{c.count}</span>
                  </button>
                ))}
              </div>

              {/* Item grid */}
              <div className="grid grid-cols-3 gap-4">
                {items.map((it) => (
                  <div key={it.name} className="group relative bg-white rounded-3xl border border-emerald-100/80 p-4 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-0.5 transition cursor-pointer">
                    <div className="aspect-square rounded-2xl bg-gradient-to-br from-emerald-50 to-amber-50 grid place-items-center text-5xl mb-3">{it.emoji}</div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900 text-[14px] leading-tight truncate">{it.name}</div>
                        <div className="text-[12px] text-slate-500 leading-tight" dir="rtl">{it.ar}</div>
                      </div>
                      <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">{it.cat}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-dashed border-emerald-100">
                      <div className="text-lg font-black text-slate-900 tabular-nums">{it.price.toFixed(2)} <span className="text-xs font-semibold text-slate-500">ر.س</span></div>
                      <button className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 text-white grid place-items-center shadow-md shadow-emerald-500/30 group-hover:scale-110 transition"><Plus className="w-4 h-4" strokeWidth={3} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Cart */}
            <aside className="border-l border-emerald-100/60 bg-white/60 backdrop-blur flex flex-col overflow-hidden">
              <div className="px-6 py-5 border-b border-emerald-100/60 flex items-center justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-600 font-bold">Current Order</div>
                  <div className="font-bold text-slate-900">Table 7 · Dine-in</div>
                </div>
                <button className="w-9 h-9 grid place-items-center rounded-full bg-rose-50 text-rose-500 hover:bg-rose-100"><Trash2 className="w-4 h-4" /></button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {cart.map((c) => (
                  <div key={c.name} className="bg-white rounded-2xl p-3 border border-emerald-100 flex gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-50 to-amber-50 grid place-items-center text-2xl shrink-0">🍽️</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-[13px] text-slate-900 truncate">{c.name}</div>
                      <div className="text-[11px] text-slate-500" dir="rtl">{c.ar}</div>
                      <div className="text-[12px] font-bold text-emerald-700 mt-0.5 tabular-nums">{c.price.toFixed(2)} ر.س</div>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <div className="font-bold text-sm tabular-nums text-slate-900">{(c.price * c.qty).toFixed(2)}</div>
                      <div className="flex items-center gap-1.5 bg-emerald-50 rounded-full p-0.5">
                        <button className="w-6 h-6 grid place-items-center rounded-full bg-white text-emerald-700 shadow-sm"><Minus className="w-3 h-3" strokeWidth={3} /></button>
                        <span className="text-xs font-bold w-4 text-center tabular-nums">{c.qty}</span>
                        <button className="w-6 h-6 grid place-items-center rounded-full bg-emerald-600 text-white"><Plus className="w-3 h-3" strokeWidth={3} /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-emerald-100/60 bg-gradient-to-b from-transparent to-emerald-50/40">
                <div className="space-y-1.5 text-sm mb-4">
                  <div className="flex justify-between text-slate-600"><span>Subtotal</span><span className="tabular-nums">{subtotal.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between text-slate-600"><span>VAT 15%</span><span className="tabular-nums">{vat.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between text-rose-600 font-medium"><span>Discount</span><span className="tabular-nums">−{discount.toFixed(2)} ر.س</span></div>
                  <div className="flex justify-between items-end pt-3 mt-2 border-t border-dashed border-emerald-200">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-2xl font-black text-emerald-700 tabular-nums">{total.toFixed(2)} <span className="text-sm">ر.س</span></span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <button className="h-12 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-700 font-bold text-xs flex flex-col items-center justify-center gap-0.5"><Banknote className="w-4 h-4" /> Cash</button>
                  <button className="h-12 rounded-xl border border-emerald-100 bg-white text-slate-600 font-semibold text-xs flex flex-col items-center justify-center gap-0.5"><CreditCard className="w-4 h-4" /> Card</button>
                  <button className="h-12 rounded-xl border border-emerald-100 bg-white text-slate-600 font-semibold text-xs flex flex-col items-center justify-center gap-0.5"><Wallet className="w-4 h-4" /> Wallet</button>
                </div>

                <button className="w-full h-12 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-bold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition flex items-center justify-center gap-2">
                  Place Order · {total.toFixed(2)} ر.س <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
