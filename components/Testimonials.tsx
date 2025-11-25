'use client';

import Image from 'next/image';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Marcus Rodriguez",
      role: "Competitive Bodybuilder",
      image: "https://i.pravatar.cc/150?img=12",
      quote: "FitForce Gym transformed my physique completely. The trainers pushed me beyond limits I didn't know existed. Down 45lbs and competing at my peak performance!",
      rating: 5
    },
    {
      name: "Sarah Chen",
      role: "Marathon Runner",
      image: "https://i.pravatar.cc/150?img=45",
      quote: "The strength training program here revolutionized my running performance. I shaved 20 minutes off my marathon time and feel more powerful than ever!",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Former Athlete",
      image: "https://i.pravatar.cc/150?img=33",
      quote: "After years away from fitness, FitForce brought back my competitive edge. The energy here is unmatched. I'm stronger at 42 than I was at 25!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
            Real Results. Real Power.
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Join thousands who've unleashed their peak performance at FitForce Gym
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 fill-orange-600"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="font-normal leading-relaxed text-slate-600 mb-8 text-base">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Your Transformation
          </a>
        </div>
      </div>
    </section>
  );
}
