import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '../components/layout/AppShell';
import { ClientDashboardHome } from '../components/client/ClientDashboardHome';
import { PostJob } from '../components/client/Postjob';
import { Projects } from '../components/client/Projects';
import { Payments } from '../components/client/Payments';
import { Chat } from '../components/shared/Chat';
import { Profile } from '../components/shared/Profile';
import { LayoutDashboardIcon, BriefcaseIcon, FolderOpenIcon, CreditCardIcon, MessageSquareIcon, UserIcon } from 'lucide-react';

const sidebarItems = [
  { icon: LayoutDashboardIcon, label: 'Dashboard', path: '/client/dashboard' },
  { icon: BriefcaseIcon, label: 'Post Job', path: '/client/post-job' },
  { icon: FolderOpenIcon, label: 'Projects', path: '/client/projects' },
  { icon: CreditCardIcon, label: 'Payments', path: '/client/payments' },
  { icon: MessageSquareIcon, label: 'Chat', path: '/client/chat' },
  { icon: UserIcon, label: 'Profile', path: '/client/profile' },
];

export function ClientDashboard() {
  return (
    <AppShell sidebarItems={sidebarItems} userRole="client">
      <Routes>
        <Route path="dashboard" element={<ClientDashboardHome />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="projects" element={<Projects />} />
        <Route path="payments" element={<Payments />} />
        <Route path="chat" element={<Chat />} />
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/client/dashboard" replace />} />
      </Routes>
    </AppShell>
  );
}
