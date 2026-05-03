import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X, LogOut, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import { auth, subscribeToAuth } from '../services/firebaseService';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(auth.currentUser);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = subscribeToAuth((user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const links = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.buyer'), path: '/alici' },
    { name: t('nav.supplier'), path: '/tedarikci' },
    { name: t('nav.catalog'), path: '/katalog' },
    { name: t('nav.rfq'), path: '/rfq' },
    { name: t('nav.logistics'), path: '/lojistik' },
    { name: t('nav.investors'), path: '/investors' },
    { name: t('nav.contact'), path: '/iletisim' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] px-6 md:px-12 py-6 flex items-center justify-between transition-all duration-300 ${scrolled || isOpen ? 'bg-bg/95 backdrop-blur-xl border-b border-gold/10 !py-4' : 'bg-gradient-to-b from-bg/95 to-transparent'}`}>
        <Link to="/" className="font-serif text-[22px] font-medium tracking-[0.12em] text-text-primary uppercase no-underline relative z-[110]">
          CONS<span className="text-gold">VECTUM</span>
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-9">
          {links.map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path}
              className={({ isActive }) => `text-[11px] font-medium tracking-[0.1em] text-text-dim uppercase no-underline transition-colors hover:text-gold ${isActive ? 'text-gold' : ''}`}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-6 relative z-[110]">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-text-dim hover:text-gold transition-colors group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold/20">
                  <UserIcon size={14} />
                </div>
                <span className="text-[10px] font-medium tracking-[0.1em] uppercase hidden sm:block">
                  {user.email?.split('@')[0]}
                </span>
              </div>
              <button 
                onClick={async () => {
                  await signOut(auth);
                  navigate('/');
                }}
                className="text-text-dim hover:text-red-400 transition-colors p-2"
                title="Çıkış Yap"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link 
              to="/giris" 
              id="nav-login-btn"
              className="text-[11px] font-medium tracking-[0.1em] text-text-dim uppercase no-underline transition-colors hover:text-gold"
            >
              {t('nav.login')}
            </Link>
          )}
          
          <Link to="/iletisim" className="hidden sm:block bg-gold text-bg px-5 py-2 rounded-[4px] text-[11px] font-semibold tracking-[0.1em] uppercase transition-all hover:opacity-90">
            {t('nav.demo')}
          </Link>

          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-text-primary hover:text-gold transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] bg-bg pt-24 px-6 md:px-12 flex flex-col gap-6 lg:hidden"
          >
            <div className="flex justify-end mb-4">
              <LanguageSwitcher />
            </div>
            {links.map((link) => (
              <NavLink 
                key={link.path} 
                to={link.path}
                className={({ isActive }) => `text-xl font-serif tracking-widest text-text-primary uppercase no-underline py-2 border-b border-white/5 ${isActive ? 'text-gold' : ''}`}
              >
                {link.name}
              </NavLink>
            ))}
            <Link 
              to="/giris" 
              className="mt-6 text-center text-text-dim uppercase tracking-widest text-sm hover:text-gold transition-colors"
            >
              {t('nav.login')}
            </Link>
            <Link 
              to="/iletisim" 
              className="bg-gold text-bg text-center py-4 rounded-[4px] font-bold uppercase tracking-widest"
            >
              {t('nav.demo')}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
