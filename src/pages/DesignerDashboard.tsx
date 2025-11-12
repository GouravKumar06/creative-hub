import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { DesignerDashboardHome } from '../components/designer/DesignerDashboardHome';
import { NearbyJobs } from '../components/designer/Nearbyjobs';
import { ActiveJobs } from '../components/designer/Activejobs';
import { Payments } from '../components/designer/Payments';
import { Portfolio } from '../components/designer/Portfolio';
import { Chat } from '../components/shared/Chat';
import { Settings } from '../components/shared/Settings';
import { LayoutDashboardIcon, MapPinIcon, BriefcaseIcon, CreditCardIcon, ImageIcon, MessageSquareIcon, SettingsIcon } from 'lucide-react';

const sidebarItems = [
  { icon: LayoutDashboardIcon, label: 'Dashboard', path: '/designer/dashboard' },
  { icon: MapPinIcon, label: 'Nearby Jobs', path: '/designer/nearby-jobs' },
  { icon: BriefcaseIcon, label: 'Active Jobs', path: '/designer/active-jobs' },
  { icon: CreditCardIcon, label: 'Payments', path: '/designer/payments' },
  { icon: ImageIcon, label: 'Portfolio', path: '/designer/portfolio' },
  { icon: MessageSquareIcon, label: 'Chat', path: '/designer/chat' },
  { icon: SettingsIcon, label: 'Settings', path: '/designer/settings' },
];

export function DesignerDashboard() {
  return (
    <AppShell sidebarItems={sidebarItems} userRole="designer">
      <Routes>
        <Route path="dashboard" element={<DesignerDashboardHome />} />
        <Route path="nearby-jobs" element={<NearbyJobs />} />
        <Route path="active-jobs" element={<ActiveJobs />} />
        <Route path="payments" element={<Payments />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="chat" element={<Chat />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/designer/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
