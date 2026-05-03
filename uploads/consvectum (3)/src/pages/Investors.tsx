import { motion } from 'motion/react';

export default function Investors() {
  const metrics = [
    { val: '₺2T+', label: 'Toplam Pazar' },
    { val: '₺180B', label: 'Erişilebilir Segment' },
    { val: '2–4 Hafta', label: 'Ort. Tedarik Döngüsü' },
    { val: '0%', label: 'Dijital Penetrasyon' },
  ];

  const marketData = [
    { tag: 'TAM — Toplam Erişilebilir Pazar', val: '₺2T+', desc: "Türkiye'nin inşaat, altyapı ve imalat sektörlerini destekleyen toplam endüstriyel malzeme pazarı." },
    { tag: 'SAM — Hizmet Verilebilir Erişilebilir Pazar', val: '₺180B', desc: "Müteahhitler ve tedarikçiler arasındaki, dijital aracılığın anında değer yarattığı B2B tedarik segmenti." },
    { tag: 'SOM — Hizmet Verilebilir Elde Edilebilir Pazar', val: '₺12B', desc: "3. Yıl GMV hedefi. En büyük sanayi bölgelerindeki ilk 1.200 firma ve 4.800 tedarikçinin sisteme dahil edilmesi öngörülmektedir." },
  ];

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col justify-end px-6 md:px-12 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(200,169,110,0.06)_0%,transparent_70%),radial-gradient(ellipse_40%_60%_at_10%_80%,rgba(200,169,110,0.04)_0%,transparent_60%)] -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.04)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)] -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-[9px] text-gold uppercase tracking-[0.4em] mb-12 block"
        >
          Yatırımcı İlişkileri · Seed Round · 2025
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-[clamp(48px,7vw,108px)] font-light leading-[0.95] tracking-tight mb-16 max-w-5xl"
        >
          Türkiye'nin Endüstriyel<br /><em className="text-gold italic not-italic">Tedarik Zincirini</em><br />Dijitalleştiriyoruz
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap gap-12 lg:gap-24 items-end border-t border-white/10 pt-16"
        >
          {metrics.map((m, i) => (
            <div key={i} className="space-y-2">
              <div className="font-mono text-3xl text-gold tracking-tighter">{m.val}</div>
              <div className="font-mono text-[9px] text-text-dim/60 uppercase tracking-[0.2em]">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* MARKET */}
      <section className="py-32 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="section-label mb-12">02 — Pazar Büyüklüğü</div>
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            {/* Visual */}
            <div className="relative h-[500px] flex items-center justify-center">
              <div className="absolute w-[440px] h-[440px] rounded-full border border-gold/10 bg-gold/5 animate-[pulse_6s_infinite]" />
              <div className="absolute w-[300px] h-[300px] rounded-full border border-gold/30 bg-gold/5 flex flex-col items-center justify-center gap-1">
                <span className="text-[10px] font-mono text-text-dim uppercase">SAM</span>
                <span className="text-2xl font-mono text-gold">₺180B</span>
              </div>
              <div className="relative w-[140px] h-[140px] rounded-full border border-gold bg-gold/10 flex flex-col items-center justify-center gap-1 z-10">
                <span className="text-[8px] font-mono text-text-dim uppercase">SOM</span>
                <span className="text-sm font-mono text-gold">₺12B</span>
              </div>
            </div>
            {/* Data */}
            <div className="space-y-12">
              {marketData.map((m, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="pb-12 border-b border-white/5 last:border-0"
                >
                  <span className="text-[10px] font-mono text-gold uppercase tracking-[0.3em] block mb-4">{m.tag}</span>
                  <div className="text-6xl font-light tracking-tighter text-white mb-4">{m.val}</div>
                  <p className="text-sm font-mono text-text-dim max-w-sm leading-relaxed tracking-tight">{m.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-48 px-6 text-center bg-gradient-to-t from-gold/5 to-transparent border-t border-white/5">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="section-label justify-center mb-12">03 — Aksiyon</div>
          <h2 className="font-serif text-[clamp(48px,6vw,88px)] font-light leading-none mb-10">Yatırımcı<br /><em className="text-gold italic not-italic">Sunumunu İste</em></h2>
          <p className="text-sm font-mono text-text-dim uppercase tracking-widest max-w-sm mx-auto leading-relaxed mb-12">Detaylı pazar verilerimizi ve gelecek projeksiyonlarımızı içeren sunumu nitelikli yatırımcılarla paylaşıyoruz.</p>
          <button className="bg-transparent border border-gold px-12 py-5 text-gold font-mono text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-gold hover:text-bg transition-all">Detayları Gönder</button>
        </motion.div>
      </section>
    </div>
  );
}
