"use client"
import React from 'react'

export default function GymDemo() {
  const plans = [
    { name: "Basic", price: "$29", features: ["Gym Access", "Locker Room", "Free Water"] },
    { name: "Pro", price: "$49", features: ["Gym Access", "Group Classes", "Personal Trainer (1 session/mo)"], featured: true },
    { name: "Elite", price: "$89", features: ["24/7 Access", "All Classes", "Unlimited Personal Training"] }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans uppercase">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center px-6 md:px-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-10"></div>
        <img src="/images/gym-hero.jpg" className="absolute inset-0 w-full h-full object-cover grayscale opacity-60" alt="Gym Hero" />
        
        <div className="relative z-20 max-w-3xl space-y-6">
          <h1 className="text-7xl md:text-9xl font-black italic leading-none tracking-tighter">
            PUSH <br /> <span className="text-red-600">LIMITS.</span>
          </h1>
          <p className="text-lg font-bold tracking-widest text-gray-400 normal-case italic">
            Elite training facility in the heart of the city. No excuses, only results.
          </p>
          <div className="pt-6">
            <button className="bg-red-600 text-white px-12 py-5 font-black text-lg skew-x-[-12deg] hover:bg-white hover:text-black transition-all">
              START TRAINING NOW
            </button>
          </div>
        </div>
      </section>

      {/* Pricing / Membership Plans */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="text-center mb-20">
          <h2 className="text-red-600 font-black tracking-widest mb-2">Membership</h2>
          <h3 className="text-5xl font-black italic">Choose Your Plan</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <div key={i} className={`p-10 border ${plan.featured ? 'border-red-600 bg-red-600/10 scale-105' : 'border-white/10 bg-white/5'} flex flex-col`}>
              <h4 className="text-2xl font-black mb-4 italic">{plan.name}</h4>
              <div className="text-5xl font-black mb-8">{plan.price}<span className="text-sm">/mo</span></div>
              <ul className="space-y-4 mb-12 flex-grow normal-case text-gray-400 font-bold">
                {plan.features.map((f, idx) => <li key={idx}>✓ {f}</li>)}
              </ul>
              <button className={`w-full py-4 font-black tracking-widest ${plan.featured ? 'bg-red-600' : 'border border-white hover:bg-white hover:text-black'} transition-all`}>
                SELECT PLAN
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Motivation Footer */}
      <footer className="py-16 text-center border-t border-white/5">
        <p className="text-xs tracking-[0.8em] font-black opacity-20">GrowthGrid Agency • Fitness Solutions</p>
      </footer>
    </div>
  )
}