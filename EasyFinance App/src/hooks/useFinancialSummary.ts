import { useMemo } from 'react';
import { useTransactions, useProfile, useBills } from './useData';

/**
 * Central source of truth for all financial calculations.
 * All pages MUST use this hook to ensure data consistency.
 *
 * Income = profile.monthly_income (fixed) + all income transactions
 * Expenses = all expense transactions
 * Balance = Income - Expenses
 */
export function useFinancialSummary(periodFilter?: 'this_month' | 'last_month' | 'last_30_days' | 'all_time') {
  const { transactions, loading: txLoading, refresh: refreshTx } = useTransactions();
  const { profile, loading: profileLoading } = useProfile();
  const { bills, loading: billsLoading } = useBills();

  const monthlyIncome = parseFloat(profile?.monthly_income) || 0;

  // Apply period filter to transactions
  const filteredTransactions = useMemo(() => {
    if (!periodFilter || periodFilter === 'all_time') return transactions;

    const now = new Date();

    return transactions.filter(tx => {
      const txDate = new Date(tx.date);

      if (periodFilter === 'this_month') {
        return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
      }
      if (periodFilter === 'last_month') {
        const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        return txDate.getMonth() === lastMonth.getMonth() && txDate.getFullYear() === lastMonth.getFullYear();
      }
      if (periodFilter === 'last_30_days') {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        return txDate >= thirtyDaysAgo;
      }
      return true;
    });
  }, [transactions, periodFilter]);

  // All transactions (no period filter) — for dashboard overview
  const allTransactions = transactions;

  // ------- TOTALS (period-filtered) -------
  const totalIncomeFromTx = useMemo(
    () => filteredTransactions
      .filter(tx => tx.type === 'income')
      .reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0),
    [filteredTransactions]
  );

  const totalExpenses = useMemo(
    () => filteredTransactions
      .filter(tx => tx.type === 'expense')
      .reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0),
    [filteredTransactions]
  );

  // Total income = fixed monthly income + variable income transactions
  const totalIncome = totalIncomeFromTx + monthlyIncome;
  const balance = totalIncome - totalExpenses;
  const usagePercentage = totalIncome > 0 ? Math.min(Math.round((totalExpenses / totalIncome) * 100), 100) : 0;

  // ------- UNFILTERED TOTALS (for dashboard) -------
  const allTimeIncome = useMemo(
    () => allTransactions
      .filter(tx => tx.type === 'income')
      .reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0) + monthlyIncome,
    [allTransactions, monthlyIncome]
  );

  const allTimeExpenses = useMemo(
    () => allTransactions
      .filter(tx => tx.type === 'expense')
      .reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0),
    [allTransactions]
  );

  // ------- BILLS -------
  const pendingBills = bills.filter(b => b.status === 'pending');
  const totalPendingBills = pendingBills.reduce((sum, b) => sum + (parseFloat(b.amount) || 0), 0);

  // ------- CATEGORIES BREAKDOWN -------
  const categoryBreakdown = useMemo(() => {
    const expenses = filteredTransactions.filter(tx => tx.type === 'expense');
    const total = expenses.reduce((sum, tx) => sum + (parseFloat(tx.amount) || 0), 0);
    if (total === 0) return [];

    const grouped: Record<string, number> = {};
    expenses.forEach(tx => {
      const cat = tx.categories?.name || 'Outros';
      grouped[cat] = (grouped[cat] || 0) + (parseFloat(tx.amount) || 0);
    });

    return Object.entries(grouped)
      .map(([label, value]) => ({
        label,
        value,
        percentage: Math.round((value / total) * 100),
      }))
      .sort((a, b) => b.value - a.value);
  }, [filteredTransactions]);

  return {
    // Core metrics
    totalIncome,
    totalExpenses,
    balance,
    usagePercentage,
    monthlyIncome,

    // All-time (unfiltered) for dashboard top cards
    allTimeIncome,
    allTimeExpenses,
    allTimeBalance: allTimeIncome - allTimeExpenses,

    // Transactions
    transactions,                // raw, unfiltered
    filteredTransactions,        // period-filtered

    // Bills
    bills,
    pendingBills,
    totalPendingBills,

    // Breakdown
    categoryBreakdown,

    // Profile
    profile,

    // Loading
    loading: txLoading || profileLoading || billsLoading,

    // Mutations
    refreshTx,
  };
}
