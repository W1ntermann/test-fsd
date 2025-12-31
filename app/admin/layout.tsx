import {AdminSidebar} from "@/widgets/admin-sidebar/ui/admin-sidebar";
import { AuthGuard } from '@/features/auth/ui/auth-guard';

export default function AdminLayout({
                                        children,
                                    }: {
    children: React.ReactNode;
}) {
    return (
        <AuthGuard role="admin">
            <div className="flex min-h-screen">
                <AdminSidebar />
                <main className="flex-1 p-6 bg-gray-50">
                    {children}
                </main>
            </div>
        </AuthGuard>
    );
}