import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import classNames from 'classnames';

import heroBg from './assets/images/pexels-photo-1552242.jpeg';
import card1 from './assets/images/pexels-photo-1547248.jpeg';
import card2 from './assets/images/pexels-photo-1552106.jpeg';
import card3 from './assets/images/pexels-photo-1865131.jpeg';
import card4 from './assets/images/pexels-photo-2827400.jpeg';
import card5 from './assets/images/pexels-photo-3755826.jpeg';
import card6 from './assets/images/pexels-photo-3768918.jpeg';
import card7 from './assets/images/pexels-photo-5327539.jpeg';
import card8 from './assets/images/pexels-photo-7289248.jpeg';

const navItems = [
  { id: 'about', label: 'About Us' },
  { id: 'specials', label: 'Special' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

function Header() {
  const [parent] = useAutoAnimate();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-blood">
      <div className="container-pro flex items-center justify-between py-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-aziziRed animate-pulse" />
          <span className="font-extrabold tracking-widest text-aziziRed text-xl">Azizi</span>
        </div>

        <nav className="hidden md:flex">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-white/80 hover:text-aziziRed transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:flex items-center">
          <AnimatedSearch />
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded border border-deepMaroon text-white hover:text-aziziRed transition"
          onClick={() => setIsOpen((v) => !v)}
          aria-label="Toggle Menu"
        >
          <span className={classNames('relative block h-5 w-6')}
            aria-hidden="true">
            <span className={classNames('absolute left-0 top-0 h-0.5 w-full bg-white transition', {
              'translate-y-2 rotate-45': isOpen,
            })} />
            <span className={classNames('absolute left-0 top-2 h-0.5 w-full bg-white transition', {
              'opacity-0': isOpen,
            })} />
            <span className={classNames('absolute left-0 top-4 h-0.5 w-full bg-white transition', {
              '-translate-y-2 -rotate-45': isOpen,
            })} />
          </span>
        </button>
      </div>

      <div ref={parent} className="md:hidden">
        {isOpen && (
          <div className="container-pro pb-4">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="block py-2 text-white/80 hover:text-aziziRed">
                    {item.label}
                  </a>
                </li>
              ))}
              <AnimatedSearch compact />
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

function AnimatedSearch({ compact = false }) {
  const [focused, setFocused] = React.useState(false);
  return (
    <div className={classNames('group relative', { 'w-full': compact })}>
      <input
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        type="text"
        placeholder="Search..."
        className={classNames(
          'bg-transparent border border-deepMaroon rounded-full px-4 py-2 text-sm outline-none transition-all placeholder-white/40',
          'focus:border-aziziRed focus:shadow-[0_0_0_3px] focus:shadow-aziziRed/20',
          compact ? 'w-full' : 'w-56'
        )}
      />
      <span className={classNames('absolute right-2 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-aziziRed transition-transform', {
        'scale-150': focused,
      })} />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative">
      <img src={heroBg} alt="gym background" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      <div className="relative container-pro py-24 lg:py-32 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Elevate Your Fitness with <span className="text-aziziRed">Azizi</span>
        </h1>
        <p className="mt-4 text-white/80 max-w-2xl mx-auto">
          Modern training programs, expert coaches, and a community that keeps you motivated.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <a href="#specials" className="px-6 py-3 rounded-full bg-aziziRed text-black font-semibold hover:bg-blood transition" data-aos="zoom-in">Explore Specials</a>
          <a href="#contact" className="px-6 py-3 rounded-full border border-aziziRed text-white hover:bg-aziziRed hover:text-black transition" data-aos="zoom-in" data-aos-delay="100">Join Now</a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container-pro py-16 text-center" data-aos="fade-up">
      <h2 className="text-3xl font-bold text-aziziRed">About Us</h2>
      <p className="mt-4 text-white/80 max-w-3xl mx-auto">
        At Azizi Gym, we blend cutting-edge equipment with personalized coaching. Our mission is to make fitness accessible, enjoyable, and transformative.
      </p>
    </section>
  );
}

const specials = [card1, card2, card3, card4, card5, card6, card7, card8];

function Specials() {
  const [parent] = useAutoAnimate();
  return (
    <section id="specials" className="container-pro py-16 text-center">
      <h2 className="text-3xl font-bold text-aziziRed" data-aos="fade-up">Special</h2>
      <div ref={parent} className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {specials.map((src, idx) => (
          <div key={idx} className="group relative overflow-hidden rounded-xl border border-deepMaroon bg-black/40 hover:bg-black/60 transition text-center" data-aos="zoom-in" data-aos-delay={idx * 50}>
            <img src={src} alt="special" className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="p-4">
              <h3 className="font-semibold">Elite Program {idx + 1}</h3>
              <p className="text-white/70 text-sm mt-1">High-intensity sessions designed to push your limits.</p>
              <button className="mt-4 px-4 py-2 rounded-full border border-aziziRed text-white hover:bg-aziziRed hover:text-black transition mx-auto">Learn More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="container-pro py-16 text-center" data-aos="fade-up">
      <h2 className="text-3xl font-bold text-aziziRed">Testimonials</h2>
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        {[1, 2, 3].map((n) => (
          <blockquote key={n} className="rounded-xl border border-deepMaroon p-6 bg-black/40 text-center">
            <p className="text-white/80">“Azizi transformed my routine. The coaches are amazing and supportive.”</p>
            <footer className="mt-4 text-white/60">— Member {n}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container-pro py-16 text-center" data-aos="fade-up">
      <h2 className="text-3xl font-bold text-aziziRed">Contact</h2>
      <form className="mt-6 grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
        <input className="bg-black/60 border border-deepMaroon rounded-md px-4 py-3 outline-none focus:border-aziziRed" placeholder="Name" />
        <input className="bg-black/60 border border-deepMaroon rounded-md px-4 py-3 outline-none focus:border-aziziRed" placeholder="Email" type="email" />
        <textarea className="md:col-span-2 bg-black/60 border border-deepMaroon rounded-md px-4 py-3 outline-none focus:border-aziziRed" rows="5" placeholder="Your message" />
        <div className="md:col-span-2 flex justify-center">
          <button className="mt-2 px-6 py-3 rounded-full bg-aziziRed text-black font-semibold hover:bg-blood transition">Send</button>
        </div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 border-t border-deepMaroon">
      <div className="container-pro py-6 flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-aziziRed animate-pulse" />
          <span className="font-bold text-white/80">Azizi Gym</span>
        </div>
        <p className="text-white/60 text-sm">© {new Date().getFullYear()} Azizi. All rights reserved.</p>
        <div className="flex gap-3">
          <a href="#about" className="text-white/60 hover:text-aziziRed">About</a>
          <a href="#specials" className="text-white/60 hover:text-aziziRed">Special</a>
          <a href="#testimonials" className="text-white/60 hover:text-aziziRed">Testimonials</a>
          <a href="#contact" className="text-white/60 hover:text-aziziRed">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, offset: 40 });
  }, []);

  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Specials />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}


