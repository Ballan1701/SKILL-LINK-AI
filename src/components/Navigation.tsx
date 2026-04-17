import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 w-full z-50">
      <div className="glass-card border-0 border-b border-white/20 rounded-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold text-white">SkillLink AI</span>
            </Link>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                to="/features" 
                className={`transition-colors ${isActive('/features') ? 'text-blue-400' : 'text-white/80 hover:text-white'}`}
              >
                Features
              </Link>
              <Link 
                to="/how-it-works" 
                className={`transition-colors ${isActive('/how-it-works') ? 'text-blue-400' : 'text-white/80 hover:text-white'}`}
              >
                How It Works
              </Link>
              <Link 
                to="/stories" 
                className={`transition-colors ${isActive('/stories') ? 'text-blue-400' : 'text-white/80 hover:text-white'}`}
              >
                Stories
              </Link>
              <button className="glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30">
                Join Beta
              </button>
            </nav>

            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 glass-card mt-2 rounded-lg">
                <Link 
                  to="/features" 
                  className="block px-3 py-2 text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Features
                </Link>
                <Link 
                  to="/how-it-works" 
                  className="block px-3 py-2 text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  How It Works
                </Link>
                <Link 
                  to="/stories" 
                  className="block px-3 py-2 text-white/80 hover:text-white transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Stories
                </Link>
                <button className="w-full text-left px-3 py-2 glass-button bg-blue-500/20 text-blue-300 border-blue-400/30 hover:bg-blue-500/30 mt-2">
                  Join Beta
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navigation;