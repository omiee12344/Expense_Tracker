import { StatusBar } from 'expo-status-bar';
import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const INITIAL_EXPENSES = [
  { id: '1', title: 'Groceries', amount: 45.2, category: 'Food', date: new Date() },
  {
    id: '2',
    title: 'Uber to office',
    amount: 18.5,
    category: 'Transport',
    date: new Date(new Date().setDate(new Date().getDate() - 1)),
  },
  {
    id: '3',
    title: 'Netflix',
    amount: 12.99,
    category: 'Subscriptions',
    date: new Date(new Date().setDate(new Date().getDate() - 3)),
  },
];

const FILTERS = {
  ALL: 'ALL',
  TODAY: 'TODAY',
  WEEK: 'WEEK',
};

export default function App() {
  const [expenses, setExpenses] = useState(INITIAL_EXPENSES);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const filteredExpenses = useMemo(() => {
    const now = new Date();
    return expenses.filter((exp) => {
      if (filter === FILTERS.ALL) return true;

      const isSameDay =
        exp.date.getDate() === now.getDate() &&
        exp.date.getMonth() === now.getMonth() &&
        exp.date.getFullYear() === now.getFullYear();

      if (filter === FILTERS.TODAY) {
        return isSameDay;
      }

      if (filter === FILTERS.WEEK) {
        const diffInMs = now - exp.date;
        const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
        return diffInDays <= 7;
      }

      return true;
    });
  }, [expenses, filter]);

  const summary = useMemo(() => {
    const total = filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const biggest =
      filteredExpenses.length > 0
        ? Math.max(...filteredExpenses.map((exp) => exp.amount))
        : 0;

    return {
      total,
      count: filteredExpenses.length,
      biggest,
    };
  }, [filteredExpenses]);

  const handleAddExpense = () => {
    const parsedAmount = parseFloat(amount.replace(',', '.'));

    if (!title.trim() || isNaN(parsedAmount) || parsedAmount <= 0) {
      return;
    }

    const newExpense = {
      id: Date.now().toString(),
      title: title.trim(),
      amount: parsedAmount,
      category: category.trim() || 'General',
      date: new Date(),
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setTitle('');
    setAmount('');
    setCategory('');
  };

  const renderExpenseItem = ({ item }) => {
    const dateLabel = item.date.toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
    });

    return (
      <View style={styles.expenseItem}>
        <View style={styles.expenseLeft}>
          <Text style={styles.expenseTitle}>{item.title}</Text>
          <Text style={styles.expenseMeta}>
            {item.category} • {dateLabel}
          </Text>
        </View>
        <View style={styles.expenseRight}>
          <Text style={styles.expenseAmount}>${item.amount.toFixed(2)}</Text>
        </View>
      </View>
    );
  };

  const renderFilterChip = (key, label) => {
    const isActive = filter === key;
    return (
      <TouchableOpacity
        key={key}
        style={[styles.filterChip, isActive && styles.filterChipActive]}
        onPress={() => setFilter(key)}
      >
        <Text style={[styles.filterLabel, isActive && styles.filterLabelActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
      >
        <StatusBar style="light" />

        <View style={styles.header}>
          <Text style={styles.title}>Smart Expense Tracker</Text>
          <Text style={styles.subtitle}>Stay on top of your spending</Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Spent</Text>
              <Text style={styles.summaryValue}>${summary.total.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Expenses</Text>
              <Text style={styles.summaryValue}>{summary.count}</Text>
            </View>
          </View>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItemFullWidth}>
              <Text style={styles.summaryLabel}>Biggest Expense</Text>
              <Text style={styles.summaryValue}>
                {summary.biggest > 0 ? `$${summary.biggest.toFixed(2)}` : '-'}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.filtersRow}>
          {renderFilterChip(FILTERS.ALL, 'All')}
          {renderFilterChip(FILTERS.TODAY, 'Today')}
          {renderFilterChip(FILTERS.WEEK, 'Last 7 days')}
        </View>

        <View style={styles.listContainer}>
          {filteredExpenses.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No expenses yet</Text>
              <Text style={styles.emptySubtitle}>
                Add your first expense to see it here.
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredExpenses}
              keyExtractor={(item) => item.id}
              renderItem={renderExpenseItem}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        <View style={styles.addCard}>
          <Text style={styles.addTitle}>Add Expense</Text>
          <View style={styles.inputsRow}>
            <TextInput
              style={[styles.input, styles.inputLarge]}
              placeholder="Title"
              placeholderTextColor="#9CA3AF"
              value={title}
              onChangeText={setTitle}
            />
          </View>
          <View style={styles.inputsRow}>
            <TextInput
              style={[styles.input, styles.inputSmall]}
              placeholder="Amount"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />
            <TextInput
              style={[styles.input, styles.inputMedium]}
              placeholder="Category"
              placeholderTextColor="#9CA3AF"
              value={category}
              onChangeText={setCategory}
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddExpense}>
              <Text style={styles.addButtonText}>Add</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    backgroundColor: '#020617',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#9CA3AF',
  },
  summaryCard: {
    backgroundColor: '#0F172A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  summaryItem: {
    flex: 1,
  },
  summaryItemFullWidth: {
    flex: 1,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#374151',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#22C55E',
    borderColor: '#22C55E',
  },
  filterLabel: {
    fontSize: 13,
    color: '#D1D5DB',
  },
  filterLabelActive: {
    color: '#022C22',
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
    marginTop: 4,
    marginBottom: 8,
  },
  listContent: {
    paddingVertical: 4,
  },
  expenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#020617',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#111827',
  },
  expenseLeft: {
    flex: 1,
    marginRight: 8,
  },
  expenseRight: {
    alignItems: 'flex-end',
  },
  expenseTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  expenseMeta: {
    marginTop: 2,
    fontSize: 12,
    color: '#9CA3AF',
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#22C55E',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E5E7EB',
  },
  emptySubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  addCard: {
    backgroundColor: '#020617',
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#111827',
  },
  addTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#E5E7EB',
    marginBottom: 8,
  },
  inputsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#020617',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 10 : 8,
    borderWidth: 1,
    borderColor: '#1F2937',
    color: '#F9FAFB',
    fontSize: 13,
  },
  inputLarge: {
    flex: 1,
  },
  inputSmall: {
    width: 90,
    marginRight: 6,
  },
  inputMedium: {
    flex: 1,
    marginRight: 6,
  },
  addButton: {
    backgroundColor: '#22C55E',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  addButtonText: {
    color: '#022C22',
    fontWeight: '700',
    fontSize: 13,
  },
});
