import Link from 'next/link';
import {
    Home,
    Package,
    ShoppingCart,
    Users,
    Settings
} from 'lucide-react';

const navItems = [
    { href: '/admin', icon: <Home />, label: 'Дашборд' },
    { href: '/admin/products', icon: <Package />, label: 'Товари' },
    { href: '/admin/orders', icon: <ShoppingCart />, label: 'Замовлення' },
    { href: '/admin/users', icon: <Users />, label: 'Користувачі' },
    { href: '/admin/settings', icon: <Settings />, label: 'Налаштування' },
];

export function AdminSidebar() {
    return (
        <aside className="w-64 bg-white border-r min-h-screen p-4">
            <h2 className="text-xl font-bold mb-6 px-4">Адмін-панель</h2>
            <nav>
                <ul className="space-y-2">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
}