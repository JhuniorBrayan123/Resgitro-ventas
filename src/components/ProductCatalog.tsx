import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Tag, Trash2, Edit2, Save, X } from 'lucide-react';
import { CatalogProduct } from '../types/types';

export function ProductCatalog() {
    const { catalogProducts, addCatalogProduct, updateCatalogProduct, deleteCatalogProduct } = useAppStore();

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [editingId, setEditingId] = useState<string | null>(null);

    const handleAdd = async () => {
        if (!name || !price) return;

        await addCatalogProduct({
            id: crypto.randomUUID(),
            name,
            price: parseFloat(price)
        });

        setName('');
        setPrice('');
    };

    const handleUpdate = async (id: string) => {
        if (!name || !price) return;

        await updateCatalogProduct({
            id,
            name,
            price: parseFloat(price)
        });

        setEditingId(null);
        setName('');
        setPrice('');
    };

    const startEdit = (product: CatalogProduct) => {
        setEditingId(product.id);
        setName(product.name);
        setPrice(product.price.toString());
    };

    const cancelEdit = () => {
        setEditingId(null);
        setName('');
        setPrice('');
    };

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg mt-6">
            <CardHeader className="bg-emerald-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Tag className="w-6 h-6" />
                    Catálogo de Precios
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 mt-6">

                {/* Add/Edit Form */}
                <div className="bg-gray-50 p-4 rounded-lg space-y-4 border border-gray-200">
                    <h3 className="font-medium text-gray-700">
                        {editingId ? 'Editar Producto' : 'Nuevo Producto'}
                    </h3>
                    <Input
                        label="Nombre"
                        placeholder="Ej. Cerveza Pilsen"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                        label="Precio"
                        type="number"
                        inputMode="decimal"
                        placeholder="0.00"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                    <div className="flex gap-2">
                        {editingId ? (
                            <>
                                <Button onClick={() => handleUpdate(editingId)} className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                                    <Save className="w-4 h-4 mr-2" /> Guardar
                                </Button>
                                <Button onClick={cancelEdit} className="flex-1 bg-gray-500 hover:bg-gray-600">
                                    <X className="w-4 h-4 mr-2" /> Cancelar
                                </Button>
                            </>
                        ) : (
                            <Button onClick={handleAdd} className="w-full bg-emerald-600 hover:bg-emerald-700">
                                <Tag className="w-4 h-4 mr-2" /> Agregar al Catálogo
                            </Button>
                        )}
                    </div>
                </div>

                {/* Product List */}
                <div className="space-y-2">
                    <h3 className="font-medium text-gray-700">Lista de Productos</h3>
                    <div className="border rounded-md divide-y max-h-[300px] overflow-y-auto">
                        {catalogProducts.length === 0 ? (
                            <p className="text-center text-gray-500 py-4">No hay productos registrados.</p>
                        ) : (
                            catalogProducts.map((product) => (
                                <div key={product.id} className="p-3 flex justify-between items-center bg-white hover:bg-gray-50">
                                    <div>
                                        <div className="font-medium text-gray-900">{product.name}</div>
                                        <div className="text-sm text-gray-500">S/ {product.price.toFixed(2)}</div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => startEdit(product)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteCatalogProduct(product.id)}
                                            className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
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
