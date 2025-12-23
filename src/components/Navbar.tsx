import  { useState } from 'react';
import { Link } from 'react-router';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex items-center">
            <div className="shrink-0 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                 {/* Replace with your <img src="/logo.jpg" /> */}
                <img src="src\assets\First_Class_Prevasity_Logo.png" alt="logo" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 hidden md:block">
                First Class Prevasity
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            
            <Link to="dashboard" className="text-gray-600 hover:text-blue-600 font-medium transition">Dashboard</Link>
            <Link to="courses" className="text-gray-600 hover:text-blue-600 font-medium transition">Courses</Link>
             
            <Link to="goals" className="text-gray-600 hover:text-blue-600 font-medium transition">Goal</Link>
            <Link to="results" className="text-gray-600 hover:text-blue-600 font-medium transition">Results</Link>
            
              <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
              Get Started
            </button>
            
            
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
           
            <Link to="dashboard" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-md">Dashboard</Link>
            <Link to="courses" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-md">Courses</Link>
             <Link to="results" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-md">Goal</Link>
           
            <Link to="results" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-md">Results</Link>
            <button className="w-full mt-2 bg-blue-600 text-white px-3 py-3 rounded-md font-semibold">
              Get Started
            </button>
           
             
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;