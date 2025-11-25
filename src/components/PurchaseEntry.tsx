import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { ShoppingCart, Save } from 'lucide-react';
import { Purchase } from '../types/types';

export function PurchaseEntry() {
    const addPurchase = useAppStore((state) => state.addPurchase);

    const [amount, setAmount] = useState('');
    const [detail, setDetail] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleSave = () => {
        if (!amount || parseFloat(amount) <= 0 || !detail) return;

        const newPurchase: Purchase = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            detail,
            amount: parseFloat(amount),
        };

        addPurchase(newPurchase);

        // Reset form
        setAmount('');
        setDetail('');
        setSuccessMessage('¡Compra registrada con éxito!');

        setTimeout(() => setSuccessMessage(''), 3000);
    };

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="bg-orange-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <ShoppingCart className="w-6 h-6" />
                    Registrar Compra
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 mt-6">

                <Input
                    label="Detalle de la compra"
                    placeholder="Ej. Cajas de Cerveza"
                    value={detail}
                    onChange={(e) => setDetail(e.target.value)}
                />

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Monto Total</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-gray-500 text-lg">S/</span>
                        <input
                            type="number"
                            inputMode="decimal"
                            className="w-full pl-10 pr-4 py-2 text-2xl font-bold border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:outline-none"
                            placeholder="0.00"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>
                </div>

                <Button
                    onClick={handleSave}
                    className="w-full h-12 text-lg bg-orange-600 hover:bg-orange-700"
                    disabled={!amount || !detail}
                >
                    <Save className="w-5 h-5 mr-2" />
                    Guardar Compra
                </Button>

                {successMessage && (
                    <div className="p-3 bg-green-100 text-green-700 rounded-md text-center font-medium animate-in fade-in slide-in-from-bottom-2">
                        {successMessage}
                    </div>
                )}

            </CardContent>
        </Card>
    );
}
