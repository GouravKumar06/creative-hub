import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { SearchIcon, DownloadIcon } from 'lucide-react';

export function Transactions() {
  const transactions = [
    { id: 1, project: 'E-commerce Website', client: 'Tech Corp', talent: 'Sarah Johnson', amount: '$1,250', date: '2024-01-28', status: 'completed', commission: '$125' },
    { id: 2, project: 'Mobile App UI', client: 'StartupXYZ', talent: 'Mike Chen', amount: '$875', date: '2024-01-25', status: 'completed', commission: '$87.50' },
    { id: 3, project: 'Brand Identity', client: 'Fashion Co', talent: 'Emma Davis', amount: '$1,800', date: '2024-01-20', status: 'completed', commission: '$180' },
    { id: 4, project: 'Landing Page', client: 'Marketing Agency', talent: 'Alex Rivera', amount: '$1,500', date: '2024-01-15', status: 'completed', commission: '$150' },
    { id: 5, project: 'Logo Design', client: 'Local Bakery', talent: 'Jordan Lee', amount: '$800', date: '2024-01-10', status: 'completed', commission: '$80' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Transactions</h1>
          <p className="text-muted-foreground">Monitor all financial transactions on the platform.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
          <DownloadIcon className="w-5 h-5 mr-2" strokeWidth={2} />
          Export Report
        </Button>
      </div>

      {/* Filters */}
      <Card className="glass-card p-6 border-accent/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={2} />
            <Input
              placeholder="SearchIcon transactions..."
              className="pl-10 bg-muted/50 border-border text-foreground"
            />
          </div>
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Filter by date" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Time</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Transactions Table */}
      <Card className="glass-card border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Project</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Client</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Talent</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Commission</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4 text-foreground font-medium">{transaction.project}</td>
                  <td className="p-4 text-foreground">{transaction.client}</td>
                  <td className="p-4 text-foreground">{transaction.talent}</td>
                  <td className="p-4 text-foreground font-bold">{transaction.amount}</td>
                  <td className="p-4 text-success font-bold">{transaction.commission}</td>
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
