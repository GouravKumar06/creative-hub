import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { DollarSignIcon, TrendingUpIcon, CalendarIcon } from 'lucide-react';

export function Payments() {
  const transactions = [
    { id: 1, project: 'E-commerce Website', talent: 'Sarah Johnson', amount: '$1,250', date: '2024-01-28', status: 'completed' },
    { id: 2, project: 'Mobile App UI', talent: 'Mike Chen', amount: '$875', date: '2024-01-25', status: 'completed' },
    { id: 3, project: 'Brand Identity', talent: 'Emma Davis', amount: '$1,800', date: '2024-01-20', status: 'completed' },
    { id: 4, project: 'Landing Page', talent: 'Alex Rivera', amount: '$1,500', date: '2024-01-15', status: 'completed' },
    { id: 5, project: 'Logo Design', talent: 'Jordan Lee', amount: '$800', date: '2024-01-10', status: 'completed' },
  ];

  const summary = {
    totalSpent: '$24,500',
    thisMonth: '$6,225',
    pending: '$2,100',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Payments</h1>
        <p className="text-muted-foreground">Track your payment history and manage transactions.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card p-6 border-accent/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm mb-1">Total Spent</p>
              <p className="text-3xl font-bold text-foreground">{summary.totalSpent}</p>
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
        <div className="p-6 border-b border-border/50">
          <h2 className="text-2xl font-bold text-foreground">Transaction History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Project</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Talent</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4 text-foreground font-medium">{transaction.project}</td>
                  <td className="p-4 text-foreground">{transaction.talent}</td>
                  <td className="p-4 text-foreground font-bold">{transaction.amount}</td>
                  <td className="p-4 text-muted-foreground">{transaction.date}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-success/20 text-success">
                      {transaction.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90" size="sm">
                      View
                    </Button>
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
