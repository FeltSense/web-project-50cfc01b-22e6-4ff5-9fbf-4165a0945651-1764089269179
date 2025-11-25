'use client';

import React from 'react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
            Limited Time Pre-Order
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto" style={{ fontFamily: 'Roboto, sans-serif' }}>
            Lock in your founding member rate and get exclusive lifetime benefits at FitForce Gym
          </p>
        </div>

        {/* Single Centered Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            {/* Badge */}
            <div className="inline-block bg-gradient-to-r from-orange-600 to-orange-700 text-white text-sm font-semibold px-4 py-2 rounded-full mb-6">
              FOUNDING MEMBER
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline justify-center mb-2">
                <span className="text-6xl font-bold tracking-tight text-slate-900" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  $29
                </span>
                <span className="text-xl text-slate-500 ml-2" style={{ fontFamily: 'Roboto, sans-serif' }}>
                  one-time
                </span>
              </div>
              <p className="text-slate-600 text-center" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Secure your membership before launch
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {[
                'Lifetime founding member discount',
                'Priority access to all equipment',
                'Free personal training session',
                'Exclusive member events',
                'No enrollment fees ever',
                '24/7 gym access from day one'
              ].map((feature, index) => (
                <div key={index} className="flex items-start">
                  <svg
                    className="w-6 h-6 text-orange-600 mr-3 flex-shrink-0 mt-0.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-slate-600" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Stripe Button */}
            <button
              onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
              className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Pre-Order Now - $29
            </button>

            {/* Trust Badge */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-500" style={{ fontFamily: 'Roboto, sans-serif' }}>
                🔒 Secure payment powered by Stripe
              </p>
              <p className="text-xs text-slate-400 mt-2" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Limited spots available • Join 500+ founding members
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-slate-600" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Questions? <a href="#contact" className="text-orange-600 hover:text-orange-700 font-semibold underline">Contact us</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
