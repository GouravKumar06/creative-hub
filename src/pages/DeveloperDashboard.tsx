import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { DeveloperDashboardHome } from '../components/developer/DeveloperDashboardHome';
import { NearbyJobs } from '../components/developer/Nearbyjobs';
import { ActiveJobs } from '../components/developer/Activejobs';
import { Payments } from '../components/developer/Payments';
import { Portfolio } from '../components/developer/Portfolio';
import { Chat } from '../components/shared/Chat';
import { Settings } from '../components/shared/Settings';
import { LayoutDashboardIcon, MapPinIcon, BriefcaseIcon, CreditCardIcon, CodeIcon, MessageSquareIcon, SettingsIcon } from 'lucide-react';

const sidebarItems = [
  { icon: LayoutDashboardIcon, label: 'Dashboard', path: '/developer/dashboard' },
  { icon: MapPinIcon, label: 'Nearby Jobs', path: '/developer/nearby-jobs' },
  { icon: BriefcaseIcon, label: 'Active Jobs', path: '/developer/active-jobs' },
  { icon: CreditCardIcon, label: 'Payments', path: '/developer/payments' },
  { icon: CodeIcon, label: 'Portfolio', path: '/developer/portfolio' },
  { icon: MessageSquareIcon, label: 'Chat', path: '/developer/chat' },
  { icon: SettingsIcon, label: 'Settings', path: '/developer/settings' },
];

export function DeveloperDashboard() {
  return (
    <AppShell sidebarItems={sidebarItems} userRole="developer">
      <Routes>
        <Route path="dashboard" element={<DeveloperDashboardHome />} />
        <Route path="nearby-jobs" element={<NearbyJobs />} />
        <Route path="active-jobs" element={<ActiveJobs />} />
        <Route path="payments" element={<Payments />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="chat" element={<Chat />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/developer/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
