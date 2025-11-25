import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { DollarSign, CreditCard, Banknote, TrendingUp } from 'lucide-react';

export function DailySummary() {
    const getSalesByDate = useAppStore((state) => state.getSalesByDate);
    const sales = getSalesByDate(new Date());

    const totalCash = sales
        .filter((s) => s.paymentMethod === 'CASH')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const totalYape = sales
        .filter((s) => s.paymentMethod === 'YAPE')
        .reduce((acc, curr) => acc + curr.amount, 0);

    const totalGeneral = totalCash + totalYape;
    const totalCount = sales.length;

    return (
        <div className="space-y-4 w-full max-w-md mx-auto">
            <Card className="bg-white shadow-md">
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg text-gray-700 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        Resumen del Día
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">

                    {/* Total General */}
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex justify-between items-center">
                        <div>
                            <p className="text-sm text-blue-600 font-medium">Total General</p>
                            <p className="text-3xl font-bold text-blue-900">S/ {totalGeneral.toFixed(2)}</p>
                        </div>
                        <div className="bg-blue-200 p-2 rounded-full text-blue-700">
                            <DollarSign className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Cash Total */}
                        <div className="bg-green-50 p-3 rounded-xl border border-green-100">
                            <div className="flex items-center gap-2 mb-2">
                                <Banknote className="w-4 h-4 text-green-600" />
                                <p className="text-xs text-green-700 font-medium">Efectivo</p>
                            </div>
                            <p className="text-xl font-bold text-green-900">S/ {totalCash.toFixed(2)}</p>
                        </div>

                        {/* Yape Total */}
                        <div className="bg-purple-50 p-3 rounded-xl border border-purple-100">
                            <div className="flex items-center gap-2 mb-2">
                                <CreditCard className="w-4 h-4 text-purple-600" />
                                <p className="text-xs text-purple-700 font-medium">Yape</p>
                            </div>
                            <p className="text-xl font-bold text-purple-900">S/ {totalYape.toFixed(2)}</p>
                        </div>
                    </div>

                    <div className="text-center text-sm text-gray-500 pt-2 border-t">
                        {totalCount} ventas registradas hoy
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
