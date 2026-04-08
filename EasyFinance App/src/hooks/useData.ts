import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export const useProfile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      setProfile(data);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return { profile, loading, refresh: fetchProfile };
};

export function useCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');
    
    if (!error && data) setCategories(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return { categories, loading, refresh: fetchCategories };
}

export function useMessages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('assistant_messages')
      .select('*')
      .order('created_at', { ascending: true });
    
    if (!error && data) setMessages(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  return { messages, loading, refresh: fetchMessages };
}

export const useTransactions = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    if (user) {
      const { data } = await supabase
        .from('transactions')
        .select('*, categories(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setTransactions(data || []);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  return { transactions, loading, refresh: fetchTransactions };
};

export const useBills = () => {
  const { user } = useAuth();
  const [bills, setBills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBills = useCallback(async () => {
    if (user) {
      const { data } = await supabase
        .from('bills')
        .select('*, categories(*)')
        .eq('user_id', user.id)
        .order('due_date', { ascending: true });
      setBills(data || []);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchBills();
  }, [fetchBills]);

  return { bills, loading, refresh: fetchBills };
};

export const useGoals = () => {
  const { user } = useAuth();
  const [goals, setGoals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchGoals = useCallback(async () => {
    if (user) {
      const { data } = await supabase
        .from('goals')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setGoals(data || []);
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchGoals();
  }, [fetchGoals]);

  return { goals, loading, refresh: fetchGoals };
};

export const useDataMutations = () => {
  const { user } = useAuth();

  const addTransaction = async (tx: any) => {
    if (!user) return;
    return supabase.from('transactions').insert([{ ...tx, user_id: user.id }]);
  };

  const deleteTransaction = async (id: string) => {
    return supabase.from('transactions').delete().eq('id', id);
  };

  const addBill = async (bill: any) => {
    if (!user) return;
    return supabase.from('bills').insert([{ ...bill, user_id: user.id }]);
  };

  const toggleBillStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'paid' ? 'pending' : 'paid';
    return supabase.from('bills').update({ status: nextStatus }).eq('id', id);
  };

  const addGoal = async (goal: any) => {
    if (!user) {
      console.warn('Tentativa de adicionar meta sem usuário logado');
      return;
    }
    
    console.log('Iniciando criação de meta:', goal);
    
    try {
      const { data, error } = await supabase
        .from('goals')
        .insert([{ ...goal, user_id: user.id }])
        .select()
        .single();

      if (error) {
        console.error('Erro detalhado do Supabase ao criar meta:', error);
        alert(`Não foi possível criar a meta: ${error.message || 'Erro desconhecido'}`);
        throw error;
      }
      
      console.log('Meta criada com sucesso:', data);
      return data;
    } catch (err) {
      console.error('Erro de exceção ao criar meta:', err);
      throw err;
    }
  };

  const updateProfile = async (updates: any) => {
    if (!user) return;
    return supabase.from('profiles').update(updates).eq('id', user.id);
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return;
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${user.id}/${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    const { data: { publicUrl } } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    await supabase.from('profiles').update({ avatar_url: publicUrl }).eq('id', user.id);
    return publicUrl;
  };

  const addCategory = async (category: { name: string, icon: string }) => {
    if (!user) return;
    return supabase.from('categories').insert([{ ...category, user_id: user.id }]).select().single();
  };

  return { addTransaction, deleteTransaction, addBill, toggleBillStatus, addGoal, updateProfile, uploadAvatar, addCategory };
};

