export interface Item {
    id?: number;
    name: string;
    category: string;
    price: number;
    manufactureDate?: string; // or Date, but string is safer for JSON
    expiryDate?: string;
}
