import AdminDashboard from '../../components/admin/AdminDashboard';

export const metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function AdminPage() {
  return (
    <main className="tc min-h-screen bg-[#F7FAFA] px-4 py-8 sm:px-6">
      <AdminDashboard />
    </main>
  );
}
