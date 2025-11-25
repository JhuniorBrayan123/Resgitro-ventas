export interface ProductItem {
    name: string;
    price: number;
    quantity: number;
    discount?: number; // Descuento aplicado (monto)
}

export interface Sale {
    id: string;
    timestamp: number;
    productName?: string; // Kept for backward compatibility
    products?: ProductItem[];
    amount: number;
    paymentMethod: 'CASH' | 'YAPE';
    yapeReference?: string; // Referencia de pago Yape
}

export interface Purchase {
    id: string;
    timestamp: number;
    detail: string;
    amount: number;
}

export interface CatalogProduct {
    id: string;
    name: string;
    price: number;
}

export interface DailyClosure {
    id: string;
    date: string; // YYYY-MM-DD
    totalSales: number;
    totalDiscount: number;
    totalCash: number;
    totalYape: number;
    salesCount: number;
    timestamp: number;
}

export interface DailyTotal {
    date: string; // YYYY-MM-DD
    totalCash: number;
    totalYape: number;
    totalSales: number;
    totalPurchases: number;
}
