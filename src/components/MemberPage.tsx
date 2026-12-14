import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from 'firebase/auth';
import {
  ArrowRight,
  CheckCircle2,
  LogIn,
  LogOut,
  MailCheck,
  Trash2,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { getStoreLocations, PageId } from '../data/smartHeartData';
import { auth, googleProvider } from '../firebase';

export type MemberAuthTab = 'register' | 'login';

interface MemberPageProps {
  initialTab: MemberAuthTab;
  seniorMode: boolean;
  onNavigate: (page: PageId) => void;
}

function translateAuthError(
  code: string,
  isEn: boolean
): { message: string; showProviderGuide: boolean } {
  switch (code) {
    case 'auth/operation-not-allowed':
    case 'auth/configuration-not-found':
      return {
        message: isEn
          ? 'Email/Password sign-in is not yet enabled on this Firebase project. Please sign in quickly with Google above, or enable Email/Password in Firebase Console.'
          : '此 Firebase 專案尚未開啟「電子郵件/密碼」登入方式，請先點擊上方「使用 Google 帳號快速繼續」，或前往 Firebase Console 啟用 Email/Password 登入提供者。',
        showProviderGuide: true,
      };
    case 'auth/email-already-in-use':
      return {
        message: isEn
          ? 'This email is already registered. Please switch to Sign In.'
          : '此電子郵件已註冊過會員，請切換至「會員登入」。',
        showProviderGuide: false,
      };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return {
        message: isEn
          ? 'Incorrect email or password. Please try again.'
          : '電子郵件或密碼不正確，請重新確認。',
        showProviderGuide: false,
      };
    case 'auth/weak-password':
      return {
        message: isEn ? 'Password must be at least 6 characters.' : '密碼長度需至少 6 個字元。',
        showProviderGuide: false,
      };
    case 'auth/invalid-email':
      return {
        message: isEn ? 'Please enter a valid email address.' : '請輸入正確格式的電子郵件地址。',
        showProviderGuide: false,
      };
    case 'auth/popup-closed-by-user':
      return {
        message: isEn
          ? 'Google sign-in popup was closed. Please try again.'
          : '您已關閉 Google 登入視窗，若要登入請再試一次。',
        showProviderGuide: false,
      };
    default:
      return {
        message: isEn
          ? `Authentication failed (${code || 'unknown'}). Please try again.`
          : `身分驗證失敗（${code || '未知錯誤'}），請稍後再試。`,
        showProviderGuide: false,
      };
  }
}

export default function MemberPage({ initialTab, seniorMode, onNavigate }: MemberPageProps) {
  const {
    authReady,
    user,
    memberProfile,
    bookings,
    loadingMemberData,
    refreshMemberData,
    updateMemberProfile,
    deleteBooking,
    signOutMember,
  } = useAuth();
  const { lang } = useLanguage();
  const isEn = lang === 'en';
  const storeLocations = getStoreLocations(lang);

  const [tab, setTab] = useState<MemberAuthTab>(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [showConsoleGuide, setShowConsoleGuide] = useState(false);
  const [infoNotice, setInfoNotice] = useState('');

  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editStore, setEditStore] = useState(storeLocations[0]);
  const [profileSaved, setProfileSaved] = useState(false);

  useEffect(() => {
    setTab(initialTab);
    setAuthError('');
    setInfoNotice('');
  }, [initialTab]);

  useEffect(() => {
    if (memberProfile) {
      setEditName(memberProfile.displayName || '');
      setEditPhone(memberProfile.phone || '');
      setEditStore(memberProfile.preferredStore || storeLocations[0]);
    }
  }, [memberProfile, storeLocations]);

  const handleGoogleAuth = async () => {
    setAuthError('');
    setInfoNotice('');
    setShowConsoleGuide(false);
    setSubmitting(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code ?? '';
      const parsed = translateAuthError(code, isEn);
      setAuthError(parsed.message);
      setShowConsoleGuide(parsed.showProviderGuide);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setInfoNotice('');
    setShowConsoleGuide(false);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || trimmedEmail.length > 120) {
      setAuthError(
        isEn ? 'Please enter a valid email (max 120 chars).' : '請輸入有效的電子郵件（120 字元以內）。'
      );
      return;
    }
    if (password.length < 6) {
      setAuthError(isEn ? 'Password must be at least 6 characters.' : '密碼需至少 6 個字元。');
      return;
    }
    if (tab === 'register' && (!name.trim() || name.trim().length > 60)) {
      setAuthError(
        isEn ? 'Please enter your name (1–60 characters).' : '請輸入會員姓名（1 至 60 字以內）。'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (tab === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, trimmedEmail, password);
        await updateProfile(cred.user, { displayName: name.trim().slice(0, 60) });
        await sendEmailVerification(cred.user);
        setInfoNotice(
          isEn
            ? 'Account created and verification email sent. Please verify your email to unlock your Member Center.'
            : '已建立帳號並寄送驗證信至您的信箱，完成驗證後即可儲存預約與會員資料。'
        );
      } else {
        await signInWithEmailAndPassword(auth, trimmedEmail, password);
      }
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code ?? '';
      const parsed = translateAuthError(code, isEn);
      setAuthError(parsed.message);
      setShowConsoleGuide(parsed.showProviderGuide);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendVerification = async () => {
    if (!user) return;
    setAuthError('');
    try {
      await sendEmailVerification(user);
      setInfoNotice(
        isEn
          ? 'Verification email resent. Check your inbox, then click "I Have Verified".'
          : '已重新寄出驗證信，請至信箱點擊連結後再點選「我已完成驗證」。'
      );
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code ?? '';
      setAuthError(
        isEn
          ? `Failed to resend verification (${code || 'try again later'}).`
          : `寄送驗證信失敗（${code || '請稍後再試'}）。`
      );
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    setProfileSaved(false);
    await updateMemberProfile({
      displayName: editName,
      phone: editPhone,
      preferredStore: editStore,
    });
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 2500);
  };

  return (
    <section className="py-12 lg:py-16 bg-[#131C28] text-slate-100 min-h-[calc(100vh-11rem)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {!authReady ? (
          <div className="rounded-xl border border-slate-700 bg-[#1A2636] p-8 text-center text-slate-300">
            {isEn ? 'Loading member session…' : '載入會員狀態中…'}
          </div>
        ) : !user ? (
          <div className="rounded-xl border border-slate-700/80 bg-[#1A2636] p-6 sm:p-8 max-w-xl mx-auto space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-700 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#5EEAD4] mb-1">
                  {isEn ? 'SmartPlanner Member' : 'SmartPlanner 會員服務'}
                </p>
                <h1 className={`font-bold text-white ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}>
                  {tab === 'register'
                    ? isEn
                      ? 'Register'
                      : '會員註冊'
                    : isEn
                    ? 'Sign In'
                    : '會員登入'}
                </h1>
              </div>

              <div className="inline-flex p-1 rounded-lg bg-[#101824] border border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    setTab('register');
                    setAuthError('');
                    setShowConsoleGuide(false);
                  }}
                  className={`btn-float px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                    tab === 'register'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isEn ? 'Register' : '會員註冊'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('login');
                    setAuthError('');
                    setShowConsoleGuide(false);
                  }}
                  className={`btn-float px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                    tab === 'login'
                      ? 'bg-[#0F766E] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isEn ? 'Sign In' : '會員登入'}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                disabled={submitting}
                onClick={handleGoogleAuth}
                className="btn-float w-full flex items-center justify-center gap-2.5 px-4 py-3 text-sm sm:text-base font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-lg cursor-pointer disabled:opacity-50"
              >
                {tab === 'register' ? (
                  <UserPlus className="w-4 h-4 text-[#0F766E]" />
                ) : (
                  <LogIn className="w-4 h-4 text-[#0F766E]" />
                )}
                {tab === 'register'
                  ? isEn
                    ? 'Quick Register with Google'
                    : '使用 Google 帳號快速註冊'
                  : isEn
                  ? 'Quick Sign In with Google'
                  : '使用 Google 帳號快速登入'}
              </button>
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-700" />
              <span className="shrink-0 mx-3 text-xs text-slate-400">
                {isEn ? 'Or continue with Email' : '或使用電子郵件帳號'}
              </span>
              <div className="flex-grow border-t border-slate-700" />
            </div>

            <form onSubmit={handleEmailAuth} className="space-y-4">
              {tab === 'register' && (
                <div>
                  <label htmlFor="member-name" className="block text-sm font-medium text-slate-200 mb-1">
                    {isEn ? 'Full Name' : '會員姓名'}
                  </label>
                  <input
                    id="member-name"
                    type="text"
                    maxLength={60}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isEn ? 'e.g. Alex Chen' : '例：王小明'}
                    className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white placeholder:text-slate-500 border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>
              )}

              <div>
                <label htmlFor="member-email" className="block text-sm font-medium text-slate-200 mb-1">
                  {isEn ? 'Email Address' : '電子郵件'}
                </label>
                <input
                  id="member-email"
                  type="email"
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white placeholder:text-slate-500 border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>

              <div>
                <label htmlFor="member-password" className="block text-sm font-medium text-slate-200 mb-1">
                  {isEn ? 'Password (min 6 characters)' : '密碼（至少 6 碼）'}
                </label>
                <input
                  id="member-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isEn ? 'Enter password' : '請輸入密碼'}
                  className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white placeholder:text-slate-500 border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                />
              </div>

              {authError && (
                <div
                  role="alert"
                  className="text-sm text-red-200 bg-red-950/60 border border-red-700/70 rounded-lg px-3.5 py-2.5 space-y-2"
                >
                  <p>{authError}</p>
                  {showConsoleGuide && (
                    <ol className="text-xs text-red-100/90 list-decimal pl-4 space-y-1">
                      <li>
                        {isEn
                          ? 'Open Firebase Console → Authentication → Sign-in method.'
                          : '前往 Firebase Console 開啟本專案「Authentication → Sign-in method」。'}
                      </li>
                      <li>
                        {isEn
                          ? 'Enable "Email/Password" provider and save.'
                          : '點擊「電子郵件/密碼（Email/Password）」並切換為啟用後儲存。'}
                      </li>
                      <li>
                        {isEn
                          ? 'Or use the Google button above to register and sign in immediately.'
                          : '或直接使用上方 Google 帳號按鈕即可立即完成註冊與登入。'}
                      </li>
                    </ol>
                  )}
                </div>
              )}

              {infoNotice && (
                <p className="text-sm text-emerald-200 bg-emerald-950/60 border border-emerald-700/70 rounded-lg px-3.5 py-2.5">
                  {infoNotice}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-float w-full px-4 py-3 text-base font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer disabled:opacity-50"
              >
                {submitting
                  ? isEn
                    ? 'Processing…'
                    : '處理中…'
                  : tab === 'register'
                  ? isEn
                    ? 'Create Account'
                    : '完成會員註冊'
                  : isEn
                  ? 'Sign In'
                  : '登入會員帳號'}
              </button>
            </form>
          </div>
        ) : !user.emailVerified ? (
          <div className="rounded-xl border border-amber-700/60 bg-[#1A2636] p-6 sm:p-8 max-w-xl mx-auto space-y-5">
            <div className="flex items-center gap-2 text-amber-300 font-semibold">
              <MailCheck className="w-5 h-5" />
              {isEn ? 'Email Verification Required' : '請先完成電子郵件驗證'}
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              {isEn ? (
                <>
                  We sent a verification link to <strong className="text-white">{user.email}</strong>.
                  Please verify your inbox to access your saved bookings and profile.
                </>
              ) : (
                <>
                  我們已將驗證連結寄送至 <strong className="text-white">{user.email}</strong>
                  。為確保您的個人資料與預約紀錄安全，完成信箱驗證後即可進入會員中心。
                </>
              )}
            </p>
            {infoNotice && (
              <p className="text-sm text-emerald-200 bg-emerald-950/60 border border-emerald-700/70 rounded-lg px-3.5 py-2.5">
                {infoNotice}
              </p>
            )}
            {authError && (
              <p className="text-sm text-red-200 bg-red-950/60 border border-red-700/70 rounded-lg px-3.5 py-2.5">
                {authError}
              </p>
            )}
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={refreshMemberData}
                className="btn-float px-4 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
              >
                {isEn ? 'I Have Verified' : '我已完成驗證'}
              </button>
              <button
                type="button"
                onClick={handleResendVerification}
                className="btn-float px-4 py-2.5 text-sm font-medium text-slate-200 bg-[#101824] border border-slate-700 hover:border-[#2DD4BF] rounded-lg cursor-pointer"
              >
                {isEn ? 'Resend Email' : '重新寄送驗證信'}
              </button>
              <button
                type="button"
                onClick={signOutMember}
                className="btn-float px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
              >
                {isEn ? 'Sign Out' : '登出'}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="rounded-xl border border-slate-700/80 bg-[#1A2636] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5EEAD4]">
                  <UserCheck className="w-4 h-4" />
                  {isEn ? 'Signed In Member' : '已登入會員帳號'}
                </div>
                <h1 className={`font-bold text-white mt-1 ${seniorMode ? 'text-2xl' : 'text-xl sm:text-2xl'}`}>
                  {isEn ? 'Welcome back, ' : '歡迎回來，'}
                  {memberProfile?.displayName || user.displayName || 'SmartPlanner'}
                </h1>
                <p className="text-sm text-slate-300 mt-1">{user.email}</p>
              </div>

              <button
                type="button"
                onClick={signOutMember}
                className="btn-float inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-200 bg-[#101824] border border-slate-700 hover:border-red-400/70 rounded-lg self-start sm:self-center cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                {isEn ? 'Sign Out' : '登出帳號'}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form
                onSubmit={handleSaveProfile}
                className="lg:col-span-6 rounded-xl border border-slate-700/80 bg-[#1A2636] p-6 space-y-4"
              >
                <h2 className="text-lg font-bold text-white">
                  {isEn ? 'Profile & Preferred Store' : '會員基本資料與門市偏好'}
                </h2>

                <div>
                  <label htmlFor="profile-name" className="block text-sm font-medium text-slate-200 mb-1">
                    {isEn ? 'Display Name' : '聯絡稱呼'}
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    maxLength={60}
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>

                <div>
                  <label htmlFor="profile-phone" className="block text-sm font-medium text-slate-200 mb-1">
                    {isEn ? 'Phone (Optional)' : '聯絡電話（選填）'}
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    maxLength={30}
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    placeholder="0912345678"
                    className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white placeholder:text-slate-500 border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                  />
                </div>

                <div>
                  <label htmlFor="profile-store" className="block text-sm font-medium text-slate-200 mb-1">
                    {isEn ? 'Preferred Store' : '偏好體驗門市'}
                  </label>
                  <select
                    id="profile-store"
                    value={storeLocations.includes(editStore) ? editStore : storeLocations[0]}
                    onChange={(e) => setEditStore(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-base bg-[#101824] text-white border border-slate-700 rounded-lg focus:outline-none focus:border-[#2DD4BF]"
                  >
                    {storeLocations.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-3.5 rounded-lg bg-[#101824] border border-slate-700/80 flex items-center justify-between text-sm">
                  <span className="text-slate-300">
                    {isEn ? 'Saved Lifestyle Code' : '目前生活型態代碼'}
                  </span>
                  <span className="font-mono-num font-bold text-[#5EEAD4]">
                    {memberProfile?.lifestyleCode || (isEn ? 'Not completed' : '尚未完成問診')}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-float px-5 py-2.5 text-sm font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] border border-[#2DD4BF]/35 rounded-lg cursor-pointer"
                  >
                    {isEn ? 'Save Profile' : '儲存會員資料'}
                  </button>
                  {profileSaved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                      <CheckCircle2 className="w-4 h-4" />
                      {isEn ? 'Saved to cloud' : '已儲存至雲端'}
                    </span>
                  )}
                </div>
              </form>

              <div className="lg:col-span-6 rounded-xl border border-slate-700/80 bg-[#1A2636] p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-white">
                    {isEn ? 'My Store Bookings' : '我的門市預約紀錄'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="btn-float inline-flex items-center gap-1 text-xs font-semibold text-[#5EEAD4] hover:text-teal-200 cursor-pointer"
                  >
                    {isEn ? 'Book New' : '前往新增預約'} <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {loadingMemberData ? (
                  <p className="text-sm text-slate-400 py-4">
                    {isEn ? 'Loading bookings…' : '讀取預約紀錄中…'}
                  </p>
                ) : bookings.length === 0 ? (
                  <div className="p-5 rounded-lg bg-[#101824] border border-slate-700/80 text-sm text-slate-300 space-y-3">
                    <p>
                      {isEn
                        ? 'No saved bookings yet. Complete the Life Quiz and book an advisor to automatically store your code here.'
                        : '目前尚無預約紀錄。完成「生活測驗」並預約門市顧問後，預約代碼將自動儲存在您的會員帳號中。'}
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('quiz')}
                      className="btn-float px-4 py-2 text-xs font-semibold text-white bg-[#0F766E] hover:bg-[#115E59] rounded-lg cursor-pointer"
                    >
                      {isEn ? 'Start Life Quiz' : '立即前往生活測驗'}
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bookings.map((b) => (
                      <div
                        key={b.id}
                        className="p-4 rounded-lg bg-[#101824] border border-slate-700/80 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <span className="font-mono-num font-bold text-amber-300">
                              {b.bookingCode}
                            </span>
                            <span className="text-xs text-[#5EEAD4]">{b.lifestyleCode}</span>
                          </div>
                          <p className="font-medium text-white">{b.advisor}</p>
                          <p className="text-xs text-slate-300">
                            {b.store} · {b.slot}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={isEn ? 'Delete booking' : '刪除預約紀錄'}
                          onClick={() => deleteBooking(b.id)}
                          className="btn-float p-2 text-slate-400 hover:text-red-300 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
