import React, { useState, useEffect } from 'react';
import {
  Users,
  BookOpen,
  Briefcase,
  ShieldCheck,
  Camera,
  Menu,
  X,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  Star
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const programs = [
    {
      title: "Liderazgo y Desarrollo",
      description: "Desarrolla las habilidades necesarias para guiar con propósito y autoridad en cualquier entorno.",
      icon: <Users className="w-8 h-8" />
    },
    {
      title: "Finanzas y Éxito",
      description: "Domina las leyes del dinero y la gestión estratégica para construir un patrimonio sólido.",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      title: "Relaciones y Comunicación",
      description: "Optimiza tu networking y capacidad de persuasión para conectar con la élite.",
      icon: <BookOpen className="w-8 h-8" />
    },
    {
      title: "Resiliencia",
      description: "Fortalece tu mentalidad ante la adversidad y mantén el enfoque en tus objetivos a largo plazo.",
      icon: <ShieldCheck className="w-8 h-8" />
    }
  ];

  const students = [
    { name: "Michael Chown", role: "Empresario", comment: "La academia cambió mi perspectiva sobre lo que significa ser un líder moderno." },
    { name: "Ehrasn Marellz", role: "Director Creativo", comment: "El networking en los eventos exclusivos no tiene precio." },
    { name: "Morinan Mcloro", role: "Inversionista", comment: "Un camino estructurado hacia el éxito que todo hombre debería recorrer." },
    { name: "Derizo Gadlaz", role: "Emprendedor", comment: "Define tu legado. Únete a la élite. Realmente funciona." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#1a2b4b] py-3 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="border-2 border-[#c5a059] p-1">
              <span className="text-white font-serif font-bold text-xl tracking-tighter">TOCAYO</span>
            </div>
            <span className="text-[#c5a059] text-[10px] tracking-[0.2em] font-light hidden sm:block uppercase">Academia</span>
          </div>

          <div className="hidden md:flex space-x-8 text-sm font-medium tracking-widest text-white uppercase">
            <a href="#inicio" className="hover:text-[#c5a059] transition-colors">Inicio</a>
            <a href="#programas" className="hover:text-[#c5a059] transition-colors">Programas</a>
            <a href="#contacto" className="bg-[#c5a059] px-5 py-2 text-[#1a2b4b] hover:bg-white transition-all">Contratar</a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#1a2b4b] absolute top-full left-0 w-full p-8 flex flex-col space-y-6 text-center text-white border-t border-white/10">
            <a href="#inicio" onClick={() => setIsMenuOpen(false)}>Inicio</a>
            <a href="#programas" onClick={() => setIsMenuOpen(false)}>Programas</a>
            <a href="#contacto" className="bg-[#c5a059] py-3 text-[#1a2b4b] font-bold" onClick={() => setIsMenuOpen(false)}>Contratar</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#1a2b4b]">
          <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
          <div className="absolute inset-0 bg-linear-to-r from-[#1a2b4b] via-[#1a2b4b]/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <div className="inline-block border-l-4 border-[#c5a059] pl-4">
              <p className="text-[#c5a059] tracking-[0.3em] uppercase text-sm font-light">Crecimiento Masculino</p>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight">
              Transforma <br />
              <span className="italic text-[#c5a059]">tu vida</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-md leading-relaxed">
              Únete a la élite. Un espacio diseñado para el hombre moderno que busca excelencia en finanzas, liderazgo y relaciones personales.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="#contacto" className="bg-[#c5a059] text-[#1a2b4b] px-8 py-4 font-bold text-center uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center group">
                Contratar Servicios
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </a>
              <a href="#programas" className="border border-white/30 text-white px-8 py-4 font-bold text-center uppercase tracking-widest hover:bg-white/10 transition-all">
                Ver Programas
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#c5a059]"></div>
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                alt="Leadership"
                className="relative z-10 w-full shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif text-[#1a2b4b]">El Camino del Hombre</h2>
            <div className="w-24 h-1 bg-[#c5a059] mx-auto"></div>
            <p className="text-xl text-slate-600 leading-relaxed italic">
              "No se trata solo de éxito financiero, se trata de la integridad, el propósito y la comunidad que construyes a tu alrededor."
            </p>
            <div className="grid md:grid-cols-2 gap-12 text-left mt-16">
              <p className="text-slate-600 leading-loose">
                La historia de Tocayo Academia nace de la necesidad de un espacio auténtico donde el hombre pueda desarrollarse sin filtros. Nuestra metodología combina la sabiduría clásica con las herramientas estratégicas del mundo corporativo y social actual.
              </p>
              <p className="text-slate-600 leading-loose">
                Entendemos que el crecimiento es un proceso de refinamiento constante. Aquí no solo aprendes, sino que te integras a una red de contactos de alto nivel donde el valor se mide por tu capacidad de impacto y tu resiliencia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programas" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <p className="text-[#c5a059] tracking-widest uppercase font-bold text-sm">Nuestros Pilares</p>
              <h2 className="text-4xl font-serif text-[#1a2b4b]">Programas de Desarrollo</h2>
            </div>
            <p className="text-slate-500 max-w-sm">Estructuras diseñadas para potenciar cada área crítica de tu vida profesional y personal.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((prog, idx) => (
              <div key={idx} className="bg-white p-8 border-t-4 border-[#c5a059] shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                <div className="mb-6 text-[#1a2b4b] group-hover:text-[#c5a059] transition-colors">
                  {prog.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1a2b4b] mb-4 uppercase tracking-tight">{prog.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {prog.description}
                </p>
                <button className="text-[#c5a059] font-bold text-xs uppercase tracking-widest flex items-center hover:underline">
                  Saber más <ChevronRight size={14} className="ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-[#1a2b4b] text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif leading-tight">Define tu Legado. <br /> Únete a la <span className="text-[#c5a059]">Elite.</span></h2>
              <p className="text-slate-400 leading-relaxed">
                Nuestras reuniones mensuales y eventos exclusivos son el corazón de Tocayo Academia. Aquí es donde las ideas se convierten en proyectos y los conocidos en hermanos.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#c5a059]/20 rounded-full flex items-center justify-center text-[#c5a059]">
                    <Users size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Networking de Valor</h4>
                    <p className="text-sm text-slate-400">Acceso directo a mentores y empresarios.</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#c5a059]/20 rounded-full flex items-center justify-center text-[#c5a059]">
                    <Camera size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Eventos Fotográficos</h4>
                    <p className="text-sm text-slate-400">Capturamos tu mejor versión para tu marca personal.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 relative">
              <div className="absolute inset-0 bg-[#c5a059]/5 -rotate-3 rounded-xl"></div>
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-2xl relative z-10 mt-8" alt="Team 1" />
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-2xl relative z-10" alt="Team 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-center text-3xl font-serif text-[#1a2b4b] mb-16 uppercase tracking-widest">Estudiantes Destacados</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {students.map((student, idx) => (
              <div key={idx} className="text-center space-y-4">
                <div className="relative mx-auto w-32 h-40 mb-6">
                  <div className="absolute inset-0 border border-[#c5a059] translate-x-2 translate-y-2"></div>
                  <div className="w-full h-full bg-slate-200 relative z-10 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <img
                      src={`https://i.pravatar.cc/300?img=${idx + 12}`}
                      alt={student.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h4 className="text-[#1a2b4b] font-bold uppercase tracking-tight">{student.name}</h4>
                <p className="text-[#c5a059] text-[10px] uppercase font-bold tracking-[0.2em]">{student.role}</p>
                <p className="text-slate-500 text-sm italic">"{student.comment}"</p>
                <div className="flex justify-center text-[#c5a059]">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#c5a059" />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 bg-[#1a2b4b] text-white p-12 flex flex-col justify-between">
              <div className="space-y-6">
                <h3 className="text-3xl font-serif">Contáctanos</h3>
                <p className="text-slate-400">Inicia tu transformación hoy.</p>
                <div className="space-y-4 pt-8">
                  <div className="flex items-center space-x-4">
                    <Mail className="text-[#c5a059]" size={20} />
                    <span className="text-sm">info@tocayoacademia.com</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Phone className="text-[#c5a059]" size={20} />
                    <span className="text-sm">+52 55 1234 5678</span>
                  </div>
                </div>
              </div>
              <div className="pt-12 border-t border-white/10">
                <div className="border-2 border-[#c5a059] inline-block p-1">
                  <span className="font-serif font-bold text-xl">TOCAYO</span>
                </div>
              </div>
            </div>

            <div className="md:w-3/5 p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Nombre Completo</label>
                    <input type="text" className="w-full border-b border-slate-300 py-2 focus:border-[#c5a059] outline-none" placeholder="Ej. Juan Pérez" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Email</label>
                    <input type="email" className="w-full border-b border-slate-300 py-2 focus:border-[#c5a059] outline-none" placeholder="tu@email.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Servicio de Interés</label>
                  <select className="w-full border-b border-slate-300 py-2 focus:border-[#c5a059] outline-none bg-transparent">
                    <option>Programa de Liderazgo</option>
                    <option>Asesoría Financiera</option>
                    <option>Membresía Elite Networking</option>
                    <option>Eventos Exclusivos</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Mensaje</label>
                  <textarea className="w-full border-b border-slate-300 py-2 focus:border-[#c5a059] outline-none h-32 resize-none" placeholder="Cuéntanos tus metas..."></textarea>
                </div>
                <button className="w-full bg-[#1a2b4b] text-white py-4 font-bold uppercase tracking-[0.2em] hover:bg-[#c5a059] transition-all">
                  Enviar Solicitud
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1a2e] text-slate-500 py-12 border-t border-white/5">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[10px] tracking-widest uppercase">© 2026 Tocayo Academia. Todos los derechos reservados.</p>
          <div className="flex space-x-6 text-[10px] tracking-widest uppercase">
            <a href="#" className="hover:text-[#c5a059]">Privacidad</a>
            <a href="#" className="hover:text-[#c5a059]">Instagram</a>
            <a href="#" className="hover:text-[#c5a059]">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;