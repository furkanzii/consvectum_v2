import { 
  Building2, 
  Target, 
  TrendingUp, 
  FileCheck, 
  MapPin, 
  Clock, 
  DollarSign,
  ChevronRight,
  Bell
} from 'lucide-react';
import { auth, subscribeToAuth, db } from '../services/firebaseService';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Supplier() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (user) => {
      if (!user) {
        navigate('/giris');
        return;
      }
      
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists() || (userDoc.data().role !== 'supplier' && userDoc.data().role !== 'admin')) {
        navigate('/');
        return;
      }
      
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  const tenders = [
    { id: 'TND-882', title: 'Havalimanı Terminal Projesi', location: 'İstanbul, TR', material: 'Hazır Beton (C40/50)', quantity: '12.000 m³', deadline: '2 gün kaldı', budget: '14.5M TRY', urgent: true },
    { id: 'TND-901', title: 'Toplu Konut Etap 2', location: 'Ankara, TR', material: 'İnşaat Demiri (Q12-Q24)', quantity: '850 Ton', deadline: '5 gün kaldı', budget: '22.1M TRY', urgent: false },
    { id: 'TND-915', title: 'Sanayi Deposu İnşaatı', location: 'İzmir, TR', material: 'Sandviç Panel (50mm)', quantity: '4.200 m²', deadline: '1 hafta kaldı', budget: '3.8M TRY', urgent: false },
    { id: 'TND-924', title: 'Köprü Kavşak Düzenleme', location: 'Bursa, TR', material: 'Bitümlü Sıcak Karışım', quantity: '2.500 Ton', deadline: '12 saat kaldı', budget: '5.2M TRY', urgent: true },
  ];

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1200px] mx-auto min-h-screen">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <div className="section-label mb-2">Tedarikçi Portalı</div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-title mb-0"
          >
            Fırsatları <em className="italic text-gold not-italic">Yakalayın</em>
          </motion.h1>
          <p className="text-text-dim mt-4 font-light max-w-xl">
            Yetkinliklerinize uygun en yeni ihaleleri ve doğrudan satın alma taleplerini buradan takip edebilirsiniz.
          </p>
        </div>

        <div className="flex gap-4">
          <button className="bg-bg-secondary border border-gold/20 p-4 rounded-lg flex items-center gap-3 group hover:border-gold/50 transition-all">
            <Bell className="text-gold group-hover:scale-110 transition-transform" />
            <div className="text-left">
              <div className="text-[10px] text-text-faint uppercase tracking-widest">Bildirimler</div>
              <div className="text-sm font-medium">3 Yeni Talep</div>
            </div>
          </button>
        </div>
      </header>

      {/* Supplier Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
        <OverviewCard icon={<Target className="text-gold" />} label="Performans" value="98.4" sub="Puan" />
        <OverviewCard icon={<TrendingUp className="text-gold" />} label="Teklif Oranı" value="%64" sub="Başarı" />
        <OverviewCard icon={<FileCheck className="text-gold" />} label="Sözleşmeler" value="24" sub="Aktif" />
        <OverviewCard icon={<Building2 className="text-gold" />} label="Şirket Profili" value="Eksiksiz" sub="%100 Onaylı" />
      </div>

      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-serif text-2xl">Gelen İhaleler / Talepler</h2>
        <div className="text-[11px] text-text-faint uppercase tracking-widest flex items-center gap-2">
          Sıralama: <span className="text-gold">En Yeni</span>
        </div>
      </div>

      {/* Tenders List */}
      <div className="space-y-6">
        {tenders.map((tender, i) => (
          <motion.div 
            key={tender.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-bg-secondary border border-gold/10 p-8 rounded-sm hover:border-gold/30 transition-all group relative overflow-hidden"
          >
            {tender.urgent && (
              <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50" />
            )}
            
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-mono text-gold px-2 py-0.5 rounded border border-gold/20 bg-gold/5">{tender.id}</span>
                  <span className="text-[11px] text-text-faint flex items-center gap-1">
                    <MapPin size={12} /> {tender.location}
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-text-primary mb-2 group-hover:text-gold transition-colors">{tender.title}</h3>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <DetailItem label="Malzeme" value={tender.material} />
                  <DetailItem label="Miktar" value={tender.quantity} />
                  <DetailItem label="Tahmini Bütçe" value={tender.budget} />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 lg:border-l lg:border-gold/10 lg:pl-8">
                <div className="text-center sm:text-right">
                  <div className="text-[10px] text-text-faint uppercase mb-1 flex items-center justify-center sm:justify-end gap-1">
                    <Clock size={10} /> Son Başvuru
                  </div>
                  <div className={`text-sm font-medium ${tender.urgent ? 'text-red-400' : 'text-text-primary'}`}>
                    {tender.deadline}
                  </div>
                </div>
                
                <button 
                  className="btn-primary flex items-center gap-2 px-8 py-4 w-full sm:w-auto text-center justify-center"
                  id={`bid-btn-${tender.id}`}
                >
                  <DollarSign size={16} />
                  Fiyat Ver
                </button>
              </div>
            </div>
            
            <button className="absolute top-4 right-4 text-text-faint opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={20} />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <button className="btn-ghost">Daha Fazla İhale Yükle</button>
      </div>
    </div>
  );
}

function OverviewCard({ icon, label, value, sub }: { icon: ReactNode, label: string, value: string, sub: string }) {
  return (
    <div className="bg-bg-secondary border border-gold/10 p-6 rounded-lg text-center hover:bg-gold/5 transition-colors">
      <div className="flex justify-center mb-4">{icon}</div>
      <div className="text-[10px] text-text-faint uppercase tracking-widest mb-1">{label}</div>
      <div className="flex items-baseline justify-center gap-1">
        <span className="text-2xl font-serif text-text-primary">{value}</span>
        <span className="text-[10px] text-gold/60 uppercase">{sub}</span>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-sm">
      <span className="text-text-faint mr-2">{label}:</span>
      <span className="text-text-primary font-medium">{value}</span>
    </div>
  );
}
