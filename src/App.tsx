import React, { useEffect, useState } from 'react';
import { SalesEntry } from './components/SalesEntry';
import { ProductCatalog } from './components/ProductCatalog';
import { DailyClosures } from './components/DailyClosures';
import { useAppStore } from './store/useAppStore';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from './firebase';
import { Sale, CatalogProduct, DailyClosure } from './types/types';
import { Button } from './components/ui/Button';
import { Store, ShoppingCart, DollarSign } from 'lucide-react';

function App() {
    const { setSales, setCatalogProducts, setDailyClosures } = useAppStore();
    const [view, setView] = useState<'SALES' | 'CATALOG' | 'CLOSURES'>('SALES');

    useEffect(() => {
        // Listen for Sales
        const qSales = query(collection(db, "sales"), orderBy("timestamp", "desc"));
        const unsubscribeSales = onSnapshot(qSales, (snapshot) => {
            const salesData: Sale[] = [];
            snapshot.forEach((doc) => {
                salesData.push({ ...doc.data(), id: doc.id } as Sale);
            });
            setSales(salesData);
        });

        // Listen for Products
        const qProducts = query(collection(db, "products"), orderBy("name", "asc"));
        const unsubscribeProducts = onSnapshot(qProducts, (snapshot) => {
            const productsData: CatalogProduct[] = [];
            snapshot.forEach((doc) => {
                productsData.push({ ...doc.data(), id: doc.id } as CatalogProduct);
            });
            setCatalogProducts(productsData);
        });

        // Listen for Daily Closures
        const qClosures = query(collection(db, "closures"), orderBy("timestamp", "desc"));
        const unsubscribeClosures = onSnapshot(qClosures, (snapshot) => {
            const closuresData: DailyClosure[] = [];
            snapshot.forEach((doc) => {
                closuresData.push({ ...doc.data(), id: doc.id } as DailyClosure);
            });
            setDailyClosures(closuresData);
        });

        return () => {
            unsubscribeSales();
            unsubscribeProducts();
            unsubscribeClosures();
        };
    }, [setSales, setCatalogProducts, setDailyClosures]);

    return (
        <div className="min-h-screen bg-gray-100 p-4">
            <div className="max-w-md mx-auto mb-6 flex gap-2">
                <Button
                    onClick={() => setView('SALES')}
                    className={`flex-1 ${view === 'SALES' ? 'bg-blue-600' : 'bg-gray-400'}`}
                >
                    <ShoppingCart className="w-4 h-4 mr-2" /> Ventas
                </Button>
                <Button
                    onClick={() => setView('CATALOG')}
                    className={`flex-1 ${view === 'CATALOG' ? 'bg-emerald-600' : 'bg-gray-400'}`}
                >
                    <Store className="w-4 h-4 mr-2" /> Catálogo
                </Button>
                <Button
                    onClick={() => setView('CLOSURES')}
                    className={`flex-1 ${view === 'CLOSURES' ? 'bg-green-600' : 'bg-gray-400'}`}
                >
                    <DollarSign className="w-4 h-4 mr-2" /> Caja
                </Button>
            </div>

            {view === 'SALES' && <SalesEntry />}
            {view === 'CATALOG' && <ProductCatalog />}
            {view === 'CLOSURES' && <DailyClosures />}
        </div>
    );
}

export default App;
