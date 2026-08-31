import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft, ArrowRight, Check, ChevronDown, CircleUserRound, Filter, Heart,
  Menu, MessageCircle, Minus, Search, ShoppingBag, SlidersHorizontal, Star,
  Trash2, X
} from 'lucide-react'

const BRAND = 'RAQY'
const WHATSAPP_NUMBER = '201000000000' // Change this to the real store WhatsApp number.
const DELIVERY_FEE = 75
const FREE_DELIVERY_AT = 1800

const money = (value) => new Intl.NumberFormat('en-EG', { maximumFractionDigits: 0 }).format(value) + ' EGP'

const art = (bg, body, strings = '#d8d8d8', accent = '#202020') => {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1180" viewBox="0 0 1000 1180">
    <defs>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="28" stdDeviation="25" flood-color="#000" flood-opacity=".14"/></filter>
      <linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${body}"/><stop offset="1" stop-color="${accent}"/></linearGradient>
    </defs>
    <rect width="1000" height="1180" rx="40" fill="${bg}"/>
    <circle cx="140" cy="145" r="95" fill="#fff" opacity=".34"/><circle cx="860" cy="980" r="130" fill="#fff" opacity=".2"/>
    <g filter="url(#shadow)">
      <path d="M338 239c36-84 93-126 162-126s126 42 162 126l124 74 97 238-132 61-55-121v449H304V491l-55 121-132-61 97-238z" fill="url(#g)"/>
      <path d="M414 150c18 76 154 76 172 0 43 29 73 69 89 120-57 55-293 55-350 0 16-51 46-91 89-120z" fill="${body}"/>
      <path d="M446 155c14 34 94 34 108 0l58 86c-57 31-167 31-224 0z" fill="${strings}" opacity=".95"/>
      <path d="M480 263h13v210h-13zM507 263h13v210h-13z" fill="${strings}"/>
      <rect x="376" y="545" width="248" height="145" rx="58" fill="#000" opacity=".09"/>
      <path d="M393 571c66 25 148 25 214 0" fill="none" stroke="${strings}" stroke-width="9" opacity=".8"/>
      <path d="M304 940h392v39H304z" fill="#000" opacity=".1"/>
      <text x="500" y="810" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="78" fill="${strings}" opacity=".95">RAQY</text>
      <text x="500" y="855" text-anchor="middle" font-family="Arial" font-size="24" letter-spacing="9" fill="${strings}" opacity=".8">HOODIES</text>
    </g>
  </svg>`
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`
}

const PRODUCTS = [
  { id: 1, name: 'Midnight Oversized Hoodie', category: 'Oversized', color: 'Black', colorHex: '#111111', sizes: ['S','M','L','XL'], price: 890, oldPrice: 1090, rating: 4.9, reviews: 126, stock: 12, badge: 'BEST SELLER', image: art('#efefef','#171717','#efefef','#050505'), description: 'Heavyweight oversized hoodie with a clean drop shoulder fit and soft brushed interior.' },
  { id: 2, name: 'Sand Essential Hoodie', category: 'Essentials', color: 'Beige', colorHex: '#c7b396', sizes: ['S','M','L','XL','XXL'], price: 790, oldPrice: 0, rating: 4.7, reviews: 88, stock: 18, badge: 'NEW', image: art('#f4f0e9','#bca98b','#f6eee1','#8b7458'), description: 'Minimal everyday hoodie in a warm sand tone, designed for layering and daily wear.' },
  { id: 3, name: 'Forest Zip Hoodie', category: 'Zip-up', color: 'Green', colorHex: '#2f4a3c', sizes: ['M','L','XL'], price: 940, oldPrice: 1150, rating: 4.8, reviews: 63, stock: 8, badge: '-18%', image: art('#ecf0ed','#375647','#e2ece6','#21372d'), description: 'Premium zip-up hoodie with a structured silhouette, metal zipper and relaxed ribbed cuffs.' },
  { id: 4, name: 'Cloud Grey Hoodie', category: 'Essentials', color: 'Grey', colorHex: '#b9b9b9', sizes: ['S','M','L','XL'], price: 820, oldPrice: 0, rating: 4.6, reviews: 51, stock: 14, badge: '', image: art('#f1f1f1','#bdbdbd','#f8f8f8','#8c8c8c'), description: 'Soft grey essential with a balanced regular fit, made for clean monochrome outfits.' },
  { id: 5, name: 'Burgundy Graphic Hoodie', category: 'Graphic', color: 'Burgundy', colorHex: '#702f39', sizes: ['S','M','L','XL'], price: 980, oldPrice: 1180, rating: 4.9, reviews: 104, stock: 10, badge: 'LIMITED', image: art('#f3ecee','#7a3340','#f6dce1','#4e1d27'), description: 'Statement graphic hoodie with a deep burgundy finish and RAQY signature back-print feel.' },
  { id: 6, name: 'Stone Oversized Hoodie', category: 'Oversized', color: 'Stone', colorHex: '#9e988c', sizes: ['M','L','XL','XXL'], price: 910, oldPrice: 0, rating: 4.7, reviews: 74, stock: 15, badge: '', image: art('#f0efec','#a49d90','#f7f5ef','#736c62'), description: 'Relaxed streetwear hoodie in stone with extra room through the body and sleeves.' },
  { id: 7, name: 'Navy Core Hoodie', category: 'Essentials', color: 'Navy', colorHex: '#1f2f49', sizes: ['S','M','L','XL'], price: 840, oldPrice: 990, rating: 4.8, reviews: 57, stock: 16, badge: '-15%', image: art('#edf0f4','#263b5a','#e7edf7','#14223a'), description: 'Deep navy core hoodie with a crisp silhouette and subtle tonal RAQY branding.' },
  { id: 8, name: 'Cream Zip Hoodie', category: 'Zip-up', color: 'Cream', colorHex: '#e6ddca', sizes: ['S','M','L'], price: 950, oldPrice: 0, rating: 4.6, reviews: 46, stock: 9, badge: 'NEW', image: art('#f5f2eb','#e6ddca','#fffaf0','#b9ad95'), description: 'Clean cream zip hoodie that works as an outer layer with denim, cargos or basics.' },
  { id: 9, name: 'Charcoal Heavy Hoodie', category: 'Oversized', color: 'Charcoal', colorHex: '#414141', sizes: ['M','L','XL','XXL'], price: 990, oldPrice: 1190, rating: 4.9, reviews: 111, stock: 7, badge: 'HEAVYWEIGHT', image: art('#eeeeee','#474747','#ededed','#262626'), description: 'Heavyweight charcoal fleece with premium density, dropped shoulders and a structured hood.' },
  { id: 10, name: 'Mocha Essential Hoodie', category: 'Essentials', color: 'Mocha', colorHex: '#765c4b', sizes: ['S','M','L','XL'], price: 860, oldPrice: 0, rating: 4.7, reviews: 39, stock: 20, badge: '', image: art('#f1ece8','#806451','#f4e7db','#513c2f'), description: 'Warm mocha hoodie with a versatile understated look and all-day comfort.' },
  { id: 11, name: 'Ice Blue Graphic Hoodie', category: 'Graphic', color: 'Blue', colorHex: '#96b6c9', sizes: ['S','M','L','XL'], price: 970, oldPrice: 1120, rating: 4.8, reviews: 68, stock: 11, badge: '-13%', image: art('#edf4f7','#9ab9ca','#f5fbff','#66899d'), description: 'Fresh ice-blue graphic hoodie with a modern streetwear palette and premium brushed lining.' },
  { id: 12, name: 'Black Zip Core Hoodie', category: 'Zip-up', color: 'Black', colorHex: '#161616', sizes: ['S','M','L','XL','XXL'], price: 960, oldPrice: 0, rating: 4.9, reviews: 95, stock: 13, badge: 'CORE', image: art('#f0f0f0','#181818','#f0f0f0','#020202'), description: 'A versatile black zip hoodie built around clean lines, easy layering and durable hardware.' },
]

const CartContext = createContext(null)
const initialCart = () => {
  try { return JSON.parse(localStorage.getItem('raqy-cart')) || [] } catch { return [] }
}
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const key = `${action.item.id}-${action.item.size}`
      const found = state.find(i => i.key === key)
      if (found) return state.map(i => i.key === key ? { ...i, qty: Math.min(i.qty + action.item.qty, i.stock) } : i)
      return [...state, { ...action.item, key }]
    }
    case 'INC': return state.map(i => i.key === action.key ? { ...i, qty: Math.min(i.qty + 1, i.stock) } : i)
    case 'DEC': return state.map(i => i.key === action.key ? { ...i, qty: Math.max(i.qty - 1, 1) } : i)
    case 'REMOVE': return state.filter(i => i.key !== action.key)
    case 'CLEAR': return []
    default: return state
  }
}
function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, initialCart)
  const [toast, setToast] = useState('')
  useEffect(() => localStorage.setItem('raqy-cart', JSON.stringify(cart)), [cart])
  const count = cart.reduce((n, i) => n + i.qty, 0)
  const add = (product, size, qty = 1) => {
    dispatch({ type: 'ADD', item: { ...product, size, qty } })
    setToast(`${product.name} added to cart`)
    window.setTimeout(() => setToast(''), 2200)
  }
  return <CartContext.Provider value={{ cart, dispatch, count, add }}>{children}{toast && <Toast text={toast} />}</CartContext.Provider>
}
const useCart = () => useContext(CartContext)

function Toast({ text }) {
  return <div className="toast-in fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white shadow-2xl"><span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-black"><Check size={13}/></span>{text}</div>
}

function Announcement() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return <div className="relative bg-black px-10 py-2 text-center text-xs text-white sm:text-sm">Free delivery on orders over {money(FREE_DELIVERY_AT)} <button className="underline underline-offset-2">Shop Now</button><button aria-label="Close announcement" onClick={() => setOpen(false)} className="absolute right-4 top-1/2 -translate-y-1/2"><X size={16}/></button></div>
}

function Header() {
  const { count } = useCart()
  const [mobile, setMobile] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submit = (e) => { e.preventDefault(); navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`); setMobile(false) }
  return <>
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <button aria-label="Open menu" className="lg:hidden" onClick={() => setMobile(true)}><Menu/></button>
        <Link to="/" className="display-font text-3xl leading-none sm:text-4xl">{BRAND}.</Link>
        <nav className="hidden items-center gap-5 text-sm font-medium lg:flex">
          <NavLink to="/shop" className="flex items-center gap-1">Shop <ChevronDown size={14}/></NavLink>
          <NavLink to="/shop?sort=low">Best Price</NavLink>
          <NavLink to="/shop?category=Oversized">Oversized</NavLink>
          <NavLink to="/shop?category=Zip-up">Zip-up</NavLink>
        </nav>
        <form onSubmit={submit} className="ml-auto hidden flex-1 lg:block lg:max-w-xl">
          <div className="flex items-center gap-2 rounded-full bg-[#f2f2f2] px-4 py-2.5 text-sm"><Search size={18} className="text-black/50"/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Search for hoodies..."/></div>
        </form>
        <div className="ml-auto flex items-center gap-4 lg:ml-0">
          <button className="lg:hidden" aria-label="Search" onClick={() => { const q = prompt('Search RAQY hoodies'); if(q) navigate(`/shop?q=${encodeURIComponent(q)}`) }}><Search size={21}/></button>
          <Link to="/cart" className="relative" aria-label="Cart"><ShoppingBag size={22}/>{count > 0 && <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-black px-1 text-[10px] font-bold text-white">{count}</span>}</Link>
          <CircleUserRound size={22}/>
        </div>
      </div>
    </header>
    {mobile && <div className="fixed inset-0 z-[70] bg-black/35" onClick={()=>setMobile(false)}><div className="h-full w-[86%] max-w-sm bg-white p-5 shadow-2xl" onClick={e=>e.stopPropagation()}><div className="mb-8 flex items-center justify-between"><span className="display-font text-3xl">{BRAND}.</span><button onClick={()=>setMobile(false)}><X/></button></div><form onSubmit={submit} className="mb-6 flex items-center gap-2 rounded-full bg-[#f2f2f2] px-4 py-3"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full bg-transparent outline-none" placeholder="Search..."/></form><nav className="grid gap-1 text-lg font-semibold">{[['Shop','/shop'],['Oversized','/shop?category=Oversized'],['Zip-up','/shop?category=Zip-up'],['Graphic','/shop?category=Graphic'],['Cart','/cart']].map(([n,p])=><Link key={n} onClick={()=>setMobile(false)} className="rounded-xl px-3 py-3 hover:bg-black hover:text-white" to={p}>{n}</Link>)}</nav></div></div>}
  </>
}

function Footer() {
  return <footer className="mt-20 bg-[#f2f2f2] px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4"><div><div className="display-font text-4xl">{BRAND}.</div><p className="mt-4 max-w-xs text-sm leading-6 text-black/60">Premium hoodies made for clean fits, daily comfort and a confident streetwear look.</p></div><FooterCol title="SHOP" links={['All Hoodies','Oversized','Zip-up','Graphic']}/><FooterCol title="HELP" links={['Size Guide','Delivery','Returns','WhatsApp']}/><div><h4 className="font-bold">STAY IN THE LOOP</h4><p className="mt-3 text-sm text-black/60">New drops, restocks and limited colors.</p><div className="mt-4 flex rounded-full bg-white p-1"><input className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none" placeholder="Email address"/><button className="rounded-full bg-black px-4 py-2 text-xs font-bold text-white">JOIN</button></div></div></div><div className="mx-auto mt-10 max-w-7xl border-t border-black/10 pt-5 text-xs text-black/50">© 2026 RAQY. Built for a clean static deployment.</div></footer>
}
function FooterCol({ title, links }) { return <div><h4 className="font-bold">{title}</h4><div className="mt-4 grid gap-2 text-sm text-black/60">{links.map(l=><Link key={l} to="/shop" className="hover:text-black">{l}</Link>)}</div></div> }

function Rating({ value, reviews, compact=false }) {
  return <div className="flex items-center gap-2"><div className="flex text-[#ffc633]">{[1,2,3,4,5].map(i=><Star key={i} size={compact?14:16} fill={i <= Math.round(value) ? 'currentColor' : 'none'} strokeWidth={1.8}/>)}</div><span className="text-xs text-black/60">{value}/5{reviews ? ` · ${reviews} reviews` : ''}</span></div>
}
function Price({ product, large=false }) {
  return <div className={`flex items-center gap-2 font-extrabold ${large?'text-3xl':'text-lg'}`}><span>{money(product.price)}</span>{product.oldPrice > 0 && <><span className="text-black/35 line-through">{money(product.oldPrice)}</span><span className="rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-500">-{Math.round((1-product.price/product.oldPrice)*100)}%</span></>}</div>
}
function ProductCard({ product }) {
  return <article className="product-card group min-w-0"><Link to={`/product/${product.id}`} className="block overflow-hidden rounded-2xl bg-[#f2f2f2]"><div className="relative aspect-[4/5] overflow-hidden"><img className="product-art h-full w-full object-cover" src={product.image} alt={product.name}/>{product.badge && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-extrabold tracking-wide">{product.badge}</span>}<button onClick={(e)=>e.preventDefault()} aria-label="Add to wishlist" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white opacity-0 shadow transition group-hover:opacity-100"><Heart size={17}/></button></div></Link><Link to={`/product/${product.id}`} className="mt-3 block font-bold leading-snug hover:underline">{product.name}</Link><div className="mt-1"><Rating value={product.rating} compact/></div><div className="mt-2"><Price product={product}/></div></article>
}

function Home() {
  const navigate = useNavigate()
  return <>
    <section className="overflow-hidden bg-[#f2f0f1]"><div className="mx-auto grid max-w-7xl lg:grid-cols-2"><div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-20"><p className="mb-3 text-xs font-bold tracking-[.24em] text-black/55">PREMIUM EGYPTIAN STREETWEAR</p><h1 className="display-font max-w-xl text-[54px] leading-[.9] sm:text-7xl lg:text-[88px]">HOODIES THAT MATCH YOUR VIBE</h1><p className="mt-6 max-w-xl text-sm leading-6 text-black/60 sm:text-base">Clean fits, heavyweight comfort and simple details. Built for everyday outfits without trying too hard.</p><div className="mt-7"><button onClick={()=>navigate('/shop')} className="rounded-full bg-black px-10 py-3.5 text-sm font-bold text-white transition hover:scale-[1.02]">Shop Hoodies</button></div><div className="mt-10 grid grid-cols-3 divide-x divide-black/10"><Stat n="12+" t="Signature Styles"/><Stat n="4.8/5" t="Average Rating"/><Stat n="24h" t="Fast Reply"/></div></div><div className="relative min-h-[480px] lg:min-h-[620px]"><div className="absolute left-[8%] top-[10%] h-12 w-12 rotate-45 bg-black [clip-path:polygon(50%_0,61%_39%,100%_50%,61%_61%,50%_100%,39%_61%,0_50%,39%_39%)]"></div><div className="absolute bottom-[13%] right-[8%] h-20 w-20 rotate-12 bg-black [clip-path:polygon(50%_0,61%_39%,100%_50%,61%_61%,50%_100%,39%_61%,0_50%,39%_39%)]"></div><img src={PRODUCTS[8].image} alt="RAQY charcoal oversized hoodie" className="absolute bottom-0 left-1/2 h-[92%] -translate-x-1/2 object-contain drop-shadow-2xl"/></div></div></section>
    <section className="bg-black py-7 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-7 overflow-x-auto px-5 text-center hide-scrollbar"><span className="display-font whitespace-nowrap text-3xl">OVERSIZED</span><span className="display-font whitespace-nowrap text-3xl">ZIP-UP</span><span className="display-font whitespace-nowrap text-3xl">GRAPHIC</span><span className="display-font whitespace-nowrap text-3xl">ESSENTIALS</span></div></section>
    <ProductSection title="NEW DROP" items={PRODUCTS.slice(0,4)}/>
    <ProductSection title="TOP SELLING" items={PRODUCTS.slice(4,8)}/>
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"><div className="rounded-3xl bg-[#f2f2f2] p-5 sm:p-8"><h2 className="display-font text-center text-4xl sm:text-5xl">BROWSE BY STYLE</h2><div className="mt-7 grid gap-4 md:grid-cols-2"><StyleCard title="OVERSIZED" p={PRODUCTS[5]}/><StyleCard title="ZIP-UP" p={PRODUCTS[7]}/><StyleCard title="GRAPHIC" p={PRODUCTS[10]}/><StyleCard title="ESSENTIALS" p={PRODUCTS[1]}/></div></div></section>
  </>
}
function Stat({n,t}) { return <div className="px-3 first:pl-0"><div className="text-2xl font-extrabold sm:text-3xl">{n}</div><div className="mt-1 text-[10px] text-black/55 sm:text-xs">{t}</div></div> }
function ProductSection({ title, items }) { return <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"><h2 className="display-font text-center text-4xl sm:text-5xl">{title}</h2><div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div><div className="mt-9 text-center"><Link to="/shop" className="inline-flex min-w-52 items-center justify-center rounded-full border border-black/15 px-8 py-3 text-sm font-semibold hover:bg-black hover:text-white">View All</Link></div></section> }
function StyleCard({ title, p }) { return <Link to={`/shop?category=${encodeURIComponent(title[0]+title.slice(1).toLowerCase())}`} className="relative min-h-52 overflow-hidden rounded-2xl bg-white p-6"><h3 className="relative z-10 text-3xl font-extrabold">{title}</h3><img src={p.image} alt="" className="absolute -bottom-28 right-0 h-[175%] object-contain"/></Link> }

function Shop() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const initialCat = params.get('category') || 'All'
  const [category, setCategory] = useState(initialCat)
  const [sort, setSort] = useState(params.get('sort') || 'popular')
  const [maxPrice, setMaxPrice] = useState(1200)
  const [mobileFilters, setMobileFilters] = useState(false)
  useEffect(()=>{ setCategory(params.get('category') || 'All'); setSort(params.get('sort') || 'popular') }, [params])
  const filtered = useMemo(() => {
    let result = PRODUCTS.filter(p => (category === 'All' || p.category === category) && p.price <= maxPrice && (!q || `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q.toLowerCase())))
    if (sort === 'low') result.sort((a,b)=>a.price-b.price)
    else if (sort === 'high') result.sort((a,b)=>b.price-a.price)
    else if (sort === 'rating') result.sort((a,b)=>b.rating-a.rating)
    else result.sort((a,b)=>b.reviews-a.reviews)
    return result
  }, [category, sort, maxPrice, q])
  const changeCat = (cat) => { setCategory(cat); const n = new URLSearchParams(params); if(cat==='All') n.delete('category'); else n.set('category',cat); setParams(n) }
  return <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><div className="mb-7 text-xs text-black/45"><Link to="/">Home</Link> <span className="px-2">›</span> Hoodies</div><div className="flex items-end justify-between gap-3"><div><h1 className="display-font text-4xl sm:text-5xl">{q ? `SEARCH: ${q.toUpperCase()}` : category === 'All' ? 'ALL HOODIES' : category.toUpperCase()}</h1><p className="mt-2 text-sm text-black/55">Showing {filtered.length} styles</p></div><div className="flex items-center gap-2"><button onClick={()=>setMobileFilters(true)} className="grid h-10 w-10 place-items-center rounded-full bg-[#f2f2f2] lg:hidden"><Filter size={18}/></button><div className="hidden items-center gap-2 text-sm sm:flex"><span className="text-black/50">Sort by:</span><select value={sort} onChange={e=>setSort(e.target.value)} className="font-semibold outline-none"><option value="popular">Most Popular</option><option value="rating">Highest Rated</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div></div></div><div className="mt-8 grid gap-6 lg:grid-cols-[270px_1fr]"><aside className="hidden rounded-2xl border border-black/10 p-5 lg:block"><Filters category={category} changeCat={changeCat} maxPrice={maxPrice} setMaxPrice={setMaxPrice}/></aside><div>{filtered.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <Empty title="No hoodies found" text="Try another category, search term or price range."/>}</div></div>{mobileFilters && <div className="fixed inset-0 z-[70] bg-black/35" onClick={()=>setMobileFilters(false)}><div className="absolute bottom-0 w-full rounded-t-3xl bg-white p-6" onClick={e=>e.stopPropagation()}><div className="mb-4 flex items-center justify-between"><b>Filters</b><button onClick={()=>setMobileFilters(false)}><X/></button></div><Filters category={category} changeCat={(c)=>{changeCat(c);setMobileFilters(false)}} maxPrice={maxPrice} setMaxPrice={setMaxPrice}/></div></div>}</main>
}
function Filters({ category, changeCat, maxPrice, setMaxPrice }) { const cats=['All','Oversized','Essentials','Zip-up','Graphic']; return <><div className="flex items-center justify-between border-b border-black/10 pb-4"><span className="font-bold">Filters</span><SlidersHorizontal size={18}/></div><div className="py-5"><div className="grid gap-1">{cats.map(c=><button key={c} onClick={()=>changeCat(c)} className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-sm ${category===c?'bg-black font-semibold text-white':'text-black/60 hover:bg-[#f2f2f2]'}`}>{c}<ArrowRight size={14}/></button>)}</div></div><div className="border-t border-black/10 pt-5"><div className="mb-3 flex justify-between font-bold"><span>Max Price</span><span>{money(maxPrice)}</span></div><input type="range" min="750" max="1200" step="10" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))} className="w-full accent-black"/></div><div className="mt-6 border-t border-black/10 pt-5"><b>Colors</b><div className="mt-3 flex flex-wrap gap-2">{['#111','#b9b9b9','#2f4a3c','#702f39','#263b5a','#c7b396'].map(c=><span key={c} className="h-7 w-7 rounded-full border border-black/10" style={{background:c}}/>)}</div></div><div className="mt-6 border-t border-black/10 pt-5"><b>Sizes</b><div className="mt-3 flex flex-wrap gap-2">{['S','M','L','XL','XXL'].map(s=><span key={s} className="rounded-full bg-[#f2f2f2] px-4 py-2 text-xs">{s}</span>)}</div></div></> }

function Product() {
  const { id } = useParams(); const navigate = useNavigate(); const { add } = useCart()
  const product = PRODUCTS.find(p => p.id === Number(id))
  const [size, setSize] = useState(''); const [qty, setQty] = useState(1); const [tab, setTab] = useState('details'); const [wish,setWish]=useState(false)
  if (!product) return <main className="mx-auto max-w-7xl px-4 py-20"><Empty title="Product not found" text="This hoodie may have moved or is no longer available."/><div className="mt-6 text-center"><button onClick={()=>navigate('/shop')} className="rounded-full bg-black px-6 py-3 text-sm font-bold text-white">Back to shop</button></div></main>
  const waText = encodeURIComponent(`Salam RAQY, 3ayez as2al 3an ${product.name}${size ? ` - size ${size}` : ''}. Link: ${window.location.href}`)
  const whatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`
  return <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8"><div className="mb-6 text-xs text-black/45"><Link to="/">Home</Link> <span className="px-2">›</span><Link to="/shop">Shop</Link><span className="px-2">›</span>{product.category}</div><section className="grid gap-8 lg:grid-cols-2"><div className="grid gap-3 sm:grid-cols-[110px_1fr]"><div className="order-2 flex gap-2 sm:order-1 sm:grid sm:self-start">{[product.image, art('#eee',product.colorHex,'#fff','#222'), art('#f5f5f5',product.colorHex,'#eee','#111')].map((im,i)=><button key={i} className="overflow-hidden rounded-xl border border-black/10 bg-[#f2f2f2]"><img src={im} alt="" className="aspect-square w-24 object-cover sm:w-full"/></button>)}</div><div className="order-1 overflow-hidden rounded-2xl bg-[#f2f2f2] sm:order-2"><img src={product.image} alt={product.name} className="aspect-[4/5] h-full w-full object-cover"/></div></div><div className="flex flex-col justify-center"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold tracking-[.2em] text-black/45">{product.category.toUpperCase()}</p><h1 className="display-font mt-2 text-4xl leading-none sm:text-5xl">{product.name.toUpperCase()}</h1></div><button onClick={()=>setWish(v=>!v)} className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${wish?'bg-black text-white':'border-black/10'}`}><Heart size={19} fill={wish?'currentColor':'none'}/></button></div><div className="mt-4"><Rating value={product.rating} reviews={product.reviews}/></div><div className="mt-4"><Price product={product} large/></div><p className="mt-5 border-b border-black/10 pb-6 text-sm leading-6 text-black/60">{product.description}</p><div className="border-b border-black/10 py-5"><span className="text-sm text-black/55">Select Color</span><div className="mt-3 flex items-center gap-2"><button className="grid h-9 w-9 place-items-center rounded-full border-2 border-black" style={{background:product.colorHex}}><Check size={16} className={['#e6ddca','#b9b9b9','#96b6c9'].includes(product.colorHex)?'text-black':'text-white'}/></button><span className="text-sm font-semibold">{product.color}</span></div></div><div className="border-b border-black/10 py-5"><span className="text-sm text-black/55">Choose Size</span><div className="mt-3 flex flex-wrap gap-2">{product.sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={`rounded-full px-5 py-2.5 text-sm ${size===s?'bg-black text-white':'bg-[#f2f2f2] text-black/65'}`}>{s}</button>)}</div>{!size && <p className="mt-2 text-xs text-black/40">Select your size before adding to cart.</p>}</div><div className="mt-6 flex gap-3"><div className="flex min-w-32 items-center justify-between rounded-full bg-[#f2f2f2] px-4"><button onClick={()=>setQty(q=>Math.max(1,q-1))}><Minus size={18}/></button><b>{qty}</b><button onClick={()=>setQty(q=>Math.min(product.stock,q+1))}><span className="text-xl">+</span></button></div><button disabled={!size} onClick={()=>add(product,size,qty)} className="flex-1 rounded-full bg-black px-5 py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-35">Add to Cart</button></div><a href={whatsapp} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-sm font-extrabold text-white"><MessageCircle size={19} fill="currentColor"/> Ask & Order on WhatsApp</a></div></section><section className="mt-14"><div className="grid grid-cols-3 border-b border-black/10 text-center text-sm">{[['details','Product Details'],['reviews','Rating & Reviews'],['faq','FAQs']].map(([k,n])=><button key={k} onClick={()=>setTab(k)} className={`border-b-2 px-2 py-4 ${tab===k?'border-black font-semibold':'border-transparent text-black/50'}`}>{n}</button>)}</div><div className="mx-auto max-w-4xl py-9"><TabContent tab={tab} product={product}/></div></section><ProductSection title="YOU MIGHT ALSO LIKE" items={PRODUCTS.filter(p=>p.id!==product.id).slice(0,4)}/></main>
}
function TabContent({tab, product}) { if(tab==='reviews') return <div className="grid gap-4 md:grid-cols-2">{['The material feels premium and the fit is exactly what I wanted.','Very clean hoodie. The size guide was accurate and delivery was smooth.','Heavy without feeling stiff. One of my favorite fits now.','Color looks great in person and the hood keeps its shape.'].map((t,i)=><div key={t} className="rounded-2xl border border-black/10 p-5"><Rating value={i===1?4.5:5}/><b className="mt-3 flex items-center gap-1">Customer {i+1}<span className="grid h-4 w-4 place-items-center rounded-full bg-green-500 text-white"><Check size={10}/></span></b><p className="mt-2 text-sm leading-6 text-black/60">“{t}”</p></div>)}</div>; if(tab==='faq') return <div className="grid gap-3">{[['How long does delivery take?','Usually 2–5 business days depending on your governorate.'],['Can I exchange the size?','Yes. Keep the hoodie unworn and contact us to arrange the size exchange.'],['Can I order through WhatsApp?','Yes. Use the green WhatsApp button on any product page to ask questions or complete your order directly.']].map(([q,a])=><div key={q} className="rounded-2xl bg-[#f2f2f2] p-5"><b>{q}</b><p className="mt-2 text-sm leading-6 text-black/60">{a}</p></div>)}</div>; return <div className="grid gap-5 text-sm leading-6 text-black/65 md:grid-cols-3"><Info title="Material" text="Premium brushed fleece blend with a soft interior and structured outer surface."/><Info title="Fit" text={`${product.category} silhouette with comfortable room through the chest and sleeves.`}/><Info title="Care" text="Cold wash inside-out. Avoid harsh bleach. Air dry when possible to keep the shape fresh."/></div> }
function Info({title,text}) { return <div className="rounded-2xl bg-[#f2f2f2] p-5"><b className="text-black">{title}</b><p className="mt-2">{text}</p></div> }

function Cart() {
  const { cart, dispatch } = useCart()
  const [promo,setPromo]=useState(''); const [discount,setDiscount]=useState(false)
  const subtotal = cart.reduce((s,i)=>s+i.price*i.qty,0); const disc = discount ? subtotal*.10 : 0; const delivery = subtotal===0 || subtotal>=FREE_DELIVERY_AT ? 0 : DELIVERY_FEE; const total=subtotal-disc+delivery
  if (!cart.length) return <main className="mx-auto max-w-7xl px-4 py-16"><Empty title="YOUR CART IS EMPTY" text="Your next favorite hoodie is probably one click away."/><div className="mt-7 text-center"><Link to="/shop" className="inline-flex rounded-full bg-black px-8 py-3 text-sm font-bold text-white">Continue Shopping</Link></div></main>
  return <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><h1 className="display-font text-4xl sm:text-5xl">YOUR CART</h1><div className="mt-7 grid gap-5 lg:grid-cols-[1.5fr_.8fr]"><div className="rounded-2xl border border-black/10 p-4 sm:p-5">{cart.map((item,i)=><div key={item.key} className={`flex gap-4 py-4 ${i?'border-t border-black/10':''}`}><img src={item.image} alt="" className="h-28 w-24 rounded-xl bg-[#f2f2f2] object-cover sm:h-32 sm:w-28"/><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div><Link to={`/product/${item.id}`} className="font-bold hover:underline">{item.name}</Link><p className="mt-1 text-xs text-black/55">Size: {item.size}</p><p className="text-xs text-black/55">Color: {item.color}</p></div><button aria-label="Remove item" onClick={()=>dispatch({type:'REMOVE',key:item.key})} className="text-red-500"><Trash2 size={18}/></button></div><div className="mt-5 flex items-center justify-between"><b>{money(item.price)}</b><div className="flex items-center gap-4 rounded-full bg-[#f2f2f2] px-3 py-2"><button onClick={()=>dispatch({type:'DEC',key:item.key})}><Minus size={15}/></button><b className="text-sm">{item.qty}</b><button onClick={()=>dispatch({type:'INC',key:item.key})}>+</button></div></div></div></div>)}<button onClick={()=>confirm('Clear the cart?')&&dispatch({type:'CLEAR'})} className="mt-3 text-xs font-semibold text-black/45 underline">Clear cart</button></div><aside className="h-fit rounded-2xl border border-black/10 p-5"><h2 className="text-xl font-extrabold">Order Summary</h2><Summary label="Subtotal" value={money(subtotal)}/>{discount && <Summary label="Discount (10%)" value={`-${money(disc)}`} red/>}<Summary label="Delivery Fee" value={delivery?money(delivery):'FREE'}/><div className="my-4 border-t border-black/10"/><Summary label="Total" value={money(total)} big/><div className="mt-5 flex gap-2"><input value={promo} onChange={e=>setPromo(e.target.value)} className="min-w-0 flex-1 rounded-full bg-[#f2f2f2] px-4 py-3 text-sm outline-none" placeholder="Promo code"/><button onClick={()=>setDiscount(promo.trim().toUpperCase()==='RAQY10')} className="rounded-full bg-black px-5 text-sm font-bold text-white">Apply</button></div><p className="mt-2 text-[11px] text-black/45">Try promo code <b>RAQY10</b>.</p><button onClick={()=>alert('Demo checkout: contact RAQY on WhatsApp to complete your order.')} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-black py-3.5 text-sm font-bold text-white">Go to Checkout <ArrowRight size={17}/></button></aside></div></main>
}
function Summary({label,value,red,big}) { return <div className={`mt-4 flex justify-between ${big?'text-xl':'text-sm'}`}><span className={big?'font-semibold':'text-black/55'}>{label}</span><b className={red?'text-red-500':''}>{value}</b></div> }
function Empty({title,text}) { return <div className="mx-auto max-w-lg text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#f2f2f2]"><ShoppingBag size={30}/></div><h2 className="display-font mt-5 text-4xl">{title}</h2><p className="mt-3 text-sm leading-6 text-black/55">{text}</p></div> }

function ScrollTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [pathname]);

  return null;
}
function App() { return <CartProvider><ScrollTop/><Announcement/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/cart" element={<Cart/>}/><Route path="*" element={<main className="px-4 py-20"><Empty title="PAGE NOT FOUND" text="This page does not exist."/></main>}/></Routes><Footer/></CartProvider> }

export default App
