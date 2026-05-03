import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  TrendingUp,
  Package,
  CheckCircle2,
  DollarSign,
  ChevronRight,
  Filter,
  RefreshCw,
  Shield,
} from 'lucide-react';
import { ReactNode, useState, useEffect, useCallback } from 'react';
import {
  collection,
  getDocs,
  orderBy,
  query,
  limit,
  getCountFromServer,
  where,
  Timestamp,
} from 'firebase/firestore';
import { db, updateRFQStatus, RFQStatus, UserData, RFQData } from '../services/firebaseService';

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = 'overview' | 'users' | 'rfqs' | 'settings';
type RoleFilter = 'all' | 'buyer' | 'supplier' | 'admin';

interface UserRow extends UserData {
  id: string;
}

interface RFQRow extends RFQData {
  id: string;
  bidCount?: number;
  buyerEmail?: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: Timestamp | undefined): string {
  if (!ts) return '—';
  return ts.toDate().toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

function formatCurrency(n: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(n);
}

// ─── Sub-Components ───────────────────────────────────────────────────────────

function SidebarLink({
  icon,
  label,
  active = false,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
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

function StatCard({
  icon,
  label,
  value,
  sub,
  loading,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  sub?: string;
  loading?: boolean;
}) {
  return (
    <div className="bg-bg-secondary border border-gold/10 p-6 rounded-lg relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 blur-2xl group-hover:bg-gold/10 transition-all rounded-full -mr-12 -mt-12" />
      <div className="flex items-start justify-between mb-4">
        <div className="text-[11px] uppercase tracking-[0.2em] text-text-dim font-light">{label}</div>
        <div className="text-gold/30 group-hover:text-gold/60 transition-colors">{icon}</div>
      </div>
      {loading ? (
        <div className="h-8 w-24 bg-white/5 rounded animate-pulse" />
      ) : (
        <div className="text-3xl font-serif text-text-primary">{value}</div>
      )}
      {sub && <div className="text-[11px] text-gold/50 mt-1">{sub}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    'Teklif Toplanıyor': 'border-gold/30 text-gold bg-gold/5',
    'Değerlendirmede': 'border-blue-500/30 text-blue-400 bg-blue-500/5',
    'Tamamlandı': 'border-green-500/30 text-green-400 bg-green-500/5',
    'İptal Edildi': 'border-red-500/30 text-red-400 bg-red-500/5',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider border ${
        map[status] || 'border-white/10 text-text-dim'
      }`}
    >
      {status}
    </span>
  );
}

function RoleBadge({ role }: { role: string }) {
  const map: Record<string, string> = {
    admin: 'border-gold/30 text-gold bg-gold/5',
    buyer: 'border-blue-500/30 text-blue-400 bg-blue-500/5',
    supplier: 'border-green-500/30 text-green-400 bg-green-500/5',
  };
  const labels: Record<string, string> = {
    admin: 'Admin',
    buyer: 'Alıcı',
    supplier: 'Tedarikçi',
  };
  return (
    <span
      className={`px-2 py-0.5 rounded-[4px] text-[10px] font-bold uppercase tracking-wider border ${
        map[role] || 'border-white/10 text-text-dim'
      }`}
    >
      {labels[role] || role}
    </span>
  );
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function OverviewTab() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeRFQs: 0,
    completedThisMonth: 0,
    gmv: 0,
  });
  const [recentRFQs, setRecentRFQs] = useState<RFQRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // Counts
      const [userSnap, activeSnap, completedSnap] = await Promise.all([
        getCountFromServer(collection(db, 'users')),
        getCountFromServer(query(collection(db, 'rfqs'), where('status', '==', 'Teklif Toplanıyor'))),
        getCountFromServer(
          query(
            collection(db, 'rfqs'),
            where('status', '==', 'Tamamlandı'),
            where(
              'updatedAt',
              '>=',
              Timestamp.fromDate(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
            )
          )
        ),
      ]);

      // Recent RFQs
      const rfqQ = query(collection(db, 'rfqs'), orderBy('createdAt', 'desc'), limit(5));
      const rfqSnap = await getDocs(rfqQ);
      const rfqs: RFQRow[] = rfqSnap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as RFQData),
      }));

      // Fetch buyer emails
      const buyerIds = [...new Set(rfqs.map((r) => r.buyerId).filter(Boolean))] as string[];
      const buyerMap: Record<string, string> = {};
      await Promise.all(
        buyerIds.map(async (uid) => {
          try {
            const snap = await getDocs(query(collection(db, 'users'), where('__name__', '==', uid)));
            if (!snap.empty) buyerMap[uid] = snap.docs[0].data().email ?? uid;
          } catch {}
        })
      );

      setStats({
        totalUsers: userSnap.data().count,
        activeRFQs: activeSnap.data().count,
        completedThisMonth: completedSnap.data().count,
        gmv: 0, // GMV hesabı bid fiyatlarından gelir; burada placeholder
      });
      setRecentRFQs(rfqs.map((r) => ({ ...r, buyerEmail: r.buyerId ? buyerMap[r.buyerId] : '—' })));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard icon={<Users size={18} />} label="Toplam Kullanıcı" value={stats.totalUsers.toString()} loading={loading} />
        <StatCard icon={<TrendingUp size={18} />} label="Aktif RFQ" value={stats.activeRFQs.toString()} loading={loading} />
        <StatCard icon={<CheckCircle2 size={18} />} label="Bu Ay Tamamlanan" value={stats.completedThisMonth.toString()} loading={loading} sub="İşlem" />
        <StatCard icon={<DollarSign size={18} />} label="Platform GMV" value={formatCurrency(stats.gmv)} loading={loading} sub="Kümülatif" />
      </div>

      {/* Recent RFQs */}
      <div className="bg-bg-secondary border border-gold/10 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-gold/5 flex items-center justify-between">
          <h2 className="font-serif text-lg">Son RFQ'lar</h2>
          <button onClick={load} className="text-text-faint hover:text-gold transition-colors p-1">
            <RefreshCw size={14} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="bg-white/2">
                {['Tarih', 'Alıcı', 'Malzeme', 'Durum'].map((h) => (
                  <th key={h} className="p-4 font-semibold text-gold/70 border-b border-gold/10 text-[11px] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 4 }).map((_, j) => (
                        <td key={j} className="p-4"><div className="h-3 bg-white/5 rounded animate-pulse w-24" /></td>
                      ))}
                    </tr>
                  ))
                : recentRFQs.map((r) => (
                    <tr key={r.id} className="hover:bg-white/2 transition-colors">
                      <td className="p-4 text-text-dim text-[12px]">{formatDate(r.createdAt)}</td>
                      <td className="p-4 text-text-dim text-[12px] font-mono">{r.buyerEmail || '—'}</td>
                      <td className="p-4 font-medium text-text-primary">{r.material}</td>
                      <td className="p-4"><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
              {!loading && recentRFQs.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-text-faint text-[13px]">Henüz RFQ kaydı yok.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Users Tab ────────────────────────────────────────────────────────────────

function UsersTab() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [filter, setFilter] = useState<RoleFilter>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')));
        setUsers(snap.docs.map((d) => ({ id: d.id, ...(d.data() as UserData) })));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = filter === 'all' ? users : users.filter((u) => u.role === filter);

  const roleLabels: { value: RoleFilter; label: string }[] = [
    { value: 'all', label: 'Hepsi' },
    { value: 'buyer', label: 'Alıcı' },
    { value: 'supplier', label: 'Tedarikçi' },
    { value: 'admin', label: 'Admin' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-bg-secondary border border-gold/10 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-gold/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="font-serif text-lg">Kullanıcılar <span className="text-text-faint text-sm font-sans">({filtered.length})</span></h2>
          <div className="flex items-center gap-2">
            <Filter size={13} className="text-gold/40" />
            {roleLabels.map((rl) => (
              <button
                key={rl.value}
                onClick={() => setFilter(rl.value)}
                className={`px-3 py-1 text-[11px] uppercase tracking-wider rounded-[4px] border transition-all ${
                  filter === rl.value
                    ? 'bg-gold/10 border-gold/30 text-gold'
                    : 'border-white/10 text-text-dim hover:border-gold/20 hover:text-text-primary'
                }`}
              >
                {rl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="bg-white/2">
                {['Ad Soyad', 'E-posta', 'Şirket', 'Rol', 'Kayıt Tarihi'].map((h) => (
                  <th key={h} className="p-4 font-semibold text-gold/70 border-b border-gold/10 text-[11px] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 5 }).map((_, j) => (
                        <td key={j} className="p-4"><div className="h-3 bg-white/5 rounded animate-pulse w-28" /></td>
                      ))}
                    </tr>
                  ))
                : filtered.map((u) => (
                    <tr key={u.id} className="hover:bg-white/2 transition-colors">
                      <td className="p-4 font-medium text-text-primary">{u.fullName || '—'}</td>
                      <td className="p-4 text-text-dim font-mono text-[12px]">{u.email}</td>
                      <td className="p-4 text-text-dim">{u.companyName || '—'}</td>
                      <td className="p-4"><RoleBadge role={u.role} /></td>
                      <td className="p-4 text-text-faint text-[12px]">{formatDate(u.createdAt)}</td>
                    </tr>
                  ))}
              {!loading && filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-text-faint text-[13px]">Bu kriterde kullanıcı bulunamadı.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

// ─── RFQs Tab ─────────────────────────────────────────────────────────────────

const ALL_STATUSES: RFQStatus[] = [
  'Teklif Toplanıyor',
  'Değerlendirmede',
  'Tamamlandı',
  'İptal Edildi',
];

function RFQsTab() {
  const [rfqs, setRfqs] = useState<RFQRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, 'rfqs'), orderBy('createdAt', 'desc')));
      const rows: RFQRow[] = await Promise.all(
        snap.docs.map(async (d) => {
          const data = d.data() as RFQData;
          // count bids subcollection
          let bidCount = 0;
          try {
            const bidsSnap = await getCountFromServer(collection(db, 'rfqs', d.id, 'bids'));
            bidCount = bidsSnap.data().count;
          } catch {}
          // buyer email
          let buyerEmail = data.buyerId || '—';
          if (data.buyerId) {
            try {
              const uSnap = await getDocs(query(collection(db, 'users'), where('__name__', '==', data.buyerId)));
              if (!uSnap.empty) buyerEmail = uSnap.docs[0].data().email ?? data.buyerId;
            } catch {}
          }
          return { id: d.id, ...data, bidCount, buyerEmail };
        })
      );
      setRfqs(rows);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleStatusChange = async (rfqId: string, newStatus: RFQStatus) => {
    setUpdating(rfqId);
    try {
      await updateRFQStatus(rfqId, newStatus);
      setRfqs((prev) => prev.map((r) => (r.id === rfqId ? { ...r, status: newStatus } : r)));
    } catch (e) {
      console.error(e);
    } finally {
      setUpdating(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-bg-secondary border border-gold/10 rounded-lg overflow-hidden">
        <div className="p-5 border-b border-gold/5 flex items-center justify-between">
          <h2 className="font-serif text-lg">Tüm RFQ'lar <span className="text-text-faint text-sm font-sans">({rfqs.length})</span></h2>
          <button onClick={load} className="text-text-faint hover:text-gold transition-colors p-1">
            <RefreshCw size={14} />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="bg-white/2">
                {['Tarih', 'Alıcı', 'Malzeme', 'Miktar', 'Teklif', 'Durum', 'Güncelle'].map((h) => (
                  <th key={h} className="p-4 font-semibold text-gold/70 border-b border-gold/10 text-[11px] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i}>
                      {Array.from({ length: 7 }).map((_, j) => (
                        <td key={j} className="p-4"><div className="h-3 bg-white/5 rounded animate-pulse w-20" /></td>
                      ))}
                    </tr>
                  ))
                : rfqs.map((r) => (
                    <tr key={r.id} className="hover:bg-white/2 transition-colors">
                      <td className="p-4 text-text-faint text-[12px]">{formatDate(r.createdAt)}</td>
                      <td className="p-4 text-text-dim font-mono text-[12px] max-w-[160px] truncate">{r.buyerEmail || '—'}</td>
                      <td className="p-4 font-medium text-text-primary">{r.material}</td>
                      <td className="p-4 text-text-dim">{r.quantity}</td>
                      <td className="p-4">
                        <span className="bg-gold/10 text-gold px-2 py-0.5 rounded-full text-[11px] font-medium border border-gold/20">
                          {r.bidCount ?? 0}
                        </span>
                      </td>
                      <td className="p-4"><StatusBadge status={r.status} /></td>
                      <td className="p-4">
                        <div className="relative">
                          <select
                            value={r.status}
                            disabled={updating === r.id}
                            onChange={(e) => handleStatusChange(r.id, e.target.value as RFQStatus)}
                            className="appearance-none bg-bg border border-white/10 rounded-[4px] text-[11px] text-text-dim px-2 py-1 pr-6 hover:border-gold/30 focus:border-gold/40 outline-none transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {ALL_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                          <ChevronRight size={10} className="absolute right-1.5 top-1/2 -translate-y-1/2 text-gold/40 rotate-90 pointer-events-none" />
                        </div>
                      </td>
                    </tr>
                  ))}
              {!loading && rfqs.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-text-faint text-[13px]">Henüz RFQ kaydı yok.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────

function SettingsTab() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="bg-bg-secondary border border-gold/10 rounded-lg p-8 text-center">
        <Settings size={32} className="mx-auto text-gold/20 mb-4" />
        <p className="text-text-faint text-[13px]">Platform ayarları yakında eklenecek.</p>
      </div>
    </motion.div>
  );
}

// ─── Admin Page ───────────────────────────────────────────────────────────────

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
    { id: 'overview', label: 'Genel Bakış', icon: <LayoutDashboard size={17} /> },
    { id: 'users', label: 'Kullanıcılar', icon: <Users size={17} /> },
    { id: 'rfqs', label: "RFQ'lar", icon: <FileText size={17} /> },
    { id: 'settings', label: 'Ayarlar', icon: <Settings size={17} /> },
  ];

  return (
    <div className="flex min-h-screen bg-bg pt-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gold/10 hidden md:flex flex-col p-6 gap-8 bg-bg-secondary/50 shrink-0">
        {/* Badge */}
        <div className="flex items-center gap-2 px-3 py-2 bg-gold/5 border border-gold/15 rounded-md">
          <Shield size={14} className="text-gold" />
          <span className="text-[11px] font-medium text-gold uppercase tracking-[0.15em]">Admin Paneli</span>
        </div>

        <nav className="space-y-1">
          <div className="text-[10px] font-bold text-gold/40 uppercase tracking-[0.2em] mb-3 px-3">Navigasyon</div>
          {tabs.map((t) => (
            <SidebarLink
              key={t.id}
              icon={t.icon}
              label={t.label}
              active={activeTab === t.id}
              onClick={() => setActiveTab(t.id)}
            />
          ))}
        </nav>

        <div className="mt-auto">
          <div className="px-3 py-2 border border-white/5 rounded-md">
            <div className="text-[10px] text-text-faint uppercase tracking-wider">Platform</div>
            <div className="text-[11px] text-text-dim mt-0.5">Consvectum v2.0</div>
          </div>
        </div>
      </aside>

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary border-t border-gold/10 flex">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] uppercase tracking-wider transition-colors ${
              activeTab === t.id ? 'text-gold' : 'text-text-faint'
            }`}
          >
            {t.icon}
            {t.label.split("'")[0]}
          </button>
        ))}
      </div>

      {/* Main */}
      <main className="flex-1 p-6 md:p-10 pb-24 md:pb-10 min-w-0">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.header
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-10"
          >
            <div className="section-label mb-2">Yönetim</div>
            <h1 className="font-serif text-4xl text-text-primary">
              {activeTab === 'overview' && <>Genel <em className="italic text-gold">Bakış</em></>}
              {activeTab === 'users' && <>Kullanıcı <em className="italic text-gold">Yönetimi</em></>}
              {activeTab === 'rfqs' && <><em className="italic text-gold">RFQ</em> Yönetimi</>}
              {activeTab === 'settings' && <>Platform <em className="italic text-gold">Ayarları</em></>}
            </h1>
          </motion.header>

          {/* Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && <OverviewTab key="overview" />}
            {activeTab === 'users' && <UsersTab key="users" />}
            {activeTab === 'rfqs' && <RFQsTab key="rfqs" />}
            {activeTab === 'settings' && <SettingsTab key="settings" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
