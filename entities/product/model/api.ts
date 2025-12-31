import { apiClient } from '@/shared/lib/api-client';
import type { Product } from './types';

export const productApi = {
    async getAll(): Promise<Product[]> {
        const response = await apiClient.get('/products');
        return response.data;
    },


    async getById(id: string): Promise<Product> {
        const response = await apiClient.get(`/products/${id}`);
        return response.data;
    },


    async create(data: Omit<Product, 'id'>): Promise<Product> {
        const response = await apiClient.post('/products', data);
        return response.data;
    },


    async update(id: string, data: Partial<Product>): Promise<Product> {
        const response = await apiClient.put(`/products/${id}`, data);
        return response.data;
    },


    async delete(id: string): Promise<void> {
        await apiClient.delete(`/products/${id}`);
    },
};