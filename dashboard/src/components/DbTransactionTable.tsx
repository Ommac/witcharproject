import type { DbTransaction } from '../api/transactions';

type DbTransactionTableProps = {
  transactions: DbTransaction[];
  loading: boolean;
  error: string | null;
};

export function DbTransactionTable({ transactions, loading, error }: DbTransactionTableProps) {
  if (loading && transactions.length === 0) {
    return (
      <div className="table-empty">
        <p>Loading latest transactions...</p>
        <InlineStyles />
      </div>
    );
  }

  if (error) {
    return (
      <div className="table-empty table-empty--error">
        <p>Unable to load transactions.</p>
        <p className="table-empty__detail">{error}</p>
        <InlineStyles />
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="table-empty">
        <p>No transactions yet. Data will appear here in real-time.</p>
        <InlineStyles />
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table className="tx-table">
        <thead>
          <tr>
            <th>User</th>
            <th>Mobile</th>
            <th>Amount</th>
            <th>Location</th>
            <th>Device</th>
            <th>Risk</th>
            <th>Decision</th>
            <th>Status</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const rowClass = getRowClass(tx.status);
            return (
              <tr
                key={tx._id}
                className={['tx-table__row', rowClass].filter(Boolean).join(' ')}
              >
                <td>{tx.user_id}</td>
                <td>{tx.mobile_number ?? '—'}</td>
                <td>{formatAmount(tx.amount)}</td>
                <td>{tx.location}</td>
                <td>{tx.device}</td>
                <td>{Number.isFinite(tx.risk_score) ? Math.round(tx.risk_score) : '—'}</td>
                <td>{formatDecision(tx.decision)}</td>
                <td className="tx-table__status">{formatStatus(tx.status)}</td>
                <td>{formatTime(tx.timestamp)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <InlineStyles />
    </div>
  );
}

function formatAmount(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}

function formatTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

function getRowClass(status: DbTransaction['status']): string {
  switch (status) {
    case 'approved':
    case 'APPROVED':
      return 'tx-table__row--approved';
    case 'flagged':
    case 'otp_required':
    case 'OTP_PENDING':
      return 'tx-table__row--pending';
    case 'blocked':
    case 'BLOCKED':
    case 'FAILED_VERIFICATION':
      return 'tx-table__row--blocked';
    default:
      return '';
  }
}

function formatStatus(status: DbTransaction['status']): string {
  switch (status) {
    case 'approved':
    case 'APPROVED':
      return 'Approved';
    case 'flagged':
    case 'otp_required':
    case 'OTP_PENDING':
      return 'OTP pending';
    case 'FAILED_VERIFICATION':
      return 'Failed verification';
    case 'blocked':
    case 'BLOCKED':
      return 'Blocked';
    default:
      return status ?? '—';
  }
}

function formatDecision(decision: DbTransaction['decision']): string {
  if (!decision) return '—';
  switch (decision) {
    case 'ALLOW':
      return 'Allow';
    case 'VERIFY_OTP':
      return 'Verify OTP';
    case 'FRAUD_BLOCKED':
      return 'Fraud blocked';
    default:
      return decision;
  }
}

function InlineStyles() {
  return (
    <style>{`
      .table-wrap {
        overflow-x: auto;
        border-radius: var(--card-radius);
        border: 1px solid var(--color-border);
      }
      .tx-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.875rem;
      }
      .tx-table th {
        text-align: left;
        padding: 0.75rem 1rem;
        background: var(--color-bg);
        font-weight: 600;
        color: var(--color-text-muted);
        border-bottom: 1px solid var(--color-border);
      }
      .tx-table td {
        padding: 0.75rem 1rem;
        border-bottom: 1px solid var(--color-border);
        vertical-align: middle;
      }
      .tx-table__row {
        transition: background-color var(--transition-fast), color var(--transition-fast);
      }
      .tx-table__row:hover {
        background: var(--color-bg);
      }
      .tx-table__row:last-child td {
        border-bottom: none;
      }
      .tx-table__row--approved {
        background: rgba(22, 163, 74, 0.06);
      }
      .tx-table__row--pending {
        background: rgba(234, 179, 8, 0.06);
      }
      .tx-table__row--blocked {
        background: rgba(220, 38, 38, 0.06);
      }
      .tx-table__row--approved td:first-child {
        border-left: 3px solid rgb(22, 163, 74);
      }
      .tx-table__row--pending td:first-child {
        border-left: 3px solid rgb(234, 179, 8);
      }
      .tx-table__row--blocked td:first-child {
        border-left: 3px solid rgb(220, 38, 38);
      }
      .tx-table__status {
        font-weight: 600;
      }
      .tx-table__row--approved .tx-table__status {
        color: rgb(22, 163, 74);
      }
      .tx-table__row--pending .tx-table__status {
        color: rgb(234, 179, 8);
      }
      .tx-table__row--blocked .tx-table__status {
        color: rgb(220, 38, 38);
      }
      .table-empty {
        padding: 2rem;
        text-align: center;
        color: var(--color-text-muted);
      }
      .table-empty--error {
        color: var(--color-block);
      }
      .table-empty__detail {
        margin-top: 0.25rem;
        font-size: 0.8125rem;
      }
    `}</style>
  );
}

