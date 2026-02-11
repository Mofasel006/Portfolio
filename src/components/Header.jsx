import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useScrollPosition } from '../hooks/useScrollPosition';
import { navItems } from '../data/socialLinks';
import { scrollToSection } from '../utils/smoothScroll';

const sectionIds = ['home', 'about', 'education', 'work', 'projects', 'contact'];

export default function Header() {
  const scrollY = useScrollPosition();
  const [activeSection, setActiveSection] = useState('home');
  const scrolled = scrollY > 50;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px', threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const id = href.replace('#', '');
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-black/40 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <motion.a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="text-xl font-semibold text-white"
          whileHover={{ opacity: 0.9 }}
        >
          &lt;&#47;&gt;
        </motion.a>
        <ul className="flex items-center gap-8">
          {navItems.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={item.href}>
                <motion.a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative text-sm font-medium transition-colors duration-300 ${
                    isActive ? 'text-accent' : 'text-text-secondary hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-1/2 h-0.5 -translate-x-1/2 bg-accent transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </motion.a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
