import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { CheckCircleIcon, XCircleIcon, SearchIcon } from 'lucide-react';

export function Users() {
  const users = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Designer', status: 'active', joined: '2024-01-15', projects: 12 },
    { id: 2, name: 'Mike Chen', email: 'mike@example.com', role: 'Developer', status: 'active', joined: '2024-01-18', projects: 8 },
    { id: 3, name: 'Emma Davis', email: 'emma@example.com', role: 'Client', status: 'active', joined: '2024-01-20', projects: 5 },
    { id: 4, name: 'Alex Rivera', email: 'alex@example.com', role: 'Designer', status: 'pending', joined: '2024-01-25', projects: 0 },
    { id: 5, name: 'Jordan Lee', email: 'jordan@example.com', role: 'Developer', status: 'pending', joined: '2024-01-28', projects: 0 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-foreground mb-2">User Management</h1>
        <p className="text-muted-foreground">Manage platform users and approve new registrations.</p>
      </div>

      {/* Filters */}
      <Card className="glass-card p-6 border-accent/20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={2} />
            <Input
              placeholder="SearchIcon users..."
              className="pl-10 bg-muted/50 border-border text-foreground"
            />
          </div>
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="client">Client</SelectItem>
              <SelectItem value="designer">Designer</SelectItem>
              <SelectItem value="developer">Developer</SelectItem>
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="bg-muted/50 border-border text-foreground">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Users Table */}
      <Card className="glass-card border-accent/20">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left p-4 text-muted-foreground font-medium">Name</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Email</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Role</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Joined</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Projects</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                  <td className="p-4 text-foreground font-medium">{user.name}</td>
                  <td className="p-4 text-foreground">{user.email}</td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{user.joined}</td>
                  <td className="p-4 text-foreground">{user.projects}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      {user.status === 'pending' ? (
                        <>
                          <Button size="sm" className="bg-success text-success-foreground hover:bg-success/90">
                            <CheckCircleIcon className="w-4 h-4" strokeWidth={2} />
                          </Button>
                          <Button size="sm" className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                            <XCircleIcon className="w-4 h-4" strokeWidth={2} />
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          View
                        </Button>
                      )}
                    </div>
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
