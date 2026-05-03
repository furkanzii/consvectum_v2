import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './services/firebaseService';
import Layout from './components/Layout';
import Home from './pages/Home';
import Supplier from './pages/Supplier';
import Buyer from './pages/Buyer';
import Catalog from './pages/Catalog';
import About from './pages/About';
import Contact from './pages/Contact';
import Investors from './pages/Investors';
import RFQ from './pages/RFQ';
import Shipment from './pages/Shipment';
import Auth from './pages/Auth';
import Admin from './pages/Admin';

// ─── Auth State ──────────────────────────────────────────────────────────────

type AuthState = {
  user: FirebaseUser | null;
  role: string | null;
  loading: boolean;
};

function useAuthState(): AuthState {
  const [state, setState] = useState<AuthState>({
    user: null,
    role: null,
    loading: true,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const role = userDoc.exists() ? userDoc.data().role : null;
          setState({ user, role, loading: false });
        } catch {
          setState({ user, role: null, loading: false });
        }
      } else {
        setState({ user: null, role: null, loading: false });
      }
    });

    return unsubscribe;
  }, []);

  return state;
}

// ─── Loading Spinner ──────────────────────────────────────────────────────────

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-8 h-8 rounded-full border-2 border-gold/20 border-t-gold animate-spin"
        />
        <span className="text-text-dim text-xs uppercase tracking-widest">Yükleniyor</span>
      </div>
    </div>
  );
}

// ─── PrivateRoute ─────────────────────────────────────────────────────────────

type PrivateRouteProps = {
  children: JSX.Element;
  allowedRoles: string[];
  authState: AuthState;
};

function PrivateRoute({ children, allowedRoles, authState }: PrivateRouteProps) {
  const { user, role, loading } = authState;

  if (loading) return <LoadingScreen />;

  if (!user) return <Navigate to="/giris" replace />;

  // admin her zaman erişebilir; aksi hâlde rol listesini kontrol et
  if (role === 'admin' || (role && allowedRoles.includes(role))) {
    return children;
  }

  // Yetkisiz — ana sayfaya yönlendir
  return <Navigate to="/" replace />;
}

// ─── AdminRoute — sadece role=admin ──────────────────────────────────────────

type AdminRouteProps = {
  children: JSX.Element;
  authState: AuthState;
};

function AdminRoute({ children, authState }: AdminRouteProps) {
  const { user, role, loading } = authState;

  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/giris" replace />;
  if (role === 'admin') return children;

  return <Navigate to="/" replace />;
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const authState = useAuthState();

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/alici"
            element={
              <PrivateRoute allowedRoles={['buyer']} authState={authState}>
                <Buyer />
              </PrivateRoute>
            }
          />
          <Route
            path="/tedarikci"
            element={
              <PrivateRoute allowedRoles={['supplier']} authState={authState}>
                <Supplier />
              </PrivateRoute>
            }
          />
          <Route path="/katalog" element={<Catalog />} />
          <Route path="/hakkimizda" element={<About />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/rfq" element={<RFQ />} />
          <Route path="/lojistik" element={<Shipment />} />
          <Route path="/giris" element={<Auth />} />
          <Route
            path="/admin"
            element={
              <AdminRoute authState={authState}>
                <Admin />
              </AdminRoute>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}
