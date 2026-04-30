"use client"
import React from 'react'

export default function PlumbingDemo() {
  const reviews = [
    { name: "John Doe", text: "Fast and professional service. Fixed my leaking pipes in no time!", stars: 5 },
    { name: "Sarah Smith", text: "Excellent work on our bathroom renovation. Highly recommended!", stars: 5 }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Header & Hero */}
      <nav className="bg-blue-700 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <h2 className="text-xl font-bold italic">PRO-FLOW PLUMBING</h2>
        <div className="hidden md:flex space-x-6 text-sm font-semibold">
          <a href="#services">Services</a>
          <a href="#reviews">Reviews</a>
          <button className="bg-orange-500 px-4 py-2 rounded text-white">Emergency: (555) 012-3456</button>
        </div>
      </nav>

      <section className="relative h-[70vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img src="/images/plumbing-hero.jpg" className="absolute inset-0 w-full h-full object-cover" alt="Plumbing Hero" />
        <div className="relative z-20 px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4">LEAKING PIPES? <br /> WE CAN FIX IT.</h1>
          <p className="text-xl mb-8 text-blue-100 font-medium">24/7 Professional Home Services for Your Peace of Mind.</p>
          <a href="#book" className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg transition-all">BOOK A REPAIR NOW</a>
        </div>
      </section>

      {/* Services Photos Section */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Expert Solutions for Your Home</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Residential Repair', 'Drain Cleaning', 'Emergency Services'].map((service, i) => (
            <div key={i} className="group relative h-80 overflow-hidden rounded-xl shadow-md">
              <img src={`/images/service-${i+1}.jpg`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={service} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <h4 className="text-white text-xl font-bold">{service}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Form & Reviews */}
      <section id="book" className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
            <h3 className="text-2xl font-bold mb-6 text-blue-700">Schedule a Service</h3>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full p-4 bg-slate-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
              <div className="grid grid-cols-2 gap-4">
                <input type="email" placeholder="Email" className="p-4 bg-slate-100 rounded-lg outline-none" />
                <input type="tel" placeholder="Phone Number" className="p-4 bg-slate-100 rounded-lg outline-none" />
              </div>
              <textarea placeholder="Describe your issue..." className="w-full p-4 bg-slate-100 rounded-lg h-32 outline-none"></textarea>
              <button className="w-full bg-blue-700 text-white py-4 rounded-lg font-bold hover:bg-blue-800">SEND REQUEST</button>
            </div>
          </div>

          {/* Reviews */}
          <div id="reviews">
            <h3 className="text-2xl font-bold mb-8">What Our Clients Say</h3>
            <div className="space-y-6">
              {reviews.map((rev, i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-orange-500 italic">
                  <p className="text-slate-600 mb-4">"{rev.text}"</p>
                  <span className="font-bold">- {rev.name}</span>
                </div>
              ))}
              <div className="pt-8 border-t border-slate-200">
                <p className="font-bold text-blue-700 underline cursor-pointer">Read more 5-star reviews on Google</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-blue-900 text-white py-10 text-center text-sm">
        <p>© 2026 Pro-Flow Plumbing Services. All rights reserved.</p>
        <p className="mt-2 text-blue-300">A Premium Demo by GrowthGrid Agency</p>
      </footer>
    </div>
  )
}