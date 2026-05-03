import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Globe } from 'lucide-react';
import { useState } from 'react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'tr', label: 'Türkçe', short: 'TR' }
  ];

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[1];

  const toggleLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative z-[120]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/20 bg-bg/50 backdrop-blur-md hover:border-gold/50 transition-all group"
      >
        <Globe className="w-3.5 h-3.5 text-gold/70 group-hover:text-gold" />
        <span className="text-[10px] font-bold tracking-widest text-text-dim group-hover:text-gold uppercase">
          {currentLanguage.short}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop to close */}
            <div 
              className="fixed inset-0 z-[-1]" 
              onClick={() => setIsOpen(false)} 
            />
            
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute right-0 mt-3 w-32 bg-bg-secondary border border-gold/10 rounded-lg shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <div className="py-1">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => toggleLanguage(lang.code)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-[11px] font-medium tracking-wider uppercase transition-colors hover:bg-gold/5 ${
                      i18n.language === lang.code ? 'text-gold' : 'text-text-dim'
                    }`}
                  >
                    <span>{lang.label}</span>
                    {i18n.language === lang.code && (
                      <motion.div 
                        layoutId="active-lang"
                        className="w-1 h-1 rounded-full bg-gold"
                      />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
