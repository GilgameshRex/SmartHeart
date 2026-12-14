import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';

export interface MemberProfile {
  uid: string;
  displayName: string;
  email: string;
  phone?: string;
  preferredStore?: string;
  lifestyleCode?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface MemberBooking {
  id: string;
  uid: string;
  bookingCode: string;
  advisor: string;
  store: string;
  slot: string;
  lifestyleCode: string;
  createdAt?: Timestamp;
}

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  memberProfile: MemberProfile | null;
  bookings: MemberBooking[];
  loadingMemberData: boolean;
  refreshMemberData: () => Promise<void>;
  updateMemberProfile: (fields: {
    displayName: string;
    phone?: string;
    preferredStore?: string;
  }) => Promise<void>;
  saveLifestyleCode: (code: string) => Promise<void>;
  saveBooking: (booking: {
    bookingCode: string;
    advisor: string;
    store: string;
    slot: string;
    lifestyleCode: string;
  }) => Promise<void>;
  deleteBooking: (bookingId: string) => Promise<void>;
  signOutMember: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [memberProfile, setMemberProfile] = useState<MemberProfile | null>(null);
  const [bookings, setBookings] = useState<MemberBooking[]>([]);
  const [loadingMemberData, setLoadingMemberData] = useState(false);

  const loadMemberData = useCallback(async (currentUser: User) => {
    if (!currentUser.emailVerified) {
      setMemberProfile(null);
      setBookings([]);
      return;
    }

    setLoadingMemberData(true);
    const uid = currentUser.uid;
    const memberPath = `members/${uid}`;

    try {
      const memberRef = doc(db, 'members', uid);
      const snap = await getDoc(memberRef);

      if (snap.exists()) {
        setMemberProfile(snap.data() as MemberProfile);
      } else {
        const displayName = (currentUser.displayName || currentUser.email?.split('@')[0] || 'SmartPlanner 會員').slice(0, 60);
        const email = (currentUser.email || '').slice(0, 120);
        await setDoc(memberRef, {
          uid,
          displayName,
          email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        const createdSnap = await getDoc(memberRef);
        if (createdSnap.exists()) {
          setMemberProfile(createdSnap.data() as MemberProfile);
        }
      }
    } catch (error) {
      setLoadingMemberData(false);
      handleFirestoreError(error, OperationType.WRITE, memberPath);
    }

    const bookingsPath = `members/${uid}/bookings`;
    try {
      const q = query(
        collection(db, 'members', uid, 'bookings'),
        where('uid', '==', uid),
        limit(20)
      );
      const docsSnap = await getDocs(q);
      const items: MemberBooking[] = docsSnap.docs
        .map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MemberBooking, 'id'>),
        }))
        .sort((a, b) => {
          const tA = a.createdAt?.toMillis?.() ?? 0;
          const tB = b.createdAt?.toMillis?.() ?? 0;
          return tB - tA;
        });
      setBookings(items);
    } catch (error) {
      setLoadingMemberData(false);
      handleFirestoreError(error, OperationType.LIST, bookingsPath);
    }

    setLoadingMemberData(false);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      if (nextUser) {
        void loadMemberData(nextUser).catch((err) => {
          console.error('Failed loading member data:', err);
        });
      } else {
        setMemberProfile(null);
        setBookings([]);
      }
    });
    return unsubscribe;
  }, [loadMemberData]);

  const refreshMemberData = useCallback(async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    setUser(auth.currentUser);
    await loadMemberData(auth.currentUser);
  }, [loadMemberData]);

  const updateMemberProfile = useCallback(
    async (fields: { displayName: string; phone?: string; preferredStore?: string }) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) return;
      const uid = auth.currentUser.uid;
      const path = `members/${uid}`;
      const cleanName = fields.displayName.trim().slice(0, 60);
      if (!cleanName) return;

      const payload: Record<string, unknown> = {
        displayName: cleanName,
        updatedAt: serverTimestamp(),
      };
      if (fields.phone !== undefined) {
        payload.phone = fields.phone.trim().slice(0, 30);
      }
      if (fields.preferredStore !== undefined) {
        payload.preferredStore = fields.preferredStore.trim().slice(0, 100);
      }

      try {
        await updateDoc(doc(db, 'members', uid), payload);
        await loadMemberData(auth.currentUser);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [loadMemberData]
  );

  const saveLifestyleCode = useCallback(
    async (code: string) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) return;
      const uid = auth.currentUser.uid;
      const path = `members/${uid}`;
      try {
        await updateDoc(doc(db, 'members', uid), {
          lifestyleCode: code.trim().slice(0, 40),
          updatedAt: serverTimestamp(),
        });
        await loadMemberData(auth.currentUser);
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, path);
      }
    },
    [loadMemberData]
  );

  const saveBooking = useCallback(
    async (booking: {
      bookingCode: string;
      advisor: string;
      store: string;
      slot: string;
      lifestyleCode: string;
    }) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) return;
      const uid = auth.currentUser.uid;
      const bookingId = booking.bookingCode.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
      const path = `members/${uid}/bookings/${bookingId}`;
      try {
        await setDoc(doc(db, 'members', uid, 'bookings', bookingId), {
          uid,
          bookingCode: booking.bookingCode.slice(0, 30),
          advisor: booking.advisor.slice(0, 80),
          store: booking.store.slice(0, 120),
          slot: booking.slot.slice(0, 80),
          lifestyleCode: booking.lifestyleCode.slice(0, 40),
          createdAt: serverTimestamp(),
        });
        await loadMemberData(auth.currentUser);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    },
    [loadMemberData]
  );

  const deleteBooking = useCallback(
    async (bookingId: string) => {
      if (!auth.currentUser || !auth.currentUser.emailVerified) return;
      const uid = auth.currentUser.uid;
      const path = `members/${uid}/bookings/${bookingId}`;
      try {
        await deleteDoc(doc(db, 'members', uid, 'bookings', bookingId));
        setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    []
  );

  const signOutMember = useCallback(async () => {
    await signOut(auth);
    setMemberProfile(null);
    setBookings([]);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        user,
        memberProfile,
        bookings,
        loadingMemberData,
        refreshMemberData,
        updateMemberProfile,
        saveLifestyleCode,
        saveBooking,
        deleteBooking,
        signOutMember,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
