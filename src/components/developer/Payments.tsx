import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { DollarSignIcon, TrendingUpIcon, CalendarIcon, DownloadIcon } from 'lucide-react';

export function Payments() {
  const transactions = [
    { id: 1, project: 'React Dashboard', client: 'Tech Corp', amount: '$2,500', date: '2024-01-28', status: 'completed' },
    { id: 2, project: 'API Integration', client: 'StartupXYZ', amount: '$1,800', date: '2024-01-25', status: 'completed' },
    { id: 3, project: 'WordPress Plugin', client: 'Marketing Agency', amount: '$1,500', date: '2024-01-20', status: 'completed' },
    { id: 4, project: 'Mobile Backend', client: 'Fitness App', amount: '$3,200', date: '2024-01-15', status: 'completed' },
    { id: 5, project: 'E-commerce Site', client: 'Online Store', amount: '$4,500', date: '2024-01-10', status: 'completed' },
  ];

  const summary = {
    totalEarnings: '$12,350',
    thisMonth: '$4,300',
    pending: '$2,800',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Payments</h1>
        <p className="text-muted-foreground">Track your development earnings and payment history.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Total Earnings</p>
              <p className="text-3xl font-bold text-foreground">{summary.totalEarnings}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-1 flex items-center justify-center">
              <DollarSignIcon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
            </div>
          </div>
        </Card>

        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">This Month</p>
              <p className="text-3xl font-bold text-foreground">{summary.thisMonth}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-1 flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
            </div>
          </div>
        </Card>

        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Pending</p>
              <p className="text-3xl font-bold text-foreground">{summary.pending}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-1 flex items-center justify-center">
              <TrendingUpIcon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
            </div>
          </div>
        </Card>
      </div>

      {/* Transaction History */}
      <Card className="glass-card border-accent/20">
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-foreground">Payment History</h2>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <DownloadIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Export
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Project</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Client</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4 text-foreground font-medium">{transaction.project}</td>
                  <td className="p-4 text-foreground">{transaction.client}</td>
                  <td className="p-4 text-foreground font-bold">{transaction.amount}</td>
                  <td className="p-4 text-muted-foreground">{transaction.date}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success">
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
