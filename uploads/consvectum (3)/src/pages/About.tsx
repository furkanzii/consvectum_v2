import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* 1. HERO */}
      <section className="relative min-h-[80vh] flex items-end px-6 md:px-12 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,169,110,0.06)_0%,transparent_70%)]" />
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_256_256%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22noise%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%220.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
        
        <div className="relative z-10 max-w-4xl">
          <div className="section-label">Hakkımızda</div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-[clamp(52px,7.5vw,108px)] font-light leading-none tracking-tight text-white mb-12"
          >
            Endüstriyel<br />Tedariki<br /><em className="text-gold italic not-italic">Dönüştürüyoruz.</em>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-[17px] text-text-dim max-w-md leading-relaxed font-light"
          >
            Türkiye'nin üretim ekonomisini dijital şeffaflıkla yeniden inşa etmek için buradayız. 
            Hammadde alımında güven, hız ve görünürlük.
          </motion.p>
        </div>
      </section>

      {/* 2. VİZYON */}
      <section className="py-32 px-6 md:px-12 border-t border-white/5">
        <div className="grid md:grid-cols-2 gap-24 items-center max-w-[1200px] mx-auto">
          <div className="relative pl-12">
            <span className="absolute left-0 top-0 text-[120px] leading-none text-gold/20 font-serif -translate-y-6">"</span>
            <p className="font-serif text-[clamp(28px,3.5vw,52px)] font-light text-white leading-tight italic">
              Fiyat şeffaflığı olmayan bir pazar, verimsiz bir pazardır.
            </p>
          </div>
          <div className="space-y-16">
            <div>
              <h3 className="text-[10px] font-semibold tracking-widest text-gold uppercase mb-5">Vizyonumuz</h3>
              <p className="text-text-dim leading-relaxed font-light text-[15px]">Türkiye'nin endüstriyel hammadde ekosistemini; şeffaf fiyatlandırma, doğrulanmış tedarikçiler ve akıllı eşleştirme altyapısıyla 21. yüzyıla taşımak. Her üretici işletmenin güvenle, hızla ve doğru maliyetle tedarik yapabildiği bir Türkiye hayal ediyoruz.</p>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold tracking-widest text-gold uppercase mb-5">Misyonumuz</h3>
              <p className="text-text-dim leading-relaxed font-light text-[15px]">Alıcı ile tedarikçi arasındaki bilgi asimetrisini ortadan kaldırmak. Endüstriyel tedarik sürecini; müzakere gerektiren, opak ve yavaş bir deneyimden — şeffaf, ölçülebilir ve güvenceli bir platforma dönüştürmek.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FELSEFE */}
      <section className="bg-bg-secondary py-32 px-6 md:px-12 border-y border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="section-label">Felsefemiz</div>
          <div className="grid md:grid-cols-2 gap-24 items-start">
            <div className="space-y-10">
              <h2 className="section-title">İsmin<br /><em className="text-gold italic not-italic">Ruhu</em></h2>
              <div className="p-8 border border-gold/25 bg-gold/5 rounded-sm">
                <span className="font-serif text-4xl italic text-gold block mb-2">convectum</span>
                <span className="text-[10px] tracking-widest text-text-dim uppercase block mb-4">Latince — geçmiş zaman ortacı</span>
                <p className="text-sm text-text-dim/80 leading-relaxed font-light italic">
                  con- (birlikte) + vehere (taşımak, iletmek) — Birlikte taşımak. Birden fazla şeyi aynı anda, aynı yöne iletmek. 
                  Doğanın enerjiyi dağıtma biçimi: konveksiyon.
                </p>
              </div>
            </div>
            <div className="space-y-8 text-text-dim leading-loose font-light">
              <p><strong>CONSVECTUM</strong>, yalnızca bir tedarik platformu değil — Türkiye'nin üretim omurgasına akan bir iletim sistemi. Tıpkı konveksiyonun enerjiyi eşit dağıtması gibi, biz de fiyatları, talepleri ve kaynakları tüm pazara eşit ve anlık iletiyoruz.</p>
              <p>Endüstriyel hammadde alımı bugün hâlâ telefon görüşmeleri, belirsiz fiyat teklifleri ve kişisel tanışıklıkla yürüyor. <strong>Bu verimsizlik, Türkiye'nin rekabet gücünü doğrudan zedeliyor.</strong></p>
              <p>İsmimiz, platformun özündeki vaadi taşır: bilgiyi, talebi ve güveni — üreticiden tedarikçiye, köprüleyerek iletmek.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RAKAMLAR */}
      <section className="py-32 px-6 md:px-12 border-b border-white/5">
        <div className="max-w-[1200px] mx-auto">
          <div className="section-label">Pazar ve Etki</div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
            {[
              { val: '580', unit: 'Milyar TL', desc: 'Türkiye endüstriyel hammadde pazar büyüklüğü' },
              { val: '%12', unit: 'Dijitalleşme', desc: 'Endüstriyel tedarik süreçlerinin dijital oranı' },
              { val: '%60', unit: 'Daha Hızlı', desc: 'Hedeflenen temin süresi kısalması' },
              { val: '500', unit: 'İşletme', desc: 'İlk 12 ay aktif işletme hedefi' },
            ].map((stat, i) => (
              <div key={i} className="bg-bg p-10 relative overflow-hidden group">
                <div className="font-serif text-5xl lg:text-7xl text-gold mb-4 font-light tracking-tighter group-hover:scale-110 transition-transform duration-500 origin-left">{stat.val}</div>
                <div className="text-[11px] font-semibold text-white uppercase tracking-widest mb-3">{stat.unit}</div>
                <p className="text-xs text-text-dim leading-relaxed max-w-[140px]">{stat.desc}</p>
                <div className="absolute bottom-0 left-10 w-8 h-[1px] bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
