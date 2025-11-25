'use client';

import { Dumbbell, Users, Calendar, Trophy } from 'lucide-react';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'State-of-the-art equipment and expert-designed programs to build raw power and muscle mass.',
    features: ['Free Weights', 'Machines', 'Powerlifting'],
    gradient: 'from-orange-600 to-orange-700'
  },
  {
    icon: Users,
    title: 'Personal Training',
    description: 'One-on-one coaching with certified trainers who push you beyond your limits.',
    features: ['Custom Plans', 'Nutrition Guidance', 'Progress Tracking'],
    gradient: 'from-slate-800 to-slate-900'
  },
  {
    icon: Calendar,
    title: 'Group Classes',
    description: 'High-intensity workouts led by elite instructors in a motivating team environment.',
    features: ['HIIT', 'CrossFit', 'Boxing'],
    gradient: 'from-blue-600 to-blue-700'
  },
  {
    icon: Trophy,
    title: 'Performance Programs',
    description: 'Advanced athletic training designed for competitors and serious athletes.',
    features: ['Sports Conditioning', 'Speed & Agility', 'Recovery'],
    gradient: 'from-orange-700 to-slate-900'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Unleash Your Potential
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Premium training programs and facilities designed to transform your body and dominate your goals.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group rounded-2xl bg-white shadow-lg border border-slate-100 p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} mb-6 shadow-lg`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 bg-orange-50 text-orange-600 text-sm font-medium rounded-lg"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Get Started
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
