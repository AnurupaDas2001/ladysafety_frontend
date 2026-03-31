export default function SuperAdminDashboard() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="p-6 bg-white rounded shadow">👥 Users</div>
      <div className="p-6 bg-white rounded shadow">🛡 Admins</div>
      <div className="p-6 bg-white rounded shadow">📊 Analytics</div>
    </div>
  );
}