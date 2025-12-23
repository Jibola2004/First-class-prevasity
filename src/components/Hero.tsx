
const Hero = () => {
  return (
    <div className="relative bg-white overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-32 lg:pb-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <div className="sm:text-center lg:text-left lg:col-span-6">
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
              <span className="block">Master your studies with</span>
              <span className="block text-blue-600">First Class Precision.</span>
            </h1>
            <p className="mt-6 text-base text-gray-500 sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0">
              Track your courses, log study hours, and crush your academic goals. 
              Visualize your progress with real-time analytics designed for students 
              who aim for the top.
            </p>
            
            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
              <button className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition md:py-4 md:text-lg md:px-10 shadow-xl shadow-blue-200">
                Start Tracking Free
              </button>
              <button className="mt-3 sm:mt-0 flex items-center justify-center px-8 py-3 border border-gray-200 text-base font-bold rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition md:py-4 md:text-lg md:px-10">
                View Demo
              </button>
            </div>

            {/* Social Proof / Stats */}
            <div className="mt-10 border-t border-gray-100 pt-8">
              <div className="flex gap-8 justify-center lg:justify-start">
                <div>
                  <p className="text-2xl font-bold text-slate-900">98%</p>
                  <p className="text-sm text-gray-500 font-medium">Goal Completion</p>
                </div>
                <div className="border-l border-gray-200 h-10"></div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">10k+</p>
                  <p className="text-sm text-gray-500 font-medium">Students Active</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dashboard Preview Image */}
          <div className="mt-16 lg:mt-0 lg:col-span-6 relative">
            <div className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border-8 border-slate-800">
              {/* This represents your dashboard UI */}
              <div className="aspect-video bg-slate-800 p-4">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                {/* Mockup UI Elements */}
                <div className="space-y-4">
                  <div className="h-8 bg-slate-700 rounded w-1/3"></div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-24 bg-blue-600/20 border border-blue-500/30 rounded-lg"></div>
                    <div className="h-24 bg-slate-700 rounded-lg"></div>
                    <div className="h-24 bg-slate-700 rounded-lg"></div>
                  </div>
                  <div className="h-32 bg-slate-700 rounded-lg w-full"></div>
                </div>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Daily Goal</p>
                  <p className="text-sm font-extrabold text-slate-900">4h Study Time Reached</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;