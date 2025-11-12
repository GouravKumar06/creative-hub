import { Card } from '../ui/card';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUpIcon, UsersIcon, BriefcaseIcon, DollarSignIcon } from 'lucide-react';

export function Analytics() {
  const monthlyData = [
    { month: 'Jan', users: 245, jobs: 89, revenue: 24500 },
    { month: 'Feb', users: 312, jobs: 112, revenue: 31200 },
    { month: 'Mar', users: 398, jobs: 145, revenue: 38900 },
    { month: 'Apr', users: 467, jobs: 178, revenue: 45600 },
    { month: 'May', users: 534, jobs: 203, revenue: 52300 },
    { month: 'Jun', users: 612, jobs: 234, revenue: 61200 },
  ];

  const stats = [
    { icon: UsersIcon, label: 'User Growth', value: '+24%', color: 'text-primary' },
    { icon: BriefcaseIcon, label: 'Job Growth', value: '+32%', color: 'text-accent' },
    { icon: DollarSignIcon, label: 'Revenue Growth', value: '+28%', color: 'text-success' },
    { icon: TrendingUpIcon, label: 'Engagement', value: '+18%', color: 'text-warning' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">Analytics</h1>
        <p className="text-muted-foreground">Track platform performance and growth metrics.</p>
      </div>

      {/* Growth Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="glass-card p-6 border-accent/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-1 flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* User Growth Chart */}
      <Card className="glass-card p-6 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">User Growth Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 5%, 25%)" />
            <XAxis dataKey="month" stroke="hsl(210, 10%, 96%)" />
            <YAxis stroke="hsl(210, 10%, 96%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsla(230, 40%, 15%, 0.95)',
                border: '1px solid hsl(220, 5%, 25%)',
                borderRadius: '8px',
                color: 'hsl(210, 10%, 96%)',
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="users" stroke="hsl(185, 80%, 60%)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Revenue Chart */}
      <Card className="glass-card p-6 border-accent/20">
        <h2 className="text-2xl font-bold text-foreground mb-6">Revenue Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 5%, 25%)" />
            <XAxis dataKey="month" stroke="hsl(210, 10%, 96%)" />
            <YAxis stroke="hsl(210, 10%, 96%)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsla(230, 40%, 15%, 0.95)',
                border: '1px solid hsl(220, 5%, 25%)',
                borderRadius: '8px',
                color: 'hsl(210, 10%, 96%)',
              }}
            />
            <Legend />
            <Bar dataKey="revenue" fill="hsl(160, 60%, 45%)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
