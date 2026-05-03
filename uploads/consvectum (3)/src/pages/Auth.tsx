import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, Building2, ArrowRight, ChevronRight, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser, loginUser } from '../services/firebaseService';

type AuthMode = 'login' | 'register';
type UserRole = 'buyer' | 'supplier';

export default function Auth() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [role, setRole] = useState<UserRole>('buyer');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [taxId, setTaxId] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (mode === 'register') {
        const result = await registerUser(email, password, role, {
          fullName,
          companyName,
          taxId
        });
        if (result.success) {
          navigate(role === 'buyer' ? '/alici' : '/tedarikci');
        }
      } else {
        const result = await loginUser(email, password);
        if (result.success) {
          if (result.role) {
            if (result.role === 'admin') navigate('/');
            else navigate(result.role === 'buyer' ? '/alici' : '/tedarikci');
          } else {
            navigate('/');
          }
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-bg relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[480px] bg-bg-secondary border border-gold/10 p-8 md:p-10 rounded-lg relative z-10 shadow-2xl"
      >
        {/* Role Selector — sadece Alıcı ve Tedarikçi */}
        <div className="flex bg-bg p-1 rounded-md mb-8 border border-white/5">
          <button
            id="role-select-buyer"
            type="button"
            onClick={() => setRole('buyer')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-[11px] font-semibold uppercase tracking-wider transition-all rounded ${role === 'buyer' ? 'bg-gold text-bg' : 'text-text-dim hover:text-text-primary'}`}
          >
            <User className="w-4 h-4" />
            Alıcı (Buyer)
          </button>
          <button
            id="role-select-supplier"
            type="button"
            onClick={() => setRole('supplier')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-[11px] font-semibold uppercase tracking-wider transition-all rounded ${role === 'supplier' ? 'bg-gold text-bg' : 'text-text-dim hover:text-text-primary'}`}
          >
            <Building2 className="w-4 h-4" />
            Tedarikçi (Supplier)
          </button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-serif mb-2">
            {mode === 'login' ? 'Tekrar Hoş Geldiniz' : 'Platforma Katılın'}
          </h1>
          <p className="text-text-dim text-sm font-light">
            {role === 'buyer'
              ? 'Küresel tedarik zincirine erişin ve taleplerinizi yönetin.'
              : 'Ürünlerinizi sergileyin ve yeni iş fırsatları yakalayın.'}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded">
            {error}
          </div>
        )}

        <form className="space-y-5" id="auth-form" onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {mode === 'register' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-5 overflow-hidden"
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                  <input
                    type="text"
                    id="auth-full-name"
                    required
                    placeholder="Ad Soyad"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-bg border border-white/10 rounded-[4px] py-3.5 pl-12 pr-4 text-sm focus:border-gold/50 outline-none transition-colors"
                  />
                </div>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                  <input
                    type="text"
                    id="auth-company-name"
                    placeholder="Şirket Adı"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-bg border border-white/10 rounded-[4px] py-3.5 pl-12 pr-4 text-sm focus:border-gold/50 outline-none transition-colors"
                  />
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gold/60">VN</div>
                  <input
                    type="text"
                    id="auth-tax-id"
                    placeholder="Vergi Numarası / VAT ID"
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                    className="w-full bg-bg border border-white/10 rounded-[4px] py-3.5 pl-12 pr-4 text-sm focus:border-gold/50 outline-none transition-colors"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
            <input
              type="email"
              id="auth-email"
              required
              placeholder="E-posta Adresi"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg border border-white/10 rounded-[4px] py-3.5 pl-12 pr-4 text-sm focus:border-gold/50 outline-none transition-colors"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
            <input
              type="password"
              id="auth-password"
              required
              placeholder="Şifre"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-bg border border-white/10 rounded-[4px] py-3.5 pl-12 pr-4 text-sm focus:border-gold/50 outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            id="auth-submit-btn"
            disabled={loading}
            className="w-full bg-gold text-bg py-4 rounded-[4px] text-[13px] font-bold uppercase tracking-[0.1em] mt-2 flex items-center justify-center gap-2 transition-all hover:opacity-90 group disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {mode === 'login' ? 'Giriş Yap' : 'Hesap Oluştur'}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-text-dim text-[13px]">
            {mode === 'login' ? 'Henüz hesabınız yok mu?' : 'Zaten hesabınız var mı?'}
            <button
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="text-gold ml-2 font-medium hover:underline"
              id="toggle-auth-mode"
              type="button"
            >
              {mode === 'login' ? 'Üye Olun' : 'Giriş Yapın'}
            </button>
          </p>
        </div>
      </motion.div>

      {/* Back to Home link */}
      <Link
        to="/"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[11px] flex items-center gap-2 text-text-faint hover:text-gold transition-colors uppercase tracking-widest"
      >
        Anasayfaya Dön
        <ChevronRight className="w-3 h-3" />
      </Link>
    </div>
  );
}
