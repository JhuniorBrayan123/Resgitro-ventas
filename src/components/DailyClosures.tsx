import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { DollarSign, Calendar, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { DailyClosure } from '../types/types';

export function DailyClosures() {
    const { dailyClosures, sales, addDailyClosure } = useAppStore();
    const [loading, setLoading] = useState(false);

    const closedDates = new Set(dailyClosures.map(c => c.date));

    const handleCloseCash = async () => {
        const today = format(new Date(), 'yyyy-MM-dd');

        // Check if already closed
        if (closedDates.has(today)) {
            alert('La caja de hoy ya fue cerrada.');
            return;
        }

        setLoading(true);

        // Get today's sales
        const startOfDay = new Date(today + 'T00:00:00').getTime();
        const endOfDay = new Date(today + 'T23:59:59').getTime();
        const todaySales = sales.filter(s => s.timestamp >= startOfDay && s.timestamp <= endOfDay);

        // Calculate totals
        const totalSales = todaySales.reduce((sum, sale) => sum + sale.amount, 0);
        const totalCash = todaySales
            .filter(s => s.paymentMethod === 'CASH')
            .reduce((sum, sale) => sum + sale.amount, 0);
        const totalYape = todaySales
            .filter(s => s.paymentMethod === 'YAPE')
            .reduce((sum, sale) => sum + sale.amount, 0);

        // Calculate total discount
        const totalDiscount = todaySales.reduce((sum, sale) => {
            if (sale.products) {
                return sum + sale.products.reduce((pSum, p) => pSum + (p.discount || 0), 0);
            }
            return sum;
        }, 0);

        const closure: DailyClosure = {
            id: crypto.randomUUID(),
            date: today,
            totalSales,
            totalDiscount,
            totalCash,
            totalYape,
            salesCount: todaySales.length,
            timestamp: Date.now(),
        };

        await addDailyClosure(closure);
        setLoading(false);
        alert('Caja cerrada exitosamente');
    };

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="bg-green-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <DollarSign className="w-6 h-6" />
                    Cierres de Caja
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 mt-6">

                {/* Close Today Button */}
                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h3 className="font-medium text-green-900 mb-3">Cierre del Día</h3>
                    <Button
                        onClick={handleCloseCash}
                        disabled={loading || closedDates.has(format(new Date(), 'yyyy-MM-dd'))}
                        className="w-full bg-green-600 hover:bg-green-700"
                    >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        {closedDates.has(format(new Date(), 'yyyy-MM-dd'))
                            ? 'Caja Ya Cerrada Hoy'
                            : 'Cerrar Caja de Hoy'}
                    </Button>
                </div>

                {/* Closures History */}
                <div className="space-y-2">
                    <h3 className="font-medium text-gray-700">Historial de Cierres</h3>
                    <div className="border rounded-md divide-y max-h-[400px] overflow-y-auto">
                        {dailyClosures.length === 0 ? (
                            <p className="text-center text-gray-500 py-8">
                                No hay cierres registrados.
                            </p>
                        ) : (
                            dailyClosures
                                .sort((a, b) => b.timestamp - a.timestamp)
                                .map((closure) => (
                                    <div key={closure.id} className="p-4 bg-white hover:bg-gray-50">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-gray-500" />
                                                <span className="font-medium text-gray-900">
                                                    {format(new Date(closure.date), 'dd/MM/yyyy', { locale: es })}
                                                </span>
                                            </div>
                                            <span className="text-xs text-gray-500">
                                                {closure.salesCount} {closure.salesCount === 1 ? 'venta' : 'ventas'}
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                                            <div className="bg-blue-50 p-2 rounded">
                                                <div className="text-xs text-blue-600">Total Ventas</div>
                                                <div className="font-bold text-blue-900">
                                                    S/ {closure.totalSales.toFixed(2)}
                                                </div>
                                            </div>
                                            <div className="bg-orange-50 p-2 rounded">
                                                <div className="text-xs text-orange-600">Descuentos</div>
                                                <div className="font-bold text-orange-900">
                                                    S/ {closure.totalDiscount.toFixed(2)}
                                                </div>
                                            </div>
                                            <div className="bg-green-50 p-2 rounded">
                                                <div className="text-xs text-green-600">Efectivo</div>
                                                <div className="font-bold text-green-900">
                                                    S/ {closure.totalCash.toFixed(2)}
                                                </div>
                                            </div>
                                            <div className="bg-purple-50 p-2 rounded">
                                                <div className="text-xs text-purple-600">Yape</div>
                                                <div className="font-bold text-purple-900">
                                                    S/ {closure.totalYape.toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                        )}
                    </div>
                </div>

            </CardContent>
        </Card>
    );
}
