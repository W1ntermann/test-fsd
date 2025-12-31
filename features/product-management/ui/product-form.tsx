'use client';

import { useState } from 'react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';

interface ProductFormProps {
    initialData?: any;
    onSubmit: (data: any) => void;
}

export function ProductForm({ initialData, onSubmit }: ProductFormProps) {
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        description: initialData?.description || '',
        price: initialData?.price || '',
        category: initialData?.category || '',
        image: initialData?.image || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
            <Input
                label="Назва товару"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
            />

            <Textarea
                label="Опис"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
            />

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Ціна"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                />

                <Input
                    label="Категорія"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    required
                />
            </div>

            <Input
                label="URL зображення"
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />

            <Button type="submit">
                {initialData ? 'Оновити товар' : 'Створити товар'}
            </Button>
        </form>
    );
}