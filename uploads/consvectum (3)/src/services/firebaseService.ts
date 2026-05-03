/**
 * Consvectum Firebase Auth & Firestore Logic
 *
 * Bu dosya, Alıcı ve Tedarikçi rollerinin nasıl yönetileceğini ve
 * Firebase Authentication ile Firestore CRUD işlemlerini kapsar.
 */

import { initializeApp } from 'firebase/app';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  addDoc,
  getDocs,
  updateDoc,
  collection,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// ─── Firebase Init ────────────────────────────────────────────────────────────
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = 'buyer' | 'supplier' | 'admin';
export type RFQStatus =
  | 'Teklif Toplanıyor'
  | 'Değerlendirmede'
  | 'Tamamlandı'
  | 'İptal Edildi';

export interface UserData {
  fullName: string;
  companyName?: string;
  taxId?: string;
  email: string;
  role: UserRole;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface RFQData {
  material: string;
  quantity: string;
  date?: string;
  status: RFQStatus;
  buyerId?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface BidData {
  rfqId?: string;
  supplierId?: string;
  price: number;
  deliveryTime?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

// ─── Auth: Mevcut Fonksiyonlar ────────────────────────────────────────────────

/**
 * Yeni kullanıcı kaydı ve rol atama
 */
export const registerUser = async (
  email: string,
  password: string,
  role: UserRole,
  userData: Omit<UserData, 'email' | 'role' | 'createdAt' | 'updatedAt'>
) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, 'users', user.uid), {
      fullName: userData.fullName,
      companyName: userData.companyName ?? '',
      taxId: userData.taxId ?? '',
      email,
      role,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return { success: true, user };
  } catch (error: any) {
    console.error('Kayıt hatası:', error.message);
    throw error;
  }
};

/**
 * Kullanıcı girişi ve role göre bilgi getirme
 */
export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (userDoc.exists()) {
      return { success: true, user, role: userDoc.data().role as UserRole };
    }

    return { success: true, user };
  } catch (error: any) {
    console.error('Giriş hatası:', error.message);
    throw error;
  }
};

/**
 * Auth durumu takibi için helper
 */
export const subscribeToAuth = (callback: (user: FirebaseUser | null) => void) => {
  return onAuthStateChanged(auth, callback);
};

// ─── RFQ İşlemleri ────────────────────────────────────────────────────────────

/**
 * Yeni RFQ oluşturur.
 * rfqs koleksiyonuna yazar, otomatik Firestore ID üretir.
 * @returns Oluşturulan dokümanın ID'si
 */
export const createRFQ = async (
  rfqData: Omit<RFQData, 'buyerId' | 'createdAt' | 'updatedAt'>,
  buyerId: string
): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'rfqs'), {
      ...rfqData,
      buyerId,
      status: rfqData.status ?? 'Teklif Toplanıyor',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    console.error('RFQ oluşturma hatası:', error.message);
    throw error;
  }
};

/**
 * Belirli bir alıcının tüm RFQ'larını getirir (yeniden eskiye sıralı).
 */
export const fetchBuyerRFQs = async (
  buyerId: string
): Promise<Array<RFQData & { id: string }>> => {
  try {
    const q = query(
      collection(db, 'rfqs'),
      where('buyerId', '==', buyerId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as RFQData) }));
  } catch (error: any) {
    console.error('Alıcı RFQ listesi hatası:', error.message);
    throw error;
  }
};

/**
 * Status'u "Teklif Toplanıyor" olan tüm açık RFQ'ları getirir (tedarikçiler için).
 */
export const fetchOpenRFQs = async (): Promise<Array<RFQData & { id: string }>> => {
  try {
    const q = query(
      collection(db, 'rfqs'),
      where('status', '==', 'Teklif Toplanıyor'),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as RFQData) }));
  } catch (error: any) {
    console.error('Açık RFQ listesi hatası:', error.message);
    throw error;
  }
};

/**
 * Bir RFQ'nun durumunu günceller.
 */
export const updateRFQStatus = async (
  rfqId: string,
  newStatus: RFQStatus
): Promise<void> => {
  try {
    await updateDoc(doc(db, 'rfqs', rfqId), {
      status: newStatus,
      updatedAt: serverTimestamp(),
    });
  } catch (error: any) {
    console.error('RFQ durum güncelleme hatası:', error.message);
    throw error;
  }
};

// ─── Teklif İşlemleri ─────────────────────────────────────────────────────────

/**
 * Bir RFQ için yeni teklif oluşturur.
 * rfqs/{rfqId}/bids alt koleksiyonuna yazar.
 * @returns Oluşturulan teklif dokümanının ID'si
 */
export const createBid = async (
  rfqId: string,
  bidData: Omit<BidData, 'rfqId' | 'supplierId' | 'createdAt' | 'updatedAt'>,
  supplierId: string
): Promise<string> => {
  try {
    const bidsCol = collection(db, 'rfqs', rfqId, 'bids');
    const docRef = await addDoc(bidsCol, {
      ...bidData,
      rfqId,
      supplierId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    console.error('Teklif oluşturma hatası:', error.message);
    throw error;
  }
};

/**
 * Bir RFQ'ya ait tüm teklifleri getirir.
 */
export const fetchBidsForRFQ = async (
  rfqId: string
): Promise<Array<BidData & { id: string }>> => {
  try {
    const bidsCol = collection(db, 'rfqs', rfqId, 'bids');
    const snapshot = await getDocs(bidsCol);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as BidData) }));
  } catch (error: any) {
    console.error('RFQ teklif listesi hatası:', error.message);
    throw error;
  }
};

/**
 * Bir tedarikçinin verdiği tüm teklifleri getirir.
 * NOT: Bu sorgu collectionGroup gerektirir; Firestore kurallarında
 * collectionGroup("bids") için okuma izni tanımlandığından emin olun.
 */
export const fetchSupplierBids = async (
  supplierId: string
): Promise<Array<BidData & { id: string }>> => {
  try {
    const { collectionGroup } = await import('firebase/firestore');
    const q = query(
      collectionGroup(db, 'bids'),
      where('supplierId', '==', supplierId),
      orderBy('createdAt', 'desc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as BidData) }));
  } catch (error: any) {
    console.error('Tedarikçi teklif listesi hatası:', error.message);
    throw error;
  }
};
