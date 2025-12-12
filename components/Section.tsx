import React from 'react';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, title, subtitle, className = '', children }) => {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative inline-block">
            {title}
            <span className="absolute bottom-0 left-0 w-full h-1 bg-accent rounded transform translate-y-2"></span>
          </h2>
          {subtitle && (
            <p className="text-gray-600 mt-6 text-lg">{subtitle}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
};