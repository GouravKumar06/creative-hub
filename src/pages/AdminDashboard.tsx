import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { AdminDashboardHome } from '../components/admin/AdminDashboardHome';
import { Users } from '../components/admin/User';
import { Projects } from '../components/admin/Projects';
import { Transactions } from '../components/admin/Transactions';
import { Commissions } from '../components/admin/Commisions';
import { Analytics } from '../components/admin/Analytics';
import { Reports } from '../components/admin/Reports';
import { LayoutDashboardIcon, UsersIcon, FolderOpenIcon, CreditCardIcon, PercentIcon, BarChart3Icon, FileTextIcon } from 'lucide-react';

const sidebarItems = [
  { icon: LayoutDashboardIcon, label: 'Dashboard', path: '/admin/dashboard' },
  { icon: UsersIcon, label: 'Users', path: '/admin/users' },
  { icon: FolderOpenIcon, label: 'Projects', path: '/admin/projects' },
  { icon: CreditCardIcon, label: 'Transactions', path: '/admin/transactions' },
  { icon: PercentIcon, label: 'Commissions', path: '/admin/commissions' },
  { icon: BarChart3Icon, label: 'Analytics', path: '/admin/analytics' },
  { icon: FileTextIcon, label: 'Reports', path: '/admin/reports' },
];

export function AdminDashboard() {
  return (
    <AppShell sidebarItems={sidebarItems} userRole="admin">
      <Routes>
        <Route path="dashboard" element={<AdminDashboardHome />} />
        <Route path="users" element={<Users />} />
        <Route path="projects" element={<Projects />} />
        <Route path="transactions" element={<Transactions />} />
        <Route path="commissions" element={<Commissions />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
