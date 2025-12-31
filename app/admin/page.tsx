import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
    const stats = [
        { title: 'Загальний дохід', value: '$25,340', icon: <DollarSign /> },
        { title: 'Замовлення', value: '1,235', icon: <ShoppingCart /> },
        { title: 'Товари', value: '567', icon: <Package /> },
        { title: 'Користувачі', value: '3,456', icon: <Users /> },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">Дашборд</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            {stat.icon}
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Останні замовлення</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {/* Тут можна вставити таблицю замовлень */}
                        <p className="text-gray-500">Список замовлень...</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Популярні товари</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {/* Тут можна вставити список товарів */}
                        <p className="text-gray-500">Список товарів...</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}