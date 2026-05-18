"use client"
import React, { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const menuItems = [
  { name: "Caramel Macchiato", price: "$5.50", desc: "Freshly steamed milk with vanilla-flavored syrup marked with espresso.", img: "/images/coffee-1.jpg" },
  { name: "Iced White Mocha", price: "$6.25", desc: "Signature espresso with white chocolate sauce and milk over ice.", img: "/images/coffee-2.jpg" },
  { name: "Nitro Cold Brew", price: "$4.95", desc: "Our small-batch cold brew infused with nitrogen for a velvety finish.", img: "/images/coffee-3.jpg" },
  { name: "Hazelnut Flat White", price: "$5.75", desc: "Smooth ristretto shots of espresso with a hint of hazelnut.", img: "/images/coffee-4.jpg" }
];

function CoffeeDemoContent() {
  const searchParams = useSearchParams()
  const shopName = searchParams.get('shop') || 'BEAN & BATCH'
  const shopHandle = shopName.toLowerCase().replace(/\s+/g, '')

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#3d2b1f]">
      <nav className="flex justify-between items-center px-10 py-6 absolute w-full z-20">
        <h2 className="text-2xl font-bold tracking-tighter text-[#6f4e37] uppercase">{shopName}</h2>
        <div className="space-x-8 text-[10px] font-bold uppercase tracking-widest hidden md:block">
          <a href="#" className="hover:text-[#c47335]">Menu</a>
          <a href="#" className="hover:text-[#c47335]">Our Story</a>
          <a href="#" className="hover:text-[#c47335]">Locations</a>
        </div>
      </nav>

      <section className="relative h-[90vh] flex items-center px-6 md:px-20 overflow-hidden bg-[#f4ece1]">
        <div className="max-w-2xl z-10 space-y-6">
          <span className="text-[#c47335] text-xs font-bold uppercase tracking-[0.3em]">Freshly Roasted Every Morning</span>
          <h1 className="text-6xl md:text-8xl font-black leading-[0.9] text-[#3d2b1f]">
            WAKE UP <br /> <span className="text-[#c47335]">YOUR SENSES.</span>
          </h1>
          <p className="text-lg text-[#5c4033]/80 max-w-md">
            Experience the finest hand-picked beans, roasted to perfection and served with passion in every cup.
          </p>
          <button className="bg-[#6f4e37] text-white px-10 py-4 rounded-full font-bold text-sm shadow-xl hover:bg-[#3d2b1f] transition-all">
            ORDER NOW
          </button>
        </div>
        <div className="absolute right-[-10%] top-[10%] w-[60%] h-[80%] hidden lg:block">
          <img src="/images/hero-coffee.jpg" className="w-full h-full object-cover rounded-l-[100px] shadow-2xl" alt="Main Coffee" />
        </div>
      </section>

      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-[#c47335] text-sm font-bold uppercase tracking-[0.4em] mb-4">Our Favorites</h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#3d2b1f]">CRAFTED WITH CARE</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {menuItems.map((item, i) => (
            <div key={i} className="bg-white rounded-3xl p-4 shadow-sm hover:shadow-2xl transition-all group">
              <div className="h-64 overflow-hidden rounded-2xl mb-6">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-duration-700" alt={item.name} />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-lg text-[#3d2b1f]">{item.name}</h4>
                <span className="text-[#c47335] font-black">{item.price}</span>
              </div>
              <p className="text-xs text-[#5c4033]/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#6f4e37] py-12 text-white text-center">
        <p className="text-xs tracking-[0.5em] font-bold uppercase">Follow the aroma @{shopHandle}</p>
      </section>
    </div>
  )
}

export default function CoffeeDemo() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FDFCF8] flex items-center justify-center text-[#6f4e37]">Loading...</div>}>
      <CoffeeDemoContent />
    </Suspense>
  )
}
