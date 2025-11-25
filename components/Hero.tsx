import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-600 via-orange-700 to-slate-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Fitness training background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/90 via-orange-700/90 to-slate-900/95"></div>
      </div>

      {/* Geometric Accent Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2 mb-8">
              <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
              <span className="text-white font-medium text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>
                Transform Your Body & Mind
              </span>
            </div>

            {/* Main Headline */}
            <h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
              style={{ fontFamily: 'Oswald, sans-serif' }}
            >
              Unleash Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-orange-100 mt-2">
                Inner Strength
              </span>
            </h1>

            {/* Subheadline */}
            <p 
              className="text-lg md:text-xl text-white/90 font-normal leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Join FitForce Gym and experience elite training, cutting-edge equipment, and a community that pushes you to peak performance every single day.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a
                href="#contact"
                className="bg-white hover:bg-orange-50 text-orange-600 font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-2xl hover:shadow-orange-500/50 hover:scale-105"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                Start Your Journey
              </a>
              <a
                href="#pricing"
                className="border-2 border-white text-white hover:bg-white hover:text-orange-600 font-semibold rounded-xl px-8 py-4 transition-all duration-300 backdrop-blur-sm"
                style={{ fontFamily: 'Roboto, sans-serif' }}
              >
                View Pricing
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-16 pt-12 border-t border-white/20">
              <div className="text-center lg:text-left">
                <div 
                  className="text-3xl md:text-4xl font-bold text-white mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  500+
                </div>
                <div 
                  className="text-sm text-white/80"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Active Members
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div 
                  className="text-3xl md:text-4xl font-bold text-white mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  50+
                </div>
                <div 
                  className="text-sm text-white/80"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Expert Trainers
                </div>
              </div>
              <div className="text-center lg:text-left">
                <div 
                  className="text-3xl md:text-4xl font-bold text-white mb-1"
                  style={{ fontFamily: 'Oswald, sans-serif' }}
                >
                  24/7
                </div>
                <div 
                  className="text-sm text-white/80"
                  style={{ fontFamily: 'Roboto, sans-serif' }}
                >
                  Access
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Image Card */}
          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-500">
              <Image
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920&q=80"
                alt="Athlete training at FitForce Gym"
                width={600}
                height={700}
                className="object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div 
                      className="text-slate-900 font-semibold text-lg"
                      style={{ fontFamily: 'Oswald, sans-serif' }}
                    >
                      Peak Performance Guarantee
                    </div>
                    <div 
                      className="text-slate-600 text-sm"
                      style={{ fontFamily: 'Roboto, sans-serif' }}
                    >
                      Results-driven training programs
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <a href="#services" className="flex flex-col items-center space-y-2 group">
          <span 
            className="text-white/80 text-sm font-medium group-hover:text-white transition-colors duration-300"
            style={{ fontFamily: 'Roboto, sans-serif' }}
          >
            Explore More
          </span>
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2 group-hover:border-white transition-colors duration-300">
            <div className="w-1 h-2 bg-white/80 rounded-full animate-bounce"></div>
          </div>
        </a>
      </div>
    </section>
  )
}