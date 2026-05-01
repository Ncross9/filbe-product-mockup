import { useState } from "react";
import {
  Search,
  User,
  ShoppingCart,
  Menu,
  Heart,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Phone,
  Plus,
  Minus,
  Check,
  Package,
  Ruler,
  Weight,
  Box,
} from "lucide-react";

// ─── DATA ──────────────────────────────────────────────────────────────────────

const product = {
  brand: "USMC ISSUE",
  name: "FILBE Main Rucksack",
  subtitle: "Family of Improved Load Bearing Equipment",
  sku: "12220",
  rating: 4.8,
  reviewCount: 412,
  configs: [
    { id: "unassembled", label: "Un-Assembled", price: 129.95, note: "Components shipped separately" },
    { id: "assembled", label: "Assembled", price: 149.95, note: "Ready to wear out of the box", popular: true },
    { id: "gen2", label: "Gen2 1606M Frame", price: 159.95, note: "Upgraded reinforced frame, un-assembled" },
  ],
  color: { name: "Coyote", swatch: "#a08163" },
  stats: [
    { icon: Box, label: "Total Volume", value: "81L", sub: "5,000 cu in" },
    { icon: Weight, label: "Max Load", value: "125 lb", sub: "Combat rated" },
    { icon: Package, label: "Empty Weight", value: "9.25 lb", sub: "Frame + harness" },
    { icon: Ruler, label: "Dimensions", value: "24 × 16", sub: "11" + '"' + " D, seam to seam" },
  ],
  included: [
    "FILBE Main Pack (8465-01-598-7693)",
    "Hip Belt Assembly (8465-01-600-7870)",
    "Shoulder Harness (8465-01-600-7938)",
    "Internal Frame (8465-01-600-7844)",
    "Lower Compression / Sleeping Bag Straps",
  ],
  techCallouts: [
    {
      kicker: "1000D CORDURA®",
      headline: "Built for combat loads.",
      body: "Ripstop nylon shell engineered to shrug off abrasion, tearing, and the weight of everything you bolt onto it. The same fabric Marines trusted in-theater.",
      tone: "dark",
    },
    {
      kicker: "MOLLE INTEGRATION",
      headline: "Configure it to mission.",
      body: "Full PALS webbing across the front, sides, and lid. Mount sustainment pouches, IFAKs, hydration, optics — purpose-build the pack to the load you carry.",
      tone: "tan",
    },
    {
      kicker: "INTERNAL FRAME SYSTEM",
      headline: "Heavy load. Held close.",
      body: "Hardened plastic frame with adjustable harness and kidney pad transfers weight to the hips. Designed to ride comfortably even with body armor underneath.",
      tone: "olive",
    },
  ],
};

// ─── HEADER (preserved Army Navy Outdoors nav) ────────────────────────────────

const Header = () => (
  <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
    {/* Utility strip */}
    <div className="bg-stone-900 text-stone-100 text-xs">
      <div className="max-w-screen-xl mx-auto px-4 py-2 flex items-center justify-between">
        <a href="tel:9047255000" className="flex items-center gap-1.5 hover:text-white">
          <Phone size={12} /> <span className="font-medium">904.725.5000</span>
        </a>
        <div className="hidden sm:flex items-center gap-4 text-stone-300">
          <span>FREE SHIPPING over $100</span>
          <span className="text-stone-600">|</span>
          <span>FREE RETURNS. Buy Safe.</span>
        </div>
        <span className="sm:hidden text-stone-300 text-[11px]">Free Ship $100+</span>
      </div>
    </div>

    {/* Main nav */}
    <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center gap-3">
      <button className="p-1.5 -ml-1.5 lg:hidden" aria-label="Menu">
        <Menu size={22} className="text-stone-800" />
      </button>
      <a href="/" className="flex items-baseline gap-1 mr-2">
        <span className="font-black text-base sm:text-lg tracking-tight text-stone-900">ARMY NAVY</span>
        <span className="font-light text-sm sm:text-base tracking-wide text-stone-600">OUTDOORS</span>
      </a>
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700 flex-1">
        <a href="#" className="hover:text-stone-900">Outdoors</a>
        <a href="#" className="hover:text-stone-900">Tactical</a>
        <a href="#" className="hover:text-stone-900">Surplus</a>
        <a href="#" className="hover:text-stone-900">Emergency</a>
        <a href="#" className="hover:text-stone-900">Apparel</a>
        <a href="#" className="hover:text-stone-900">Sale</a>
      </nav>
      <div className="flex-1 lg:hidden" />
      <button className="p-2 text-stone-700 hover:text-stone-900" aria-label="Search">
        <Search size={20} />
      </button>
      <button className="p-2 text-stone-700 hover:text-stone-900 hidden sm:inline-flex" aria-label="Account">
        <User size={20} />
      </button>
      <button className="p-2 text-stone-700 hover:text-stone-900 relative" aria-label="Cart">
        <ShoppingCart size={20} />
        <span className="absolute top-0.5 right-0.5 bg-emerald-700 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">2</span>
      </button>
    </div>

    {/* Breadcrumbs */}
    <div className="border-t border-stone-100">
      <div className="max-w-screen-xl mx-auto px-4 py-2 flex items-center gap-1.5 text-[11px] text-stone-500 overflow-x-auto whitespace-nowrap">
        <a href="#" className="hover:text-stone-800">Home</a>
        <ChevronRight size={11} />
        <a href="#" className="hover:text-stone-800">Outdoors</a>
        <ChevronRight size={11} />
        <a href="#" className="hover:text-stone-800">Emergency Supplies</a>
        <ChevronRight size={11} />
        <a href="#" className="hover:text-stone-800">Bug Out Gear</a>
        <ChevronRight size={11} />
        <span className="text-stone-800 font-medium">FILBE Rucksack</span>
      </div>
    </div>
  </header>
);

// ─── IMAGE GALLERY ─────────────────────────────────────────────────────────────

const PlaceholderImage = ({ label, sub, accent = "#a08163", height = "aspect-square" }) => (
  <div
    className={`${height} w-full relative overflow-hidden`}
    style={{ background: `radial-gradient(circle at 30% 30%, ${accent}26, ${accent}05 60%, #f5f5f4)` }}
  >
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${accent}33` }}>
        <Package size={40} style={{ color: accent }} strokeWidth={1.5} />
      </div>
      <div className="text-[10px] tracking-[0.2em] font-bold text-stone-600 uppercase">{label}</div>
      {sub && <div className="text-[10px] text-stone-500 mt-1">{sub}</div>}
    </div>
    {/* faint diagonal stripe pattern */}
    <div
      className="absolute inset-0 opacity-[0.04] pointer-events-none"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #000 0 1px, transparent 1px 14px)",
      }}
    />
  </div>
);

const Gallery = () => {
  const [active, setActive] = useState(0);
  const slides = [
    { label: "Hero — Front", sub: "MOLLE detail" },
    { label: "Side Profile", sub: "Compression straps" },
    { label: "Worn", sub: "On wearer" },
    { label: "Suspension", sub: "Frame + harness" },
    { label: "Interior", sub: "Main compartment" },
  ];
  return (
    <div className="bg-stone-50 relative">
      <PlaceholderImage label={slides[active].label} sub={slides[active].sub} height="aspect-square sm:aspect-[4/3]" />
      {/* image counter */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-[11px] font-medium text-stone-700 px-2 py-1 rounded-full">
        {active + 1} / {slides.length}
      </div>
      {/* condition badge */}
      <div className="absolute top-4 left-4 bg-emerald-700 text-white text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded">
        Certified Surplus
      </div>
      {/* dot indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${i === active ? "bg-stone-900 w-6" : "bg-stone-400 w-1.5"}`}
          />
        ))}
      </div>
      {/* thumbnail strip (desktop) */}
      <div className="hidden md:flex absolute bottom-4 right-4 gap-2">
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`w-12 h-12 rounded border-2 overflow-hidden ${i === active ? "border-stone-900" : "border-white/60"}`}
          >
            <PlaceholderImage label="" />
          </button>
        ))}
      </div>
    </div>
  );
};

// ─── BUY BOX ───────────────────────────────────────────────────────────────────

const BuyBox = () => {
  const [config, setConfig] = useState("assembled");
  const [pouches, setPouches] = useState(false);
  const [qty, setQty] = useState(1);

  const selected = product.configs.find((c) => c.id === config);
  const total = (selected.price + (pouches ? 49.95 : 0)) * qty;

  return (
    <section className="px-4 py-6 sm:py-8 max-w-screen-xl mx-auto">
      {/* Brand kicker */}
      <div className="text-[11px] tracking-[0.25em] font-bold text-emerald-800 mb-2">{product.brand}</div>

      {/* Product title */}
      <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 leading-[1.05]">
        {product.name}
      </h1>
      <p className="text-sm text-stone-500 mt-1.5">{product.subtitle}</p>

      {/* Reviews + SKU */}
      <div className="flex items-center gap-3 mt-3 text-sm">
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
          ))}
        </div>
        <span className="text-stone-600">{product.rating}</span>
        <a href="#reviews" className="text-stone-500 underline underline-offset-2">{product.reviewCount} reviews</a>
        <span className="text-stone-300">|</span>
        <span className="text-stone-400 text-xs">SKU {product.sku}</span>
      </div>

      {/* Price */}
      <div className="mt-5 flex items-baseline gap-3">
        <span className="text-3xl font-black text-stone-900">${selected.price.toFixed(2)}</span>
        <span className="text-sm text-stone-500 line-through">$219.95</span>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">SAVE 31%</span>
      </div>
      <p className="text-xs text-stone-500 mt-1">or 4 interest-free payments of ${(selected.price / 4).toFixed(2)}</p>

      {/* Color */}
      <div className="mt-7">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold tracking-wider text-stone-700 uppercase">Color</span>
          <span className="text-sm text-stone-600">{product.color.name}</span>
        </div>
        <div className="flex gap-2">
          <button
            className="w-11 h-11 rounded-full ring-2 ring-stone-900 ring-offset-2"
            style={{ backgroundColor: product.color.swatch }}
            aria-label="Coyote"
          />
        </div>
      </div>

      {/* Configuration chips */}
      <div className="mt-7">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold tracking-wider text-stone-700 uppercase">Configuration</span>
          <a href="#" className="text-xs text-stone-500 underline">What's the difference?</a>
        </div>
        <div className="grid gap-2">
          {product.configs.map((c) => (
            <button
              key={c.id}
              onClick={() => setConfig(c.id)}
              className={`relative text-left p-3.5 rounded-md border-2 transition-all ${
                config === c.id ? "border-stone-900 bg-stone-50" : "border-stone-200 hover:border-stone-400"
              }`}
            >
              {c.popular && (
                <span className="absolute -top-2 right-3 bg-emerald-700 text-white text-[9px] font-bold tracking-wider px-1.5 py-0.5 rounded uppercase">
                  Most Popular
                </span>
              )}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-bold text-stone-900 text-sm">{c.label}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{c.note}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-stone-900">${c.price.toFixed(2)}</div>
                </div>
              </div>
              {config === c.id && (
                <div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-stone-900 flex items-center justify-center">
                  <Check size={11} className="text-white" strokeWidth={3} />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Add-on */}
      <div className="mt-5">
        <button
          onClick={() => setPouches(!pouches)}
          className={`w-full text-left p-3.5 rounded-md border-2 transition-all flex items-center gap-3 ${
            pouches ? "border-stone-900 bg-stone-50" : "border-dashed border-stone-300 hover:border-stone-500"
          }`}
        >
          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${pouches ? "bg-stone-900 border-stone-900" : "border-stone-400"}`}>
            {pouches && <Check size={13} className="text-white" strokeWidth={3} />}
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-stone-900">Add 2-Pack Sustainment Pouches</div>
            <div className="text-xs text-stone-500">+1,000 cu in capacity • MOLLE compatible</div>
          </div>
          <div className="text-sm font-bold text-stone-700">+$49.95</div>
        </button>
      </div>

      {/* Quantity + Add to cart */}
      <div className="mt-7 flex items-stretch gap-3">
        <div className="flex items-center border-2 border-stone-900 rounded-md">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-3 hover:bg-stone-100" aria-label="Decrease">
            <Minus size={16} />
          </button>
          <span className="px-2 font-bold text-stone-900 min-w-[2ch] text-center">{qty}</span>
          <button onClick={() => setQty(qty + 1)} className="px-3 py-3 hover:bg-stone-100" aria-label="Increase">
            <Plus size={16} />
          </button>
        </div>
        <button className="flex-1 bg-stone-900 text-white font-bold tracking-wider uppercase text-sm py-3.5 rounded-md hover:bg-black transition-colors flex items-center justify-center gap-2">
          Add to Cart — ${total.toFixed(2)}
        </button>
      </div>

      {/* Secondary actions */}
      <div className="mt-3 flex items-center justify-between text-sm">
        <button className="flex items-center gap-1.5 text-stone-700 hover:text-stone-900">
          <Heart size={15} /> Add to Wishlist
        </button>
        <span className="flex items-center gap-1.5 text-emerald-800 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
          In Stock — Ships in 1 business day
        </span>
      </div>

      {/* Trust signals */}
      <div className="mt-6 grid grid-cols-3 gap-3 pt-5 border-t border-stone-200">
        <div className="flex flex-col items-center text-center gap-1.5">
          <Truck size={20} className="text-stone-700" />
          <div className="text-[11px] font-bold text-stone-800">Free Shipping</div>
          <div className="text-[10px] text-stone-500">Orders $100+</div>
        </div>
        <div className="flex flex-col items-center text-center gap-1.5">
          <RotateCcw size={20} className="text-stone-700" />
          <div className="text-[11px] font-bold text-stone-800">Free Returns</div>
          <div className="text-[10px] text-stone-500">30 days, buy safe</div>
        </div>
        <div className="flex flex-col items-center text-center gap-1.5">
          <ShieldCheck size={20} className="text-stone-700" />
          <div className="text-[11px] font-bold text-stone-800">Lifetime Repairs</div>
          <div className="text-[10px] text-stone-500">On used surplus</div>
        </div>
      </div>
    </section>
  );
};

// ─── BIG FEATURE BLOCK (Mizuno "Go the extra mile" equivalent) ────────────────

const HeroFeature = () => (
  <section className="bg-stone-900 text-white">
    <div className="max-w-screen-xl mx-auto">
      <div className="grid md:grid-cols-2 items-stretch">
        <div className="relative min-h-[280px] sm:min-h-[400px]">
          <PlaceholderImage label="Lifestyle — In the field" sub="Marine on patrol" accent="#7c6a4f" height="absolute inset-0 w-full h-full" />
        </div>
        <div className="px-6 py-12 sm:px-12 sm:py-16 flex flex-col justify-center">
          <div className="text-[11px] tracking-[0.3em] font-bold text-emerald-400 mb-4">CARRY THE LOAD</div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
            Built for the long march.
          </h2>
          <p className="text-stone-300 mt-5 leading-relaxed text-sm sm:text-base max-w-md">
            The FILBE was the standard-issue upgrade to a Marine's load-carry system —
            engineered to haul 125 lb of combat kit over body armor for days on end.
            What the Corps issued, we inspect, repair, and pass to you at a fraction of retail.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl font-black">81<span className="text-base font-bold text-stone-400">L</span></div>
              <div className="text-[10px] tracking-wider text-stone-400 uppercase mt-1">Volume</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black">125<span className="text-base font-bold text-stone-400">lb</span></div>
              <div className="text-[10px] tracking-wider text-stone-400 uppercase mt-1">Max Load</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-black">1000<span className="text-base font-bold text-stone-400">D</span></div>
              <div className="text-[10px] tracking-wider text-stone-400 uppercase mt-1">CORDURA</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── TECHNOLOGY CALLOUTS (Mizuno's tech blocks) ───────────────────────────────

const toneStyles = {
  dark: { bg: "bg-stone-900", text: "text-white", kicker: "text-amber-300", body: "text-stone-300", img: "#5e4f3d" },
  tan: { bg: "bg-stone-100", text: "text-stone-900", kicker: "text-emerald-800", body: "text-stone-600", img: "#a08163" },
  olive: { bg: "bg-[#3a4a2a]", text: "text-white", kicker: "text-amber-200", body: "text-stone-200", img: "#4f6238" },
};

const TechCallout = ({ item, reverse }) => {
  const t = toneStyles[item.tone];
  return (
    <section className={`${t.bg} ${t.text}`}>
      <div className="max-w-screen-xl mx-auto grid md:grid-cols-2 items-stretch">
        <div className={`relative min-h-[260px] md:min-h-[420px] ${reverse ? "md:order-2" : ""}`}>
          <PlaceholderImage label={item.kicker} accent={t.img} height="absolute inset-0 w-full h-full" />
        </div>
        <div className="px-6 py-12 sm:px-12 sm:py-16 flex flex-col justify-center">
          <div className={`text-[11px] tracking-[0.3em] font-bold ${t.kicker} mb-4`}>{item.kicker}</div>
          <h3 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.1]">{item.headline}</h3>
          <p className={`mt-5 leading-relaxed text-sm sm:text-base max-w-md ${t.body}`}>{item.body}</p>
        </div>
      </div>
    </section>
  );
};

// ─── BY THE NUMBERS ───────────────────────────────────────────────────────────

const ByTheNumbers = () => (
  <section className="bg-white py-14 sm:py-20">
    <div className="max-w-screen-xl mx-auto px-4">
      <div className="text-center mb-10">
        <div className="text-[11px] tracking-[0.3em] font-bold text-emerald-800 mb-2">SPECIFICATIONS</div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900">By the numbers.</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-stone-200">
        {product.stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white p-6 sm:p-8 flex flex-col items-center text-center">
              <Icon size={28} className="text-emerald-800 mb-4" strokeWidth={1.5} />
              <div className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">{s.value}</div>
              <div className="text-[11px] tracking-wider font-bold text-stone-700 uppercase mt-2">{s.label}</div>
              <div className="text-xs text-stone-500 mt-1">{s.sub}</div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

// ─── DETAILS ACCORDIONS ───────────────────────────────────────────────────────

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-stone-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left"
      >
        <span className="text-base sm:text-lg font-bold text-stone-900 tracking-tight">{title}</span>
        {open ? <ChevronUp size={18} className="text-stone-500" /> : <ChevronDown size={18} className="text-stone-500" />}
      </button>
      {open && <div className="pb-6 text-sm text-stone-600 leading-relaxed">{children}</div>}
    </div>
  );
};

const Details = () => (
  <section className="bg-white py-12">
    <div className="max-w-screen-md mx-auto px-4">
      <Accordion title="What's Included" defaultOpen>
        <ul className="space-y-2.5">
          {product.included.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check size={16} className="text-emerald-700 mt-0.5 flex-shrink-0" strokeWidth={2.5} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-stone-500">Sustainment pouches sold separately or as add-on above.</p>
      </Accordion>

      <Accordion title="Dimensions & Capacity">
        <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4">
          <dt className="text-stone-500">Overall</dt><dd>24" H × 16" W × 11" D</dd>
          <dt className="text-stone-500">Frame</dt><dd>20" H × 15" W</dd>
          <dt className="text-stone-500">Main compartment</dt><dd>3,400 cu in</dd>
          <dt className="text-stone-500">Lower compartment</dt><dd>1,600 cu in</dd>
          <dt className="text-stone-500">Hood pouch</dt><dd>15" H × 13" L × 4" W</dd>
          <dt className="text-stone-500">Sustainment pouch</dt><dd>500 cu in (each)</dd>
        </dl>
      </Accordion>

      <Accordion title="Materials & Construction">
        <p>Main bag: 1000-denier CORDURA® ripstop nylon. Frame: hardened, lightweight reinforced plastic. Reinforced bar tack stitching at all stress points. Heavy-duty YKK-equivalent zippers. Adjustable shoulder harness and waist belt — one size fits most.</p>
      </Accordion>

      <Accordion title="Condition & Surplus Grading">
        <p>Used genuine military issue. Each rucksack is professionally inspected and graded. Light wear consistent with field use. Any repairs are guaranteed for the lifetime of the pack under normal use. The 1606MC Gen2 and 1606 AC frames may ship with professionally repaired hairline fractures — fully load-rated.</p>
      </Accordion>

      <Accordion title="Shipping & Returns">
        <p>Free shipping on orders over $100 (Continental US). Ships within 1 business day. 30-day free returns — buy with confidence.</p>
      </Accordion>
    </div>
  </section>
);

// ─── TRUST / CERTIFIED BLOCK ───────────────────────────────────────────────────

const CertifiedBlock = () => (
  <section className="bg-stone-100 py-14 sm:py-20">
    <div className="max-w-screen-xl mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="text-[11px] tracking-[0.3em] font-bold text-emerald-800 mb-3">CERTIFIED MILITARY SURPLUS</div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900 leading-[1.1]">
            Inspected. Repaired. Guaranteed.
          </h2>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-3 gap-6">
          <div>
            <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-black mb-3">1</div>
            <h4 className="font-bold text-stone-900 mb-1.5">Sourced from DoD</h4>
            <p className="text-sm text-stone-600 leading-relaxed">Genuine USMC-issued FILBE — same NSN-tagged components Marines carried in-theater.</p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-black mb-3">2</div>
            <h4 className="font-bold text-stone-900 mb-1.5">Hand inspected</h4>
            <p className="text-sm text-stone-600 leading-relaxed">Every pack graded by our team. Repairs made in-house with mil-spec materials.</p>
          </div>
          <div>
            <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-black mb-3">3</div>
            <h4 className="font-bold text-stone-900 mb-1.5">Lifetime guarantee</h4>
            <p className="text-sm text-stone-600 leading-relaxed">Any repair we make is backed for the lifetime of the pack under normal use.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ─── REVIEWS ───────────────────────────────────────────────────────────────────

const Reviews = () => (
  <section id="reviews" className="bg-white py-14 sm:py-20 border-t border-stone-200">
    <div className="max-w-screen-xl mx-auto px-4">
      <div className="grid md:grid-cols-3 gap-10">
        <div>
          <div className="text-[11px] tracking-[0.3em] font-bold text-emerald-800 mb-2">REVIEWS</div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-stone-900">What Marines and preppers say.</h2>
          <div className="flex items-center gap-2 mt-5">
            <div className="text-5xl font-black text-stone-900">{product.rating}</div>
            <div>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-xs text-stone-500 mt-1">{product.reviewCount} verified reviews</div>
            </div>
          </div>
          <button className="mt-6 border-2 border-stone-900 text-stone-900 font-bold uppercase text-xs tracking-wider px-5 py-3 rounded-md hover:bg-stone-900 hover:text-white transition-colors">
            Write a Review
          </button>
        </div>
        <div className="md:col-span-2 space-y-5">
          {[
            { name: "Mark R.", title: "Built like a tank.", body: "Carried this loaded out for a 3-day backcountry trip. Hauled 60+ lb without complaint. Frame transfers weight to the hips perfectly.", verified: true },
            { name: "Jess D.", title: "Best surplus buy I've made.", body: "Showed up cleaner than expected. The MOLLE webbing means I can run my own loadout. Repairs they did are basically invisible.", verified: true },
            { name: "Cpl. T (Ret.)", title: "Same pack I carried in.", body: "Issued one of these on deployment. This is the real deal — not a knockoff. Authentic FILBE for a fraction of new retail.", verified: true },
          ].map((r, i) => (
            <div key={i} className="border-b border-stone-200 pb-5 last:border-0">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="flex">
                  {[...Array(5)].map((_, j) => <Star key={j} size={12} className="fill-amber-400 text-amber-400" />)}
                </div>
                <span className="text-xs font-bold text-stone-900">{r.name}</span>
                {r.verified && <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">✓ Verified</span>}
              </div>
              <h4 className="font-bold text-stone-900 text-sm mb-1">{r.title}</h4>
              <p className="text-sm text-stone-600 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ─── STICKY MOBILE BUY BAR ────────────────────────────────────────────────────

const StickyBuyBar = () => (
  <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-stone-200 px-4 py-3 flex items-center gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
    <div className="flex-shrink-0">
      <div className="text-[10px] text-stone-500 leading-none">From</div>
      <div className="text-base font-black text-stone-900 leading-tight">$129.95</div>
    </div>
    <button className="flex-1 bg-stone-900 text-white font-bold tracking-wider uppercase text-sm py-3 rounded-md flex items-center justify-center gap-2">
      <ShoppingCart size={16} /> Add to Cart
    </button>
  </div>
);

// ─── FOOTER ───────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="bg-stone-900 text-stone-400 py-12 mt-0 pb-32 lg:pb-12">
    <div className="max-w-screen-xl mx-auto px-4 grid sm:grid-cols-4 gap-8 text-sm">
      <div>
        <div className="font-black text-white mb-3">ARMY NAVY OUTDOORS</div>
        <p className="text-xs leading-relaxed">Genuine military surplus and outdoor gear since 1985. Built to last, priced to move.</p>
      </div>
      {["Shop", "Help", "Company"].map((col) => (
        <div key={col}>
          <div className="font-bold text-white mb-3 text-xs tracking-wider uppercase">{col}</div>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white">Link one</a></li>
            <li><a href="#" className="hover:text-white">Link two</a></li>
            <li><a href="#" className="hover:text-white">Link three</a></li>
          </ul>
        </div>
      ))}
    </div>
    <div className="max-w-screen-xl mx-auto px-4 mt-8 pt-6 border-t border-stone-800 text-xs text-stone-500">
      © 2026 Army Navy Outdoors. Mockup — design inspired by Mizuno running.
    </div>
  </footer>
);

// ─── MAIN ──────────────────────────────────────────────────────────────────────

export default function ProductPage() {
  return (
    <div className="bg-white text-stone-900 font-sans antialiased">
      <Header />
      <Gallery />
      <BuyBox />
      <HeroFeature />
      {product.techCallouts.map((t, i) => (
        <TechCallout key={t.kicker} item={t} reverse={i % 2 === 1} />
      ))}
      <ByTheNumbers />
      <CertifiedBlock />
      <Details />
      <Reviews />
      <Footer />
      <StickyBuyBar />
    </div>
  );
}
