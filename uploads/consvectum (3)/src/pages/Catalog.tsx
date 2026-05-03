import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Tag } from 'lucide-react';

const PRODUCTS = [
  { id: 1, name: "Çelik Sac DKP 2mm", spec: "1000×2000mm, soğuk haddelenmiş, yüzey işlemli", category: "celik-sac", catLabel: "Çelik Sac", priceMin: 8500, priceMax: 12000, unit: "ton", supplier: "Erdemir Çelik A.Ş.", location: "istanbul", rating: 4.8, deliveryDays: 2, deliveryLabel: "1-3 gün", isNew: false },
  { id: 2, name: "HEA Profil 100", spec: "S235, 6m boy, sıcak haddelenmiş", category: "metal-profil", catLabel: "Metal Profil", priceMin: 14200, priceMax: 18500, unit: "ton", supplier: "Kardemir Profil", location: "kocaeli", rating: 4.5, deliveryDays: 4, deliveryLabel: "3-7 gün", isNew: false },
  { id: 3, name: "Nervürlü İnşaat Demiri Ø12", spec: "B420C, 12m, yüksek mukavemetli", category: "insaat", catLabel: "İnşaat Malz.", priceMin: 19800, priceMax: 24000, unit: "ton", supplier: "İçdaş Çelik", location: "kocaeli", rating: 4.9, deliveryDays: 1, deliveryLabel: "1-3 gün", isNew: true },
  { id: 4, name: "HEB Profil 160", spec: "S355, 6m-12m, yapısal çelik", category: "metal-profil", catLabel: "Metal Profil", priceMin: 22000, priceMax: 28000, unit: "ton", supplier: "Baştuğ Metal", location: "istanbul", rating: 4.2, deliveryDays: 5, deliveryLabel: "3-7 gün", isNew: false },
  { id: 5, name: "Paslanmaz Sac 304 L 1.5mm", spec: "2B yüzey, 1250×2500mm, gıda sertifikalı", category: "celik-sac", catLabel: "Çelik Sac", priceMin: 58000, priceMax: 75000, unit: "ton", supplier: "Borusan Metalurji", location: "istanbul", rating: 5.0, deliveryDays: 3, deliveryLabel: "1-3 gün", isNew: true },
  { id: 6, name: "Epoksi Zemin Kaplaması", spec: "Çift bileşenli, 25kg/kova, RAL7037", category: "kimyasal", catLabel: "Kimyasal", priceMin: 850, priceMax: 1200, unit: "kova", supplier: "Polisan Kansai", location: "bursa", rating: 4.6, deliveryDays: 7, deliveryLabel: "3-7 gün", isNew: false },
  { id: 7, name: "IPE Profil 200", spec: "S275, 6m, yüksek mukavemetli yapısal", category: "metal-profil", catLabel: "Metal Profil", priceMin: 16500, priceMax: 21000, unit: "ton", supplier: "MMK Metalurji", location: "istanbul", rating: 4.3, deliveryDays: 6, deliveryLabel: "3-7 gün", isNew: false },
  { id: 8, name: "Galvanizli Sac DX51D 1mm", spec: "Z275 kaplama, 1000×2000mm, korrozyon dayanımlı", category: "celik-sac", catLabel: "Çelik Sac", priceMin: 10200, priceMax: 14500, unit: "ton", supplier: "Oyak Çelik", location: "kocaeli", rating: 4.7, deliveryDays: 2, deliveryLabel: "1-3 gün", isNew: true },
  { id: 9, name: "Çelik Boru ERW Ø60×3mm", spec: "ST37, 6m boy, kaynaklı", category: "insaat", catLabel: "İnşaat Malz.", priceMin: 7200, priceMax: 9800, unit: "ton", supplier: "Tosçelik Boru", location: "istanbul", rating: 4.4, deliveryDays: 3, deliveryLabel: "1-3 gün", isNew: false },
  { id: 10, name: "Polimer Beton Katkısı", spec: "Süper plastikleştirici, 200L varil, CE belg.", category: "kimyasal", catLabel: "Kimyasal", priceMin: 1800, priceMax: 2500, unit: "varil", supplier: "Sika Yapı Kimyasalları", location: "bursa", rating: 5.0, deliveryDays: 5, deliveryLabel: "3-7 gün", isNew: false },
  { id: 11, name: "Kare Profil 50×50×4mm", spec: "S235, 6m, soğuk çekme", category: "metal-profil", catLabel: "Metal Profil", priceMin: 11000, priceMax: 15500, unit: "ton", supplier: "Baştuğ Metal", location: "istanbul", rating: 4.1, deliveryDays: 9, deliveryLabel: "7+ gün", isNew: false },
  { id: 12, name: "Hasır Çelik Ø10/10", spec: "B500, 2×6m panel, inşaat tipi", category: "insaat", catLabel: "İnşaat Malz.", priceMin: 3200, priceMax: 4800, unit: "panel", supplier: "İçdaş Çelik", location: "kocaeli", rating: 4.7, deliveryDays: 2, deliveryLabel: "1-3 gün", isNew: true },
];

const CATEGORIES = [
  { id: 'celik-sac', label: 'Çelik Sac' },
  { id: 'metal-profil', label: 'Metal Profil' },
  { id: 'insaat', label: 'İnşaat Malz.' },
  { id: 'kimyasal', label: 'Kimyasal' },
];

export default function Catalog() {
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('price-asc');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.supplier.toLowerCase().includes(q)
      );
    }

    if (selectedCats.length > 0) {
      result = result.filter(p => selectedCats.includes(p.category));
    }

    if (sortBy === 'price-asc') result.sort((a, b) => a.priceMin - b.priceMin);
    if (sortBy === 'price-desc') result.sort((a, b) => b.priceMin - a.priceMin);
    if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [search, selectedCats, sortBy]);

  const toggleCat = (id: string) => {
    setSelectedCats(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto min-h-screen flex flex-col md:flex-row gap-12">
      {/* MOBILE FILTER TOGGLE */}
      <button 
        onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
        className="md:hidden flex items-center justify-center gap-2 bg-bg-secondary border border-white/5 py-4 rounded-sm"
      >
        <Tag className="w-4 h-4 text-gold" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-gold">Filtreleri {isMobileFilterOpen ? 'Kapat' : 'Gör'}</span>
      </button>

      {/* SIDEBAR */}
      <aside className={`${isMobileFilterOpen ? 'block' : 'hidden md:block'} w-full md:w-64 flex-shrink-0 space-y-8`}>
        <div>
          <h3 className="text-gold text-[10px] font-medium tracking-[0.2em] uppercase mb-5 flex items-center gap-3 active-nav-link">Filtrele</h3>
          <div className="space-y-4">
            <h4 className="text-[11px] font-medium text-text-dim/50 uppercase tracking-widest mb-3">Kategoriler</h4>
            {CATEGORIES.map(cat => (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedCats.includes(cat.id)}
                  onChange={() => toggleCat(cat.id)}
                />
                <div className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${selectedCats.includes(cat.id) ? 'bg-gold border-gold' : 'border-white/20 group-hover:border-gold/50'}`}>
                  {selectedCats.includes(cat.id) && <div className="w-1.5 h-1.5 bg-bg rounded-full" />}
                </div>
                <span className={`text-sm transition-colors ${selectedCats.includes(cat.id) ? 'text-text-primary' : 'text-text-dim group-hover:text-text-primary'}`}>{cat.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/5">
          <button 
            onClick={() => { setSelectedCats([]); setSearch(''); }}
            className="text-[11px] font-medium text-text-dim hover:text-gold uppercase tracking-widest"
          >
            Sıfırla
          </button>
        </div>
      </aside>

      {/* CONTENT */}
      <div className="flex-grow space-y-8">
        {/* Regular Filters & Results */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="relative flex-grow max-w-lg">
            <input 
              type="text" 
              placeholder="Manuel arama..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-secondary border border-white/10 rounded-sm px-5 py-3 text-sm text-text-primary outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-medium text-text-dim uppercase tracking-widest">Sırala:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-bg-secondary border border-white/10 rounded-sm px-4 py-2.5 text-sm text-text-primary outline-none cursor-pointer"
            >
              <option value="price-asc">En Düşük Fiyat</option>
              <option value="price-desc">En Yüksek Fiyat</option>
              <option value="rating">Puan (Yüksekten Düşüğe)</option>
            </select>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 text-left">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((p) => (
              <motion.div 
                layout
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-bg-secondary border border-white/5 rounded-sm p-6 group hover:border-gold/30 hover:bg-[#151515] transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-semibold tracking-widest uppercase px-2 py-1 bg-gold/10 text-gold rounded-[2px]">{p.catLabel}</span>
                  <div className="flex text-gold text-[10px]">
                    {'★'.repeat(Math.floor(p.rating))}
                    <span className="text-text-faint ml-2">{p.rating.toFixed(1)}</span>
                  </div>
                </div>
                <h3 className="font-serif text-xl text-text-primary mb-2 group-hover:text-gold transition-colors">{p.name}</h3>
                <p className="text-xs text-text-dim leading-relaxed mb-6 h-8 line-clamp-2">{p.spec}</p>
                <div className="mb-6">
                  <div className="text-gold text-lg font-mono tracking-tighter">₺{p.priceMin?.toLocaleString('tr-TR') ?? '0'} — ₺{p.priceMax?.toLocaleString('tr-TR') ?? '0'}</div>
                  <div className="text-[10px] text-text-faint uppercase font-mono mt-1">/ {p.unit} (KDV Hariç)</div>
                </div>
                <div className="flex items-center justify-between pt-5 border-t border-white/5">
                  <div className="text-[11px]">
                    <div className="text-text-dim font-medium">{p.supplier}</div>
                    <div className="text-text-faint uppercase tracking-tighter mt-0.5">{p.location}</div>
                  </div>
                  <Link to="/iletisim" className="text-[11px] font-bold text-gold uppercase tracking-widest hover:opacity-80">Teklif Al</Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-32 border border-dashed border-white/10 rounded-sm">
            <p className="text-text-dim text-lg">Aramanıza uygun ürün bulunamadı.</p>
            <button onClick={() => { setSelectedCats([]); setSearch(''); }} className="text-gold mt-4 hover:underline text-sm uppercase tracking-widest">Filtreleri Temizle</button>
          </div>
        )}
      </div>
    </div>
  );
}
