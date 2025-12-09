import React from 'react'
// import heroimage from "../../public/images/adobe"

function Hero() {
  return (
    <>
     <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-slate-900"></div>

      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(76,29,149,0.3)_0%,transparent_70%)] animate-pulse"></div>
      </div>

      {/* Content Container */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left Content (Text) */}
          <div className="w-full lg:w-1/2 pt-20 lg:pt-0 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
             AI driven<br className="hidden md:block" />
              <span className="text-purple-400">Student Guidance Platform</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
            From Confusion to Clarity — Let AI Lead the Way
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/signup">
              <button className="px-8 py-3 bg-purple-700 text-white font-medium rounded-lg transition-all duration-300 hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-700/30 focus:ring-4 focus:ring-purple-700/30">
               signup
              </button>
              </a>
             <a href="/login">
               <button className="px-8 py-3 bg-transparent text-white font-medium rounded-lg border border-white/30 transition-all duration-300 hover:bg-white/10 hover:border-white/50 focus:ring-4 focus:ring-white/20">
                login
              </button>
             </a>
            </div>
          </div>

          {/* Right Content (Image) */}
          <div className="w-full lg:w-1/2 animate-slide-up">
            <div className="relative">
              {/* Image Container with Glow Effect */}
              <div className="relative">
                <img 
                  src="/images/Adobe Express - file.png" 
                  alt="Person reading a book" 
                  className="w-full h-auto object-cover mix-blend-luminosity opacity-90"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-purple-900/20 rounded-full blur-xl"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-violet-900/20 rounded-full blur-xl"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
    
    
    </>
  )
}

export default Hero