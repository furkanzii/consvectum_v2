import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData as any).toString(),
    })
      .then(() => setSubmitted(true))
      .catch((error) => console.error(error));
  };

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[50vh] flex flex-col justify-end px-6 md:px-12 pb-24 pt-48 border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_30%,rgba(200,169,110,0.05)_0%,transparent_70%),radial-gradient(ellipse_30%_40%_at_10%_90%,rgba(200,169,110,0.03)_0%,transparent_60%)] -z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(200,169,110,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(200,169,110,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_30%,transparent_100%)] -z-10" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="section-label"
        >
          İletişim · İstanbul, Türkiye
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-[clamp(56px,8vw,120px)] font-light leading-[0.92] tracking-tight mb-10 max-w-4xl"
        >
          Birlikte<br /><em className="text-gold italic not-italic">Başlayalım</em>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="font-mono text-[11px] text-text-dim/80 max-w-lg leading-loose uppercase tracking-wider"
        >
          Tedarikçiden yatırımcıya, alıcıdan iş ortağına — doğru iletişim kanalını seçin ve 48 saat içinde geri dönelim.
        </motion.p>
      </section>

      {/* CONTENT */}
      <section className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-24">
          {/* INFO */}
          <div className="space-y-16">
            <div className="space-y-10">
              <div className="pb-10 border-b border-white/5 transition-colors hover:border-gold/30 group">
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em] block mb-3 group-hover:translate-x-2 transition-transform">E-posta</span>
                <a href="mailto:info@consvectum.com" className="font-serif text-2xl text-white hover:text-gold transition-colors block">info@consvectum.com</a>
                <p className="font-mono text-[10px] text-text-faint mt-3 uppercase tracking-widest">Genel sorular ve iş birliği için</p>
              </div>
              <div className="pb-10 border-b border-white/5 transition-colors hover:border-gold/30 group">
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em] block mb-3 group-hover:translate-x-2 transition-transform">LinkedIn</span>
                <a href="#" className="font-serif text-2xl text-white hover:text-gold transition-colors block">/in/consvectum</a>
                <p className="font-mono text-[10px] text-text-faint mt-3 uppercase tracking-widest">Haberler ve duyurular için</p>
              </div>
              <div className="pb-10 group">
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em] block mb-3 group-hover:translate-x-2 transition-transform">Konum</span>
                <div className="font-serif text-2xl text-white">İstanbul, Türkiye</div>
                <p className="font-mono text-[10px] text-text-faint mt-3 uppercase tracking-widest">Levent — Büyükdere Cad. No: 127</p>
              </div>
            </div>

            <div className="p-8 bg-white/[0.02] border border-white/5">
              <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em] block mb-5">Çalışma Saatleri</span>
              <div className="space-y-3 font-mono text-[10px] text-text-dim uppercase tracking-wider">
                <div className="flex justify-between"><span>Pazartesi — Cuma</span><span className="text-white">09:00 — 18:00</span></div>
                <div className="flex justify-between"><span>Cumartesi</span><span className="text-white">10:00 — 14:00</span></div>
                <div className="flex justify-between"><span>Pazar</span><span>Kapalı</span></div>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                <span className="font-mono text-[9px] text-gold uppercase tracking-[0.3em]">Çevrimiçi</span>
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="relative">
            {!submitted ? (
              <motion.form 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleSubmit}
                name="demo-talebi"
                data-netlify="true"
                className="bg-white/[0.02] border border-white/10 rounded-sm overflow-hidden"
              >
                <input type="hidden" name="form-name" value="demo-talebi" />
                <div className="p-10 space-y-px">
                  <div className="grid md:grid-cols-2 bg-white/10 gap-px">
                    <div className="bg-[#0e0e0e] p-6 space-y-2">
                      <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">Ad Soyad</label>
                      <input name="fullname" type="text" required className="w-full bg-transparent outline-none font-serif text-lg text-white border-b border-transparent focus:border-gold/30 transition-colors" />
                    </div>
                    <div className="bg-[#0e0e0e] p-6 space-y-2">
                      <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">Firma Adı</label>
                      <input name="company" type="text" className="w-full bg-transparent outline-none font-serif text-lg text-white border-b border-transparent focus:border-gold/30 transition-colors" />
                    </div>
                  </div>
                  <div className="bg-[#0e0e0e] p-6 space-y-3">
                    <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest block">Rolünüz</label>
                    <select name="role" className="w-full bg-transparent outline-none font-serif text-xl text-white cursor-pointer hover:text-gold transition-colors">
                      <option className="bg-bg">Seçiniz</option>
                      <option className="bg-bg">Tedarikçi</option>
                      <option className="bg-bg">Alıcı</option>
                      <option className="bg-bg">Yatırımcı</option>
                      <option className="bg-bg">Diğer</option>
                    </select>
                  </div>
                  <div className="grid md:grid-cols-2 bg-white/10 gap-px">
                    <div className="bg-[#0e0e0e] p-6 space-y-2">
                      <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">E-posta</label>
                      <input name="email" type="email" required className="w-full bg-transparent outline-none font-serif text-lg text-white" />
                    </div>
                    <div className="bg-[#0e0e0e] p-6 space-y-2">
                      <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">Telefon</label>
                      <input name="phone" type="tel" className="w-full bg-transparent outline-none font-serif text-lg text-white" />
                    </div>
                  </div>
                  <div className="bg-[#0e0e0e] p-6 space-y-2">
                    <label className="font-mono text-[9px] text-gold/60 uppercase tracking-widest">Mesajınız</label>
                    <textarea name="message" required className="w-full bg-transparent outline-none font-serif text-lg text-white min-h-[140px] resize-none" />
                  </div>
                  <div className="bg-[#0e0e0e] p-10 flex items-start gap-4">
                    <input name="kvkk_onay" type="checkbox" required className="mt-1 accent-gold w-4 h-4 cursor-pointer" id="kvkk" />
                    <label htmlFor="kvkk" className="font-mono text-[9px] text-text-dim leading-relaxed uppercase tracking-wider cursor-pointer">
                      KVKK kapsamında kişisel verilerimin işlenmesine onay veriyorum. Verileriniz yalnızca iletişim amacıyla kullanılacaktır.
                    </label>
                  </div>
                </div>
                <button type="submit" className="w-full bg-gold py-8 text-bg font-mono text-[11px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-bg transition-all flex items-center justify-center gap-4 group">
                  Gönder 
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </button>
              </motion.form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-20 bg-white/[0.02] border border-gold/20 rounded-sm relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,169,110,0.05)_0%,transparent_70%)]" />
                <div className="w-24 h-24 rounded-full border border-gold/30 flex items-center justify-center text-gold text-4xl mb-12 font-serif relative z-10 bg-bg">✓</div>
                <div className="relative z-10">
                  <h2 className="font-serif text-5xl text-white mb-6 font-light leading-tight">Talebiniz Başarıyla<br /><em className="text-gold italic not-italic">Gönderildi</em></h2>
                  <p className="font-mono text-[11px] text-text-dim uppercase tracking-[0.2em] max-w-sm mx-auto leading-loose opacity-80">
                    Ekibimiz başvurunuzu inceleyerek 24-48 saat içerisinde sizinle iletişime geçecektir. 
                    İlginiz için teşekkür ederiz.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)} 
                    className="mt-16 px-10 py-4 border border-gold/30 text-[10px] font-bold text-gold uppercase tracking-[0.3em] hover:bg-gold hover:text-bg transition-all rounded-sm"
                  >
                    Yeni İleti Gönder
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
