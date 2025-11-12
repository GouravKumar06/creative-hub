import { ReactNode, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../ui/button';
import { MenuIcon, XIcon, LogOutIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarItem {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  path: string;
}

interface AppShellProps {
  children: ReactNode;
  sidebarItems: SidebarItem[];
  userRole: string;
}

export function AppShell({ children, sidebarItems, userRole }: AppShellProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 glass-navbar">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-1 flex items-center justify-center">
              <span className="text-primary-foreground font-bold">C</span>
            </div>
            <span className="text-xl font-bold text-foreground">CreativeHub</span>
          </div>
          <Button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            size="icon"
          >
            {sidebarOpen ? <XIcon className="w-5 h-5" strokeWidth={2} /> : <MenuIcon className="w-5 h-5" strokeWidth={2} />}
          </Button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-64 glass-card border-r border-border/50 z-40 transition-transform duration-300',
          'lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="p-6 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-1 flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">C</span>
            </div>
            <div>
              <span className="text-xl font-bold text-foreground block">CreativeHub</span>
              <span className="text-xs text-accent capitalize">{userRole}</span>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setSidebarOpen(false);
                }}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                  'hover:bg-primary/10 hover:text-primary',
                  isActive
                    ? 'bg-primary/20 text-primary border border-primary/30'
                    : 'text-muted-foreground'
                )}
              >
                <Icon className="w-5 h-5" strokeWidth={2} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border/50">
          <Button
            onClick={handleLogout}
            className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            <LogOutIcon className="w-5 h-5 mr-2" strokeWidth={2} />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen pt-20 lg:pt-0">
        <div className="p-8">
          {children}
        </div>
      </main>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-background/80 backdrop-blur-sm z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
