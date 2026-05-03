import { motion } from 'motion/react';
import { MapPin, Truck, Ship, Box, CheckCircle2, Clock, Globe } from 'lucide-react';

export default function Shipment() {
  const currentOrders = [
    {
      id: "RFQ-7829-TR",
      product: "HEA 240 Çelik Profil (50 Ton)",
      origin: "Ereğli Haddehane",
      destination: "Gebze Şantiyesi",
      status: "Yolda",
      progress: 65,
      estimatedArrival: "24 Nisan 2024",
      milestones: [
        { label: "Sipariş Onaylandı", date: "18 Nisan", completed: true },
        { label: "Üretim Tamamlandı", date: "20 Nisan", completed: true },
        { label: "Sevkiyata Çıktı", date: "21 Nisan", completed: true },
        { label: "Gümrük Geçişi", date: "N/A", completed: false },
        { label: "Şantiye Teslimat", date: "Tahmini 24 Nisan", completed: false },
      ]
    },
    {
      id: "RFQ-5512-DE",
      product: "Paslanmaz Çelik Sac (10 Ton)",
      origin: "Duisburg Fabrika, Almanya",
      destination: "Dilovası Depo",
      status: "Yükleniyor",
      progress: 25,
      estimatedArrival: "2 Mayıs 2024",
      milestones: [
        { label: "Sipariş Onaylandı", date: "20 Nisan", completed: true },
        { label: "Yükleme Başladı", date: "22 Nisan", completed: true },
        { label: "Liman Sevkiyat", date: "Bekleniyor", completed: false },
        { label: "Gemide", date: "Bekleniyor", completed: false },
        { label: "Teslimat", date: "Tahmini 2 Mayıs", completed: false },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen">
      <div className="section-label">Lojistik İzleme</div>
      <h1 className="section-title">Gerçek Zamanlı <em className="italic text-gold not-italic">Sevkiyat Takibi</em></h1>
      
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Orders List */}
        <div className="lg:col-span-2 space-y-12">
          {currentOrders.map((order, idx) => (
            <motion.div 
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bg-secondary border border-white/5 rounded-sm p-8 group hover:border-gold/20 transition-all"
            >
              <div className="flex flex-col md:flex-row justify-between gap-6 mb-10">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="text-gold font-mono text-xs uppercase tracking-widest">{order.id}</span>
                    <span className="px-2 py-0.5 bg-gold/10 text-gold text-[9px] font-bold uppercase rounded-sm">{order.status}</span>
                  </div>
                  <h3 className="text-xl font-serif text-text-primary">{order.product}</h3>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <div className="text-[10px] text-text-faint uppercase tracking-widest mb-1">Tahmini Varış</div>
                    <div className="text-sm font-medium text-text-primary flex items-center gap-2 justify-end">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {order.estimatedArrival}
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative h-1 bg-white/5 rounded-full mb-12 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${order.progress}%` }}
                  className="absolute h-full bg-gold"
                />
              </div>

              {/* Milestones */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {order.milestones.map((ms, i) => (
                  <div key={i} className="space-y-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${ms.completed ? 'bg-gold/10 border-gold text-gold' : 'border-white/10 text-text-faint'}`}>
                      {ms.completed ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className={`text-[10px] font-bold uppercase tracking-tight mb-1 ${ms.completed ? 'text-text-primary' : 'text-text-faint'}`}>{ms.label}</div>
                      <div className="text-[9px] text-text-faint font-mono">{ms.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Sidebar Mini-Map & Stats */}
        <aside className="space-y-8">
          <div className="bg-bg-secondary border border-gold/10 rounded-sm p-8 overflow-hidden relative group">
            <div className="absolute inset-0 bg-[#1a1a1a] opacity-50 z-0" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-gold text-[10px] font-bold uppercase tracking-widest mb-6">
                <Globe className="w-3.5 h-3.5" />
                Türkiye Lojistik Haritası (Canlı)
              </div>
              
              {/* Simulated Turkey Map */}
              <div className="aspect-[1.6/1] bg-bg/50 border border-white/5 rounded-[4px] relative overflow-hidden group-hover:border-gold/30 transition-all duration-700">
                {/* Live Scanner Overlay */}
                <motion.div 
                  initial={{ top: 0 }}
                  animate={{ top: "100%" }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[1px] bg-gold/20 shadow-[0_0_15px_rgba(200,169,110,0.5)] z-20 pointer-events-none"
                />

                <svg viewBox="0 0 800 400" className="w-full h-full opacity-60">
                  {/* Detailed Turkey Outline (Approximate but better) */}
                  <path 
                    d="M100,180 C110,160 130,155 150,150 C180,145 200,140 230,135 C260,130 300,125 350,125 C400,125 450,120 500,115 C550,110 600,105 650,110 C700,115 750,130 770,160 C780,180 785,210 780,240 C775,270 760,290 730,310 C700,330 650,340 600,345 C550,350 450,345 400,350 C350,355 300,355 250,350 C200,345 150,340 120,320 C90,300 80,270 85,240 C90,210 95,190 100,180 Z" 
                    fill="url(#mapGradient)" 
                    stroke="currentColor" 
                    strokeWidth="0.5" 
                    className="text-gold/20"
                  />
                  
                  {/* Routes */}
                  <path 
                    id="route1"
                    d="M150,180 C200,185 250,190 300,185" 
                    fill="none" 
                    stroke="rgba(200,169,110,0.1)" 
                    strokeWidth="1" 
                  />
                  <path 
                    id="route2"
                    d="M650,220 C550,230 450,220 300,185" 
                    fill="none" 
                    stroke="rgba(200,169,110,0.1)" 
                    strokeWidth="1" 
                  />

                  {/* Animated Moving Marker (Truck) */}
                  <circle r="3" fill="#c8a96e" className="shadow-lg shadow-gold/50">
                    <animateMotion dur="6s" repeatCount="indefinite" path="M150,180 C200,185 250,190 300,185" />
                  </circle>
                  <circle r="3" fill="#c8a96e" className="shadow-lg shadow-gold/50">
                    <animateMotion dur="8s" repeatCount="indefinite" path="M650,220 C550,230 450,220 300,185" />
                  </circle>

                  <defs>
                    <radialGradient id="mapGradient" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#c8a96e" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#c8a96e" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#c8a96e" stopOpacity="0" />
                      <stop offset="50%" stopColor="#c8a96e" stopOpacity="1" />
                      <stop offset="100%" stopColor="#c8a96e" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Cities / Pings */}
                <div className="absolute top-[42%] left-[18%] group">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full animate-ping absolute" />
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] text-text-faint uppercase font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-bg/90 border border-gold/20 px-2 py-0.5 rounded-sm z-30">Istanbul / Gebze</span>
                </div>
                
                <div className="absolute top-[48%] left-[38%] group">
                  <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] text-text-faint uppercase font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-bg/90 border border-gold/20 px-2 py-0.5 rounded-sm z-30">Ankara Hub</span>
                </div>

                <div className="absolute top-[52%] left-[78%] group">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] text-emerald-500 uppercase font-mono whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-bg/90 border border-emerald-500/20 px-2 py-0.5 rounded-sm z-30">Iskenderun Port</span>
                </div>

                {/* Live Data Overlay */}
                <div className="absolute bottom-2 left-3 font-mono text-[7px] text-gold/60 space-y-0.5 uppercase tracking-tighter">
                  <div>Lat: 39.9334 | Lng: 32.8597</div>
                  <div>Status: OPTIMIZED_ROUTING</div>
                  <div>Network: CONS_NODE_07</div>
                </div>

                <div className="absolute top-2 right-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[7px] text-emerald-500/80 font-mono uppercase tracking-widest">Live Feed</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                  <span className="text-[10px] text-text-faint uppercase tracking-wider">Aktif Rota</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-text-faint uppercase tracking-wider">Liman Yoğun</span>
                </div>
              </div>
              
              <p className="mt-6 text-[11px] text-text-dim leading-relaxed border-t border-white/5 pt-6">
                Bulut tabanlı Takip Sistemi (BTS) ile yükleriniz Türkiye genelinde ve sınır ötesinde anlık izlenir. 
                <span className="text-gold font-medium"> Ereğli-Gebze</span> hattında yoğunluk tespit edildi, alternatif varış süreleri hesaplanıyor.
              </p>
            </div>
          </div>

          <div className="bg-gold/5 border border-gold/10 p-8 rounded-sm">
            <h4 className="text-[10px] font-bold text-gold uppercase tracking-widest mb-6 border-b border-gold/20 pb-4 flex items-center gap-2">
              <Truck className="w-3 h-3" /> Nakliye Özeti
            </h4>
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-[11px] text-text-dim font-medium uppercase tracking-tight">Aktif Sevkiyat:</span>
                <span className="text-xl font-serif text-gold">04</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[11px] text-text-dim font-medium uppercase tracking-tight">Ortalama Teslimat:</span>
                <span className="text-xl font-serif text-gold">4.2 Gün</span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[11px] text-text-dim font-medium uppercase tracking-tight">Gecikme Oranı:</span>
                <span className="text-xl font-serif text-gold">%1.2</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
