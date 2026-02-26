import { useState, useEffect } from 'react';
import { PageLayout } from './components/Layout/PageLayout';
import { Card } from './components/Layout/Card';
import { AlertBanners } from './components/AlertBanners';
import { DbTransactionTable } from './components/DbTransactionTable';
import { fetchTransactions, type DbTransaction } from './api/transactions';

function App() {
  const [transactions, setTransactions] = useState<TransactionRow[]>([]);
  const [dbTransactions, setDbTransactions] = useState<DbTransaction[]>([]);
  const [dbLoading, setDbLoading] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await fetchTransactions();
        if (!cancelled) {
          setDbTransactions(data);
          setDbError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setDbError((err as Error).message ?? 'Failed to load transactions');
        }
      } finally {
        if (!cancelled) {
          setDbLoading(false);
        }
      }
    };

    // Initial load
    load();
    // Poll every 5 seconds
    const id = setInterval(load, 5000);

    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return (
    <PageLayout>
      <AlertBanners transactions={transactions} />
      <Card title="Live transaction feed (MongoDB)" className="app-card app-card--table">
        <DbTransactionTable transactions={dbTransactions} loading={dbLoading} error={dbError} />
      </Card>
    </PageLayout>
  );
}

export default App;
