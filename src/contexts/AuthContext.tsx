/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, AuthError } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { Profile as ProfileType } from '../types';

interface AuthContextType {
  user: User | null;
  profile: ProfileType | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<{ error: AuthError | null }>;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  getToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return '';
};

const createOfflineUser = (email: string): User => ({
  id: 'offline-' + Date.now(),
  aud: 'authenticated',
  role: 'authenticated',
  email,
  email_confirmed_at: new Date().toISOString(),
  phone: '',
  confirmed_at: new Date().toISOString(),
  last_sign_in_at: new Date().toISOString(),
  app_metadata: { provider: 'email', providers: ['email'] },
  user_metadata: { email },
  identities: [],
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!isMounted) return;

      if (error) {
        if (error.message === 'Failed to fetch') {
          const savedUser = localStorage.getItem('offline_user');
          const savedProfile = localStorage.getItem('offline_profile');
          if (savedUser) {
            setUser(JSON.parse(savedUser));
          }
          if (savedProfile) {
            setProfile(JSON.parse(savedProfile));
          }
          setLoading(false);
          return;
        }
        setUser(null);
        setProfile(null);
        setLoading(false);
        return;
      }

      const sessionUser = data.session?.user || null;
      setUser(sessionUser);
      if (sessionUser) {
        await loadProfile(sessionUser.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    };

    const { data: authListener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const sessionUser = session?.user || null;
      setUser(sessionUser);
      if (sessionUser) {
        await loadProfile(sessionUser.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    initSession();

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const loadProfile = async (userId: string) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    if (data) {
      setProfile(data);
    } else {
      setProfile(null);
    }
  };

  const signUp = async (email: string, password: string, fullName: string, phone: string) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone,
          },
        },
      });

      if (error) {
        const message =
          error.message === 'Failed to fetch'
            ? 'Supabase is unreachable. Using offline mode.'
            : error.message;
        if (error.message === 'Failed to fetch') {
          const offlineUser = createOfflineUser(email);
          offlineUser.user_metadata = { email, name: fullName, phone };
          const offlineProfile: ProfileType = {
            id: offlineUser.id,
            full_name: fullName,
            phone,
            role: 'user',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
          localStorage.setItem('offline_user', JSON.stringify(offlineUser));
          localStorage.setItem('offline_profile', JSON.stringify(offlineProfile));
          setUser(offlineUser);
          setProfile(offlineProfile);
          return { error: null };
        }
        return { error: { message } as AuthError };
      }

      const newUser = data.user;
      if (newUser) {
        const { error: profileError } = await supabase.from('profiles').upsert({
          id: newUser.id,
          full_name: fullName,
          phone,
          role: 'user',
        });

        if (profileError) {
          return { error: { message: profileError.message } as AuthError };
        }

        setUser(newUser);
        await loadProfile(newUser.id);
      }

      return { error: null };
    } catch (error: unknown) {
      const messageText = getErrorMessage(error);
      const message =
        messageText === 'Failed to fetch'
          ? 'Supabase is unreachable. Using offline mode.'
          : messageText || 'Failed to sign up';
      if (messageText === 'Failed to fetch') {
        const offlineUser = createOfflineUser(email);
        offlineUser.user_metadata = { email, name: fullName, phone };
        const offlineProfile: ProfileType = {
          id: offlineUser.id,
          full_name: fullName,
          phone,
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        localStorage.setItem('offline_user', JSON.stringify(offlineUser));
        localStorage.setItem('offline_profile', JSON.stringify(offlineProfile));
        setUser(offlineUser);
        setProfile(offlineProfile);
        return { error: null };
      }
      return { error: { message } as AuthError };
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        const message =
          error.message === 'Failed to fetch'
            ? 'Supabase is unreachable. Using offline mode.'
            : error.message;
        if (error.message === 'Failed to fetch') {
          const offlineUser = createOfflineUser(email);
          offlineUser.user_metadata = { email, name: email.split('@')[0] };
          const offlineProfile: ProfileType = {
            id: offlineUser.id,
            full_name: email.split('@')[0],
            phone: '',
            role: 'user',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
          localStorage.setItem('offline_user', JSON.stringify(offlineUser));
          localStorage.setItem('offline_profile', JSON.stringify(offlineProfile));
          setUser(offlineUser);
          setProfile(offlineProfile);
          return { error: null };
        }
        return { error: { message } as AuthError };
      }

      const signedInUser = data.user;
      if (signedInUser) {
        setUser(signedInUser);
        await loadProfile(signedInUser.id);
      }

      return { error: null };
    } catch (error: unknown) {
      const messageText = getErrorMessage(error);
      const message =
        messageText === 'Failed to fetch'
          ? 'Supabase is unreachable. Using offline mode.'
          : messageText || 'Failed to sign in';
      if (messageText === 'Failed to fetch') {
        const offlineUser = createOfflineUser(email);
        offlineUser.user_metadata = { email, name: email.split('@')[0] };
        const offlineProfile: ProfileType = {
          id: offlineUser.id,
          full_name: email.split('@')[0],
          phone: '',
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        localStorage.setItem('offline_user', JSON.stringify(offlineUser));
        localStorage.setItem('offline_profile', JSON.stringify(offlineProfile));
        setUser(offlineUser);
        setProfile(offlineProfile);
        return { error: null };
      }
      return { error: { message } as AuthError };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('offline_user');
    localStorage.removeItem('offline_profile');
    setUser(null);
    setProfile(null);
  };

  const getToken = async () => {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || null;
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut, getToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
