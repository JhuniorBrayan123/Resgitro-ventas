import { create } from 'zustand';
import { Sale, Purchase, CatalogProduct, DailyClosure } from '../types/types';
import { db } from '../firebase';
import { collection, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';

interface AppState {
    sales: Sale[];
    purchases: Purchase[];
    catalogProducts: CatalogProduct[];
    dailyClosures: DailyClosure[];

    addSale: (sale: Sale) => Promise<void>;
    deleteSale: (id: string) => Promise<void>;
    setSales: (sales: Sale[]) => void;

    addPurchase: (purchase: Purchase) => void;

    addCatalogProduct: (product: CatalogProduct) => Promise<void>;
    updateCatalogProduct: (product: CatalogProduct) => Promise<void>;
    deleteCatalogProduct: (id: string) => Promise<void>;
    setCatalogProducts: (products: CatalogProduct[]) => void;

    addDailyClosure: (closure: DailyClosure) => Promise<void>;
    setDailyClosures: (closures: DailyClosure[]) => void;

    getSalesByDate: (date: Date) => Sale[];
    getPurchasesByDate: (date: Date) => Purchase[];
}

export const useAppStore = create<AppState>((set, get) => ({
    sales: [],
    purchases: [],
    catalogProducts: [],
    dailyClosures: [],

    addSale: async (sale) => {
        try {
            set((state) => ({ sales: [...state.sales, sale] }));
            await addDoc(collection(db, "sales"), sale);
        } catch (error) {
            console.error("Error adding sale: ", error);
        }
    },
    deleteSale: async (id) => {
        try {
            set((state) => ({ sales: state.sales.filter(s => s.id !== id) }));
            await deleteDoc(doc(db, "sales", id));
        } catch (error) {
            console.error("Error deleting sale: ", error);
        }
    },
    setSales: (sales) => set({ sales }),

    addPurchase: (purchase) => set((state) => ({ purchases: [...state.purchases, purchase] })),

    addCatalogProduct: async (product) => {
        try {
            set((state) => ({ catalogProducts: [...state.catalogProducts, product] }));
            await addDoc(collection(db, "products"), product);
        } catch (error) {
            console.error("Error adding product: ", error);
        }
    },
    updateCatalogProduct: async (product) => {
        try {
            set((state) => ({
                catalogProducts: state.catalogProducts.map(p => p.id === product.id ? product : p)
            }));
            const { id, ...data } = product;
            await updateDoc(doc(db, "products", id), data);
        } catch (error) {
            console.error("Error updating product: ", error);
        }
    },
    deleteCatalogProduct: async (id) => {
        try {
            set((state) => ({ catalogProducts: state.catalogProducts.filter(p => p.id !== id) }));
            await deleteDoc(doc(db, "products", id));
        } catch (error) {
            console.error("Error deleting product: ", error);
        }
    },
    setCatalogProducts: (products) => set({ catalogProducts: products }),

    addDailyClosure: async (closure) => {
        try {
            set((state) => ({ dailyClosures: [...state.dailyClosures, closure] }));
            await addDoc(collection(db, "closures"), closure);
        } catch (error) {
            console.error("Error adding daily closure: ", error);
        }
    },
    setDailyClosures: (closures) => set({ dailyClosures: closures }),

    getSalesByDate: (date) => {
        const startOfDay = new Date(date).setHours(0, 0, 0, 0);
        const endOfDay = new Date(date).setHours(23, 59, 59, 999);
        return get().sales.filter((s) => s.timestamp >= startOfDay && s.timestamp <= endOfDay);
    },
    getPurchasesByDate: (date) => {
        const startOfDay = new Date(date).setHours(0, 0, 0, 0);
        const endOfDay = new Date(date).setHours(23, 59, 59, 999);
        return get().purchases.filter((p) => p.timestamp >= startOfDay && p.timestamp <= endOfDay);
    },
}));
