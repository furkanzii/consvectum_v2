import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation, Trans } from 'react-i18next';
import PriceWidget from '../components/PriceWidget';

export default function Home() {
  const { t } = useTranslation();

  const problems = [
    { num: '01', title: t('problems.p1.title'), desc: t('problems.p1.desc'), tag: t('problems.p1.tag') },
    { num: '02', title: t('problems.p2.title'), desc: t('problems.p2.desc'), tag: t('problems.p2.tag') },
    { num: '03', title: t('problems.p3.title'), desc: t('problems.p3.desc'), tag: t('problems.p3.tag') },
  ];

  const beforeAfter = [
    { 
      type: 'before', 
      label: t('solution.before'), 
      items: t('solution.items.before', { returnObjects: true }) as string[] 
    },
    { 
      type: 'after', 
      label: t('solution.after'), 
      items: t('solution.items.after', { returnObjects: true }) as string[] 
    },
  ];

  const steps = [
    { num: 1, title: t('steps.s1.title'), desc: t('steps.s1.desc') },
    { num: 2, title: t('steps.s2.title'), desc: t('steps.s2.desc') },
    { num: 3, title: t('steps.s3.title'), desc: t('steps.s3.desc') },
    { num: 4, title: t('steps.s4.title'), desc: t('steps.s4.desc') },
    { num: 5, title: t('steps.s5.title'), desc: t('steps.s5.desc') },
  ];

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-10 pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.04)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_50%,black_20%,transparent_80%)] -z-10" />
        <div className="absolute top-1/5 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse,rgba(200,169,110,0.08)_0%,transparent_70%)] pointer-events-none -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 text-gold text-[11px] font-medium tracking-[0.25em] uppercase mb-7 before:content-[''] before:block before:w-8 before:h-[1px] before:bg-gold/30 after:content-[''] after:block after:w-8 after:h-[1px] after:bg-gold/30"
        >
          {t('hero.badge')}
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-[clamp(52px,7vw,100px)] font-light leading-[1.05] tracking-tight text-text-primary mb-7 max-w-[900px]"
        >
          <Trans i18nKey="hero.title" components={{ br: <br />, gold: <em className="italic text-gold not-italic" /> }}>
            Tedarik Sürecini<br /><em className="italic text-gold not-italic">%60 Hızlandır</em>
          </Trans>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[17px] font-light text-text-dim max-w-[540px] leading-relaxed mb-12"
        >
          {t('hero.subtitle')}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link to="/iletisim" className="btn-primary">{t('hero.cta_demo')}</Link>
          <Link to="/alici" className="btn-ghost">{t('hero.cta_how')}</Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-32 flex flex-col md:flex-row gap-8 md:gap-12 items-center"
        >
          {[
            { num: '%60', label: t('hero.stats.faster') },
            { num: '3×', label: t('hero.stats.more_offers') },
            { num: '%100', label: t('hero.stats.security') },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="font-serif text-[38px] text-gold leading-none">{stat.num}</div>
                <div className="text-[11px] text-text-faint uppercase mt-2 tracking-widest">{stat.label}</div>
              </div>
              {i < 2 && <div className="hidden md:block w-[1px] h-10 bg-text-faint" />}
            </div>
          ))}
        </motion.div>
      </section>

      <PriceWidget />

      {/* SORUNLAR */}
      <section className="py-24 px-6 md:px-12 max-w-[1200px] mx-auto">
        <div className="section-label">{t('problems.label')}</div>
        <h2 className="section-title">
          <Trans i18nKey="problems.title" components={{ gold: <em className="italic text-gold not-italic" /> }}>
            Sektörün <em className="italic text-gold not-italic">kırdığı</em> üç temel süreç
          </Trans>
        </h2>
        
        <div className="grid md:grid-row-3 lg:grid-cols-3 gap-0.5 bg-white/5 border border-white/5 rounded-sm overflow-hidden">
          {problems.map((prob, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-secondary p-12 relative group"
            >
              <div className="font-serif text-[64px] font-extralight text-gold/10 absolute top-7 right-9 group-hover:text-gold/20 transition-colors">{prob.num}</div>
              <div className="w-11 h-11 bg-gold/15 rounded-full flex items-center justify-center mb-7">
                <div className="w-5 h-5 border-2 border-gold rounded-sm" />
              </div>
              <h3 className="font-serif text-2xl text-text-primary mb-3.5 leading-snug">{prob.title}</h3>
              <p className="text-sm text-text-dim leading-relaxed mb-5">{prob.desc}</p>
              <span className={`text-[11px] font-medium tracking-widest uppercase px-3 py-1.5 rounded-[2px] ${i === 1 ? 'text-red-400 bg-red-400/10' : i === 2 ? 'text-orange-400 bg-orange-400/10' : 'text-blue-400 bg-blue-400/10'}`}>{prob.tag}</span>
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="bg-bg-secondary py-24 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="section-label">{t('solution.label')}</div>
          <h2 className="section-title">
            <Trans i18nKey="solution.title" components={{ gold: <em className="italic text-gold not-italic" /> }}>
              Her soruna karşı <em className="italic text-gold not-italic">somut bir yanıt</em>
            </Trans>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-0.5 bg-white/5 border border-white/5">
            {beforeAfter.map((ba, i) => (
              <div key={i} className={`p-12 ${ba.type === 'after' ? 'bg-gradient-to-br from-[#161610] to-[#161614]' : 'bg-[#161616]'}`}>
                <div className="flex items-center gap-3 mb-9">
                  <span className={`text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-[2px] ${ba.type === 'after' ? 'bg-gold text-bg' : 'bg-white/5 text-text-faint'}`}>
                    {ba.type === 'after' ? t('solution.after_label') : t('solution.before_label')}
                  </span>
                  <span className="font-serif text-[22px] text-text-primary">{ba.label}</span>
                </div>
                <div className="space-y-6">
                  {ba.items.map((item, j) => (
                    <div key={j} className="flex gap-3.5 items-start">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${ba.type === 'after' ? 'bg-gold' : 'bg-red-400/60'}`} />
                      <p className={`text-sm leading-relaxed ${ba.type === 'after' ? 'text-text-primary' : 'text-text-dim'}`}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="py-24 px-6 md:px-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto">
          <div className="section-label">{t('steps.label')}</div>
          <h2 className="section-title">
            <Trans i18nKey="steps.title" components={{ gold: <em className="italic text-gold not-italic" /> }}>
              Beş adımda <em className="italic text-gold not-italic">eksiksiz tedarik</em>
            </Trans>
          </h2>
          
          <div className="flex flex-col lg:flex-row gap-0 relative">
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-line to-transparent z-0" />
            {steps.map((step, i) => (
              <div key={i} className="flex-1 px-7 relative text-center group mb-12 lg:mb-0">
                <div className="w-20 h-20 border border-gold-line bg-bg rounded-full flex items-center justify-center mx-auto mb-7 relative z-10 group-hover:bg-gold-dim group-hover:border-gold transition-all">
                  <span className="font-serif text-[28px] text-gold">{step.num}</span>
                </div>
                <h3 className="font-serif text-xl text-text-primary mb-2.5">{step.title}</h3>
                <p className="text-[13px] text-text-dim leading-relaxed">{step.desc}</p>
                {i < 4 && <div className="hidden lg:block absolute top-8 -right-0.5 text-gold-line text-lg">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 text-center bg-gradient-to-b from-bg to-[#0d0c09]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="section-label justify-center">{t('cta.label')}</div>
          <h2 className="section-title mb-6">
            <Trans i18nKey="cta.title" components={{ gold: <em className="italic text-gold not-italic" /> }}>
              Platformu <em className="italic text-gold not-italic">canlı görün</em>
            </Trans>
          </h2>
          <p className="text-text-dim mb-10 text-lg">{t('cta.subtitle')}</p>
          <Link to="/iletisim" className="btn-primary px-12">{t('cta.btn')}</Link>
        </motion.div>
      </section>
    </div>
  );
}
