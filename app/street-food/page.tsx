"use client"
import React from 'react'

export default function StreetFoodDemo() {
  const foodItems = [
    { name: "Signature Burger", price: "$12.00", desc: "Double wagyu beef with melted cheddar and secret sauce.", img: "/images/food-1.jpg" },
    { name: "Loaded Fries", price: "$8.50", desc: "Crispy fries topped with bacon bits and jalapeño cream.", img: "/images/food-2.jpg" },
    { name: "Taco Trio", price: "$10.00", desc: "Authentic Mexican tacos with slow-cooked pulled pork.", img: "/images/food-3.jpg" },
    { name: "Spicy Wings", price: "$9.00", desc: "6pcs of honey-glazed wings with a spicy kick.", img: "/images/food-4.jpg" }
  ];

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white font-sans">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <img src="/images/food-truck-hero.jpg" className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Food Truck" />
        <div className="relative z-10 px-4">
          <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Open Tonight</span>
          <h1 className="text-6xl md:text-8xl font-black mt-4 italic tracking-tighter">STREET <span className="text-yellow-400">CRAVE</span></h1>
          <p className="text-xl mt-4 font-medium text-gray-300">Gourmet Street Food on Wheels.</p>
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-3 rounded-xl font-black hover:bg-yellow-400 transition-all">VIEW MENU</button>
            <button className="bg-green-500 text-white px-8 py-3 rounded-xl font-black flex items-center justify-center gap-2">
              ORDER VIA WHATSAPP
            </button>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-yellow-400 font-bold tracking-[0.3em] uppercase text-sm">Most Wanted</h2>
            <h3 className="text-4xl font-black">THE MENU</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {foodItems.map((item, i) => (
            <div key={i} className="flex gap-6 items-center bg-[#262626] p-4 rounded-2xl hover:bg-[#333] transition-all">
              <div className="w-32 h-32 flex-shrink-0">
                <img src={item.img} className="w-full h-full object-cover rounded-xl" alt={item.name} />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start">
                  <h4 className="text-xl font-bold">{item.name}</h4>
                  <span className="text-yellow-400 font-black">{item.price}</span>
                </div>
                <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
                <button className="mt-4 text-[10px] font-bold uppercase tracking-widest border-b border-yellow-400 text-yellow-400">Add to Order +</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 bg-yellow-400 text-black text-center">
        <h3 className="text-3xl font-black mb-4 uppercase">Where are we tonight?</h3>
        <p className="text-lg font-bold">📍 Galle Face Green, Colombo | 6 PM - 11 PM</p>
      </section>

      <footer className="py-10 text-center text-gray-500 text-xs tracking-widest uppercase">
        Developed by GrowthGrid Agency
      </footer>
    </div>
  )
}