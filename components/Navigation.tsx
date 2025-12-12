import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { Language } from '../types';

interface NavigationProps {
  currentSection: string;
  onNavigate: (sectionId: string) => void;
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentSection, onNavigate, language, onLanguageChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => onNavigate('home')}
        >
          {/* Logo Local */}
          <div className="h-12 w-12 rounded-full border-2 border-primary bg-white flex items-center justify-center overflow-hidden">
             <img src="logo.jpeg" className="object-cover w-full h-full" alt="Logo IDALI" />
          </div>
          <span className={`font-bold text-xl hidden sm:block ${language === 'ar' ? 'font-arabic' : ''} ${scrolled ? 'text-primary' : 'text-white'}`}>
            {language === 'ar' ? 'إدعلي' : 'IDALI'}
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`font-medium transition-colors ${language === 'ar' ? 'font-arabic text-lg' : ''} ${
                currentSection === item.id 
                  ? 'text-accent' 
                  : scrolled ? 'text-gray-700 hover:text-primary' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label[language]}
            </button>
          ))}
          
          {/* Language Switcher Desktop */}
          <button 
            onClick={() => onLanguageChange(language === 'fr' ? 'ar' : 'fr')}
            className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all ${
              scrolled 
                ? 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary' 
                : 'border-white/50 text-white hover:bg-white/10'
            }`}
          >
            <Globe size={16} />
            <span className="font-bold text-sm">{language === 'fr' ? 'العربية' : 'Français'}</span>
          </button>
        </div>

        {/* Mobile Toggle & Lang */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={() => onLanguageChange(language === 'fr' ? 'ar' : 'fr')}
            className={`flex items-center gap-1 font-bold text-sm ${scrolled ? 'text-primary' : 'text-white'}`}
          >
            {language === 'fr' ? 'AR' : 'FR'}
          </button>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg ${scrolled ? 'text-gray-800' : 'text-white'}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t">
          <div className="flex flex-col p-4 space-y-4 text-center">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`text-center font-medium p-2 rounded hover:bg-gray-100 ${language === 'ar' ? 'font-arabic text-lg' : ''} ${
                  currentSection === item.id ? 'text-primary bg-blue-50' : 'text-gray-600'
                }`}
              >
                {item.label[language]}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};