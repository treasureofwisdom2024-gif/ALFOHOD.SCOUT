import AdminDashboard from "@/components/Admin/Dashboard";
export default function AdminPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* استدعاء لوحة التحكم اللي صممناها قبل كدة */}
      <AdminDashboard />
    </div>
  );
}
