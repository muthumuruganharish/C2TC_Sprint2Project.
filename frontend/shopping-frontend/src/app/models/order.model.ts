import { Item } from './item.model';

export interface OrderItem {
    id?: number;
    itemId?: number; // Optional, used for some views
    quantity: number;
    item?: Item | { id: number }; // Allow full Item or just ID wrapper
}

export interface OrderDTO {
    id?: number;
    orderItems: OrderItem[];
    totalAmount?: number;
    orderDate?: string;
    status?: string;
}
