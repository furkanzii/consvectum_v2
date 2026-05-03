import { motion } from 'motion/react';
import { 
  PlusCircle, 
  History, 
  LayoutDashboard, 
  Package, 
  Settings, 
  Search, 
  ChevronRight, 
  Filter
} from 'lucide-react';
import { ReactNode, useState, useEffect } from 'react';
import { auth, subscribeToAuth, db } from '../services/firebaseService';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';

export default function Buyer() {
  const [activeTab, setActiveTab] = useState('requests');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = subscribeToAuth(async (user) => {
      if (!user) {
        navigate('/giris');
        return;
      }
      
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists() || (userDoc.data().role !== 'buyer' && userDoc.data().role !== 'admin')) {
        navigate('/');
        return;
      }
      
      setLoading(false);
    });
    return () => unsubscribe();
  }, [navigate]);

  const mockRequests = [
    { id: 'RFQ-2024-001', material: 'S420 Beton Çeliği', quantity: '150 Ton', date: '20.03.2024', status: 'Teklif Toplanıyor', bids: 12 },
    { id: 'RFQ-2024-002', material: 'C35 Hazır Beton', quantity: '2000 m³', date: '18.03.2024', status: 'Değerlendirmede', bids: 4 },
    { id: 'RFQ-2024-003', material: 'Ytong Duvar Bloğu', quantity: '500 Palet', date: '15.03.2024', status: 'Tamamlandı', bids: 8 },
    { id: 'RFQ-2024-004', material: 'Plywood Kalıp', quantity: '1200 Adet', date: '12.03.2024', status: 'İptal Edildi', bids: 0 },
    { id: 'RFQ-2024-005', material: 'PVC Temel Membranı', quantity: '4500 m²', date: '10.03.2024', status: 'Tamamlandı', bids: 15 },
  ];

  return (
    <div className="flex min-h-screen bg-bg pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gold/10 hidden md:flex flex-col p-6 gap-8 bg-bg-secondary/50">
        <div className="space-y-1">
          <div className="text-[10px] font-bold text-gold/60 uppercase tracking-[0.2em] mb-4 px-3">Menü</div>
          <SidebarLink icon={<LayoutDashboard size={18} />} label="Panel" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <SidebarLink icon={<PlusCircle size={18} />} label="Yeni RFQ Oluştur" active={activeTab === 'new'} onClick={() => setActiveTab('new')} />
          <SidebarLink icon={<History size={18} />} label="Geçmiş Talepler" active={activeTab === 'requests'} onClick={() => setActiveTab('requests')} />
          <SidebarLink icon={<Package size={18} />} label="Siparişlerim" active={activeTab === 'orders'} onClick={() => setActiveTab('orders')} />
        </div>

        <div className="mt-auto space-y-1">
          <SidebarLink icon={<Settings size={18} />} label="Ayarlar" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12">
        <div className="max-w-6xl mx-auto">
          <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="section-label mb-2">Yönetim Paneli</div>
              <h1 className="font-serif text-4xl text-text-primary">Hoş Geldiniz, <span className="text-gold italic">Alıcı Portalı</span></h1>
            </motion.div>
            
            <motion.button 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              id="create-rfq-btn"
              className="btn-primary flex items-center gap-2 group whitespace-nowrap"
            >
              <PlusCircle size={18} />
              Yeni Teklif Talebi (RFQ) Oluştur
            </motion.button>
          </header>

          {/* Stats quick view */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            <StatCard label="Aktif Talepler" value="12" subValue="+2 Bu hafta" />
            <StatCard label="Gelen Teklifler" value="48" subValue="Ort. 4 teklif/talep" />
            <StatCard label="Tamamlanan Alımlar" value="156" subValue="8.4M TRY Hacim" />
          </div>

          {/* Table Section */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-bg-secondary border border-gold/10 rounded-lg overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-gold/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="font-serif text-xl">Geçmiş Taleplerim</h2>
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-faint" />
                  <input 
                    type="text" 
                    placeholder="Taleplerde ara..." 
                    className="bg-bg border border-white/10 rounded-md py-1.5 pl-9 pr-4 text-xs w-48 focus:border-gold/30 outline-none transition-colors"
                  />
                </div>
                <button className="p-2 border border-white/10 rounded-md hover:border-gold/30 text-text-dim transition-colors">
                  <Filter size={14} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px] border-collapse" id="rfq-history-table">
                <thead>
                  <tr className="bg-white/2">
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">RFQ Kodu</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">Malzeme Adı</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">Miktar</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">Tarih</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">Teklifler</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10">Durum</th>
                    <th className="p-4 font-semibold text-gold/80 border-b border-gold/10 text-center">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {mockRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-white/2 transition-colors group">
                      <td className="p-4 font-mono text-[11px] text-text-dim">{req.id}</td>
                      <td className="p-4 font-medium text-text-primary">{req.material}</td>
                      <td className="p-4 text-text-dim">{req.quantity}</td>
                      <td className="p-4 text-text-dim">{req.date}</td>
                      <td className="p-4">
                        <span className="bg-gold/10 text-gold px-2 py-0.5 rounded-full text-[11px] font-medium border border-gold/20">
                          {req.bids} Teklif
                        </span>
                      </td>
                      <td className="p-4">
                        <StatusBadge status={req.status} />
                      </td>
                      <td className="p-4 text-center">
                        <button className="text-text-faint hover:text-gold transition-colors p-1">
                          <ChevronRight size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 border-t border-gold/5 flex justify-between items-center text-[11px] text-text-faint uppercase font-medium tracking-wider">
              <span>Toplam 42 kayıt gösteriliyor</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 border border-white/10 rounded disabled:opacity-30">Önceki</button>
                <button className="px-3 py-1 border border-white/10 rounded hover:border-gold/30">Sonraki</button>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] transition-all ${
        active 
          ? 'bg-gold/10 text-gold border-r-2 border-gold font-medium' 
          : 'text-text-dim hover:text-gold hover:bg-white/5'
      }`}
    >
      <span className={active ? 'text-gold' : 'text-gold/40'}>{icon}</span>
      {label}
    </button>
  );
}

function StatCard({ label, value, subValue }: { label: string, value: string, subValue: ReactNode }) {
  return (
    <div className="bg-bg-secondary border border-gold/10 p-6 rounded-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-2xl group-hover:bg-gold/10 transition-all rounded-full -mr-12 -mt-12" />
      <div className="text-sm text-text-dim mb-2 font-light uppercase tracking-wider">{label}</div>
      <div className="text-3xl font-serif text-text-primary mb-1">{value}</div>
      <div className="text-[11px] text-gold/60">{subValue}</div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    'Teklif Toplanıyor': 'border-gold/30 text-gold bg-gold/5',
    'Değerlendirmede': 'border-blue-500/30 text-blue-400 bg-blue-500/5',
    'Tamamlandı': 'border-green-500/30 text-green-400 bg-green-500/5',
    'İptal Edildi': 'border-red-500/30 text-red-400 bg-red-500/5',
  };

  return (
    <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider border ${styles[status] || 'border-white/10 text-text-dim'}`}>
      {status}
    </span>
  );
}
