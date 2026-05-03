import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-bg border-t border-white/5 px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
      <Link to="/" className="font-serif text-lg font-normal tracking-[0.1em] text-text-dim uppercase no-underline">
        CONS<span className="text-gold">VECTUM</span>
      </Link>
      
      <div className="flex flex-wrap justify-center gap-8 text-[11px] font-medium tracking-[0.1em] text-text-dim uppercase">
        <Link to="/hakkimizda" className="hover:text-gold">{t('footer.about')}</Link>
        <Link to="/investors" className="hover:text-gold">{t('footer.investors')}</Link>
        <Link to="/iletisim" className="hover:text-gold">{t('footer.privacy')}</Link>
        <Link to="/iletisim" className="hover:text-gold">{t('footer.kvkk')}</Link>
      </div>

      <div className="text-[12px] text-text-faint font-light">
        {t('footer.rights')}
      </div>
    </footer>
  );
}
