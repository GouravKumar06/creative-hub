import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { UsersIcon, BriefcaseIcon, DollarSignIcon, TrendingUpIcon, BellIcon } from 'lucide-react';

export function AdminDashboardHome() {
  const stats = [
    { icon: UsersIcon, label: 'Total Users', value: '2,847', color: 'text-primary' },
    { icon: BriefcaseIcon, label: 'Active Jobs', value: '342', color: 'text-accent' },
    { icon: DollarSignIcon, label: 'Revenue', value: '$284,500', color: 'text-success' },
    { icon: TrendingUpIcon, label: 'Growth', value: '+24%', color: 'text-warning' },
  ];

  const cityData = [
    { city: 'San Francisco', jobs: 145 },
    { city: 'New York', jobs: 132 },
    { city: 'Los Angeles', jobs: 98 },
    { city: 'Chicago', jobs: 76 },
    { city: 'Austin', jobs: 65 },
  ];

  const skillData = [
    { name: 'UI/UX Design', value: 35, color: 'hsl(215, 100%, 50%)' },
    { name: 'Web Development', value: 30, color: 'hsl(185, 80%, 60%)' },
    { name: 'Mobile Development', value: 20, color: 'hsl(160, 60%, 45%)' },
    { name: 'Branding', value: 15, color: 'hsl(35, 100%, 50%)' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor platform performance and manage operations.</p>
        </div>
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-hover">
          <BellIcon className="w-5 h-5 mr-2" strokeWidth={2} />
          Notifications
        </Button>
      </div>

      {/* Stats Grid */}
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* City-wise Demand */}
        <Card className="glass-card p-6 border-accent/20">
          <h2 className="text-2xl font-bold text-foreground mb-6">City-wise Job Demand</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 5%, 25%)" />
              <XAxis dataKey="city" stroke="hsl(210, 10%, 96%)" />
              <YAxis stroke="hsl(210, 10%, 96%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsla(230, 40%, 15%, 0.95)',
                  border: '1px solid hsl(220, 5%, 25%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 10%, 96%)',
                }}
              />
              <Bar dataKey="jobs" fill="hsl(185, 80%, 60%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Skill Distribution */}
        <Card className="glass-card p-6 border-accent/20">
          <h2 className="text-2xl font-bold text-foreground mb-6">Skill Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={skillData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {skillData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsla(230, 40%, 15%, 0.95)',
                  border: '1px solid hsl(220, 5%, 25%)',
                  borderRadius: '8px',
                  color: 'hsl(210, 10%, 96%)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="glass-card border-accent/20">
        <div className="p-6 border-b border-border/50">
          <h2 className="text-2xl font-bold text-foreground">Recent Activity</h2>
        </div>
        <div className="p-6 space-y-4">
          {[
            { user: 'Sarah Johnson', action: 'completed project', time: '2 hours ago' },
            { user: 'Mike Chen', action: 'joined platform', time: '4 hours ago' },
            { user: 'Emma Davis', action: 'posted new job', time: '6 hours ago' },
            { user: 'Alex Rivera', action: 'received payment', time: '8 hours ago' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
              <div>
                <p className="text-foreground font-medium">{activity.user}</p>
                <p className="text-muted-foreground text-sm">{activity.action}</p>
              </div>
              <span className="text-muted-foreground text-sm">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
