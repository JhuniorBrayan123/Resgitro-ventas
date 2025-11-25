import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Calendar, Trash2 } from 'lucide-react';

export function History() {
    const { getSalesByDate, deleteSale } = useAppStore();
    const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

    const sales = getSalesByDate(new Date(selectedDate + 'T12:00:00')); // Ensure correct day despite timezone

    const totalDay = sales.reduce((acc, curr) => acc + curr.amount, 0);

    const handleDelete = async (id: string) => {
        if (confirm('¿Estás seguro de eliminar esta venta?')) {
            await deleteSale(id);
        }
    };

    return (
        <div className="space-y-4 w-full max-w-md mx-auto">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        Historial de Ventas
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">

                    <div className="flex items-center gap-2">
                        <Input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="flex-1"
                        />
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg flex justify-between items-center border border-gray-200">
                        <span className="text-sm font-medium text-gray-600">Total del día:</span>
                        <span className="text-lg font-bold text-blue-700">S/ {totalDay.toFixed(2)}</span>
                    </div>

                    <div className="space-y-2 max-h-[400px] overflow-y-auto">
                        {sales.length === 0 ? (
                            <p className="text-center text-gray-500 py-8">No hay ventas registradas en esta fecha.</p>
                        ) : (
                            sales.map((sale) => (
                                <div key={sale.id} className="p-3 bg-white border border-gray-100 rounded-lg shadow-sm space-y-2">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            {sale.products && sale.products.length > 0 ? (
                                                <div className="space-y-1">
                                                    {sale.products.map((prod, idx) => (
                                                        <div key={idx} className="text-sm">
                                                            <span className="font-medium text-gray-900">{prod.name}</span>
                                                            <span className="text-gray-500 ml-2">
                                                                ({prod.quantity} x S/ {prod.price.toFixed(2)})
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <p className="font-medium text-gray-900">{sale.productName}</p>
                                            )}
                                            <p className="text-xs text-gray-500 mt-1">
                                                {format(sale.timestamp, 'h:mm a', { locale: es })} • {sale.paymentMethod === 'CASH' ? 'Efectivo' : 'Yape'}
                                            </p>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className="font-bold text-gray-900 ml-4">S/ {sale.amount.toFixed(2)}</span>
                                            <button
                                                onClick={() => handleDelete(sale.id)}
                                                className="text-red-500 hover:text-red-700 p-1"
                                                title="Eliminar venta"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                </CardContent>
            </Card>
        </div>
    );
}
