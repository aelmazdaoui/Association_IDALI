import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Section } from './components/Section';
import { REALIZED_PROJECTS, FUTURE_PROJECTS, TEAM, TRANSLATIONS } from './constants';
import { Language } from './types';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  ChevronRight,
  ChevronLeft, 
  Users, 
  CheckCircle2,
  Target,
  Play
} from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState<Language>('fr');

  const t = TRANSLATIONS;

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isRTL = language === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';
  const fontClass = isRTL ? 'font-arabic' : 'font-sans';

  return (
    <div className={`min-h-screen flex flex-col ${fontClass}`} dir={dir}>
      <Navigation 
        currentSection={activeSection} 
        onNavigate={scrollToSection} 
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* HERO SECTION */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900">
        {/* Background Gradient au lieu de l'image cassée */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-slate-900 via-primary/30 to-slate-900">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <div className="mb-8 inline-block animate-fade-in-down">
             <div className="h-28 w-28 md:h-40 md:w-40 rounded-full border-4 border-white/90 shadow-2xl mx-auto mb-6 bg-white overflow-hidden flex items-center justify-center">
                <img 
                  src="logo.jpeg" 
                  alt="Logo Association IDALI" 
                  className="object-cover w-full h-full"
                />
             </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight drop-shadow-lg">
             <span className="text-accent">{language === 'ar' ? 'جمعية' : 'Association'}</span> {language === 'ar' ? 'إدعلي' : 'IDALI'}<br/>
             {language === 'ar' ? 'للتنمية والثقافة' : 'pour le Développement et la Culture'}
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 max-w-3xl mx-auto font-light drop-shadow-md">
            {t.hero.subtitle[language]}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button 
              onClick={() => scrollToSection('about')}
              className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-full font-bold transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/50"
            >
              {t.hero.cta_more[language]} 
              {isRTL ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-3 bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/50 rounded-full font-bold transition-all hover:scale-105"
            >
              {t.hero.cta_contact[language]}
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <Section 
        id="about" 
        title={t.about.title[language]} 
        subtitle={t.about.subtitle[language]}
        className="bg-white"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
            <p>{t.about.text1[language]}</p>
            <p>{t.about.text2[language]}</p>
            
            <div className={`bg-slate-50 p-6 rounded-xl border-accent mt-6 shadow-sm ${isRTL ? 'border-r-4' : 'border-l-4'}`}>
              <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-xl">
                <Target className="text-accent" size={24}/> {t.about.mission_title[language]}
              </h3>
              <p className="text-slate-600">
                {t.about.mission_text[language]}
              </p>
            </div>
            
            <div className="pt-4">
               <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <Users className="text-primary" /> {t.about.team_title[language]}
               </h4>
               <div className="grid sm:grid-cols-2 gap-4">
                {TEAM.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-100 shadow-sm">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">
                      {member.name.fr.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-gray-900">{member.name[language]}</p>
                      <p className="text-xs text-gray-500">{member.role[language]}</p>
                    </div>
                  </div>
                ))}
               </div>
            </div>
          </div>
          
          <div className="relative group">
             <div className="absolute inset-0 bg-primary rounded-2xl rotate-2 group-hover:rotate-1 transition-transform opacity-20"></div>
             <img 
                src="groupe.jpeg" 
                alt="Membres de l'association" 
                className="relative rounded-2xl shadow-xl w-full h-auto object-cover border-4 border-white"
              />
          </div>
        </div>
      </Section>

      {/* PROJECTS SECTION */}
      <Section 
        id="projects" 
        title={t.projects.title[language]} 
        subtitle={t.projects.subtitle[language]}
        className="bg-gray-50"
      >
        {/* VIDEO DE PRESENTATION */}
        <div className="mb-16">
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white relative bg-black aspect-video group">
             <video 
               className="w-full h-full object-cover"
               autoPlay
               loop
               muted
               playsInline
               controls
               preload="auto"
               poster="siege.jpeg"
             >
               <source src="test.MP4" type="video/mp4" />
               <source src="test.mp4" type="video/mp4" />
               Votre navigateur ne supporte pas la lecture de vidéos.
             </video>
             
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 pointer-events-none">
                <div className="flex items-center gap-3">
                   <div className="bg-primary/80 p-2 rounded-full backdrop-blur-sm animate-pulse">
                      <Play size={24} className="text-white fill-white" />
                   </div>
                   <p className="text-white text-lg font-medium drop-shadow-md">
                     {language === 'ar' ? 'فيديو تقديمي لمشاريعنا' : 'Vidéo de présentation de nos projets'}
                   </p>
                </div>
             </div>
          </div>
        </div>

        <div className="mb-20">
          <div className={`flex items-center gap-3 mb-8 px-4 ${isRTL ? 'border-r-4' : 'border-l-4'} border-green-500`}>
            <h3 className="text-2xl font-bold text-gray-800">{t.projects.realized_title[language]}</h3>
            <CheckCircle2 className="text-green-500" size={28} />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {REALIZED_PROJECTS.map((project) => (
              <div key={project.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="h-48 overflow-hidden relative">
                  {project.image ? (
                    <img 
                      src={project.image} 
                      alt={project.title[language]} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <Target className="text-gray-400" size={48} />
                    </div>
                  )}
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h4 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{project.title[language]}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed flex-grow">{project.description[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className={`flex items-center gap-3 mb-8 px-4 ${isRTL ? 'border-r-4' : 'border-l-4'} border-accent`}>
            <h3 className="text-2xl font-bold text-gray-800">{t.projects.future_title[language]}</h3>
            <Target className="text-accent" size={28} />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FUTURE_PROJECTS.map((project) => (
              <div key={project.id} className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-t-4 border-accent">
                {project.image && (
                   <div className="h-40 overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title[language]} 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                   </div>
                )}
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-3 text-gray-900">{project.title[language]}</h4>
                  <p className="text-gray-600 text-sm">{project.description[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* GALLERY SECTION */}
      <Section id="gallery" title={t.gallery.title[language]} className="bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Featured Large Item */}
          <div className="lg:col-span-2 lg:row-span-2 relative rounded-2xl overflow-hidden shadow-lg group">
             <img 
               src="siege.jpeg" 
               alt="Evénement associatif" 
               className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white font-bold text-lg">{t.gallery.featured_text[language]}</span>
             </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg group">
             <img 
               src="fontaine.jpeg" 
               alt="Enfants fontaine" 
               className="w-full h-full object-cover"
             />
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-lg group">
             <img 
               src="reservoir_montagne.jpeg" 
               alt="Construction montagne" 
               className="w-full h-full object-cover"
             />
          </div>

          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-lg group">
             <img 
               src="enfants_clown.jpeg" 
               alt="Enfants Clown" 
               className="w-full h-full object-cover object-top"
             />
          </div>
        </div>
      </Section>

      {/* CONTACT SECTION */}
      <Section id="contact" title={t.contact.title[language]} className="bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <div className="flex flex-col h-full">
            <h3 className="text-3xl font-bold mb-2">{t.contact.question_title[language]}</h3>
            <p className="text-gray-400 mb-8">{t.contact.question_text[language]}</p>
            
            <div className="space-y-6 flex-grow">
              <div className="flex items-center gap-5 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition border border-white/5">
                <div className="p-3 bg-primary rounded-full">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">{t.contact.address_label[language]}</p>
                  <p className="text-gray-300">Dowar Tamdest, Commune Tighdouine, Alhaouz, Maroc</p>
                </div>
              </div>
              
              <div className="flex items-center gap-5 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition border border-white/5">
                <div className="p-3 bg-green-600 rounded-full">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">{t.contact.phone_label[language]}</p>
                  <a href="tel:+212654668955" dir="ltr" className="text-gray-300 hover:text-white transition block text-left rtl:text-right">+212 654-66-89-55</a>
                </div>
              </div>
              
              <div className="flex items-center gap-5 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition border border-white/5">
                <div className="p-3 bg-orange-500 rounded-full">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="font-bold text-lg">{t.contact.email_label[language]}</p>
                  <a href="mailto:contact@association-idali.com" className="text-gray-300 hover:text-white transition block">contact@association-idali.com</a>
                </div>
              </div>

              {/* MAP INTEGRATION */}
              <div className="mt-6 rounded-xl overflow-hidden border border-white/10 shadow-lg h-64 relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54483.4578964972!2d-7.662582845330386!3d31.39692455325157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb01f353163359d%3A0xe54e6015520e542!2sTighdouine!5e0!3m2!1sfr!2sma!4v1714856412589!5m2!1sfr!2sma" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map Tighdouine"
                ></iframe>
                <div className="absolute bottom-2 left-2 bg-white/90 text-slate-900 px-3 py-1 rounded-md text-xs font-bold shadow">
                  Commune Tighdouine
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-[#1877F2] hover:text-white text-gray-400 transition-all transform hover:-translate-y-1 shadow-lg"><Facebook size={24}/></a>
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-[#1DA1F2] hover:text-white text-gray-400 transition-all transform hover:-translate-y-1 shadow-lg"><Twitter size={24}/></a>
                <a href="#" className="p-3 bg-slate-800 rounded-full hover:bg-[#E4405F] hover:text-white text-gray-400 transition-all transform hover:-translate-y-1 shadow-lg"><Instagram size={24}/></a>
              </div>
            </div>
          </div>

          <div className="bg-white text-slate-800 p-8 rounded-2xl shadow-2xl h-fit">
            <h3 className="text-2xl font-bold mb-6 text-gray-900">{t.contact.form_title[language]}</h3>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.contact.form_name[language]}</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="..." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.contact.form_email[language]}</label>
                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="..." />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">{t.contact.form_message[language]}</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition" placeholder="..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                {t.contact.form_submit[language]} {isRTL ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-black text-gray-500 py-10 border-t border-gray-900">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left rtl:md:text-right">
            <h4 className="text-white font-bold text-lg mb-2">{language === 'ar' ? 'جمعية إدعلي' : 'Association IDALI'}</h4>
            <p className="text-sm text-gray-600">{t.footer.slogan[language]}</p>
          </div>
          <div className="text-center md:text-right rtl:md:text-left text-xs">
            <p>&copy; {new Date().getFullYear()} {t.footer.rights[language]}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;