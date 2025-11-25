import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Calculator, Save, Banknote, CreditCard } from 'lucide-react';
import { Sale, ProductItem } from '../types/types';

export function SalesEntry() {
    const { addSale, catalogProducts } = useAppStore();

    const [currentProducts, setCurrentProducts] = useState<ProductItem[]>([]);

    // Form state
    const [productName, setProductName] = useState('');
    const [productPrice, setProductPrice] = useState('');
    const [productQuantity, setProductQuantity] = useState('1');
    const [productDiscount, setProductDiscount] = useState('');
    const [showCatalog, setShowCatalog] = useState(false);

    const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'YAPE'>('CASH');
    const [amountReceived, setAmountReceived] = useState('');
    const [yapeReference, setYapeReference] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    // Calculate totals
    const subtotal = currentProducts.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalDiscount = currentProducts.reduce((sum, item) => sum + (item.discount || 0), 0);
    const total = subtotal - totalDiscount;
    const received = parseFloat(amountReceived) || 0;
    const change = received - total;

    const handleSelectProduct = (product: { name: string; price: number }) => {
        setProductName(product.name);
        setProductPrice(product.price.toString());
        setShowCatalog(false);
    };

    const handleAddProduct = () => {
        if (!productPrice) return;

        const price = parseFloat(productPrice);
        const quantity = parseInt(productQuantity);
        const discount = parseFloat(productDiscount) || 0;

        if (price <= 0 || quantity <= 0) return;

        // Name is optional, default to "Item" if empty
        const finalName = productName.trim() || "Item";

        setCurrentProducts([...currentProducts, {
            name: finalName,
            price,
            quantity,
            discount
        }]);

        setProductName('');
        setProductPrice('');
        setProductQuantity('1');
        setProductDiscount('');
    };

    const handleRemoveProduct = (index: number) => {
        setCurrentProducts(currentProducts.filter((_, i) => i !== index));
    };

    const handleSave = async () => {
        if (currentProducts.length === 0) return;

        const newSale: Sale = {
            id: crypto.randomUUID(),
            timestamp: Date.now(),
            products: currentProducts,
            amount: total,
            paymentMethod,
            yapeReference: paymentMethod === 'YAPE' ? yapeReference : undefined,
        };

        await addSale(newSale);

        // Reset form
        setCurrentProducts([]);
        setAmountReceived('');
        setYapeReference('');
        setSuccessMessage('¡Venta guardada con éxito!');

        setTimeout(() => setSuccessMessage(''), 3000);
    };

    // Filter catalog based on input
    const filteredCatalog = catalogProducts.filter(p =>
        p.name.toLowerCase().includes(productName.toLowerCase())
    );

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader className="bg-blue-600 text-white rounded-t-xl">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Calculator className="w-6 h-6" />
                    Registrar Venta
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 mt-6">

                {/* Add Product Section */}
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg border border-gray-200 relative">
                    <h3 className="font-medium text-gray-700">Agregar Producto</h3>

                    <div className="relative">
                        <Input
                            label="Nombre del Producto (Opcional)"
                            placeholder="Ej. Ron Cartavio"
                            value={productName}
                            onChange={(e) => {
                                setProductName(e.target.value);
                                setShowCatalog(true);
                            }}
                            onFocus={() => setShowCatalog(true)}
                        />
                        {/* Autocomplete Dropdown */}
                        {showCatalog && (productName || filteredCatalog.length > 0) && (
                            <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-40 overflow-y-auto mt-1">
                                {filteredCatalog.map(product => (
                                    <button
                                        key={product.id}
                                        className="w-full text-left p-2 hover:bg-blue-50 flex justify-between"
                                        onClick={() => handleSelectProduct(product)}
                                    >
                                        <span>{product.name}</span>
                                        <span className="text-gray-500">S/ {product.price.toFixed(2)}</span>
                                    </button>
                                ))}
                                {filteredCatalog.length === 0 && productName && (
                                    <div className="p-2 text-gray-500 text-sm">No encontrado en catálogo</div>
                                )}
                            </div>
                        )}
                        {/* Overlay to close catalog when clicking outside */}
                        {showCatalog && (
                            <div className="fixed inset-0 z-0" onClick={() => setShowCatalog(false)} />
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Precio Unit."
                            type="number"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={productPrice}
                            onChange={(e) => setProductPrice(e.target.value)}
                        />
                        <Input
                            label="Cantidad"
                            type="number"
                            inputMode="numeric"
                            placeholder="1"
                            value={productQuantity}
                            onChange={(e) => setProductQuantity(e.target.value)}
                        />
                    </div>

                    <Input
                        label="Descuento (S/)"
                        type="number"
                        inputMode="decimal"
                        placeholder="0.00"
                        value={productDiscount}
                        onChange={(e) => setProductDiscount(e.target.value)}
                    />

                    <Button
                        onClick={handleAddProduct}
                        className="w-full bg-slate-700 hover:bg-slate-800"
                        disabled={!productPrice}
                    >
                        Agregar a la Lista
                    </Button>
                </div>

                {/* Product List */}
                {currentProducts.length > 0 && (
                    <div className="space-y-2">
                        <h3 className="font-medium text-gray-700">Productos Agregados</h3>
                        <div className="border rounded-md divide-y">
                            {currentProducts.map((item, index) => (
                                <div key={index} className="p-3 bg-white">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="font-medium">{item.name}</div>
                                            <div className="text-sm text-gray-500">
                                                {item.quantity} x S/ {item.price.toFixed(2)}
                                                {item.discount && item.discount > 0 && (
                                                    <span className="text-red-600 ml-2">
                                                        (-S/ {item.discount.toFixed(2)})
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold">
                                                S/ {((item.price * item.quantity) - (item.discount || 0)).toFixed(2)}
                                            </span>
                                            <button
                                                onClick={() => handleRemoveProduct(index)}
                                                className="text-red-500 hover:text-red-700"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {totalDiscount > 0 && (
                            <div className="flex justify-between items-center p-2 bg-orange-50 rounded-md text-sm">
                                <span className="text-orange-700">Descuento Total:</span>
                                <span className="font-bold text-orange-700">-S/ {totalDiscount.toFixed(2)}</span>
                            </div>
                        )}

                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-md border border-blue-100">
                            <span className="font-bold text-blue-900">Total a Pagar</span>
                            <span className="text-xl font-bold text-blue-900">S/ {total.toFixed(2)}</span>
                        </div>
                    </div>
                )}

                {/* Payment Method */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => setPaymentMethod('CASH')}
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${paymentMethod === 'CASH'
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 hover:bg-gray-50'
                            }`}
                    >
                        <Banknote className="w-5 h-5" />
                        Efectivo
                    </button>
                    <button
                        onClick={() => setPaymentMethod('YAPE')}
                        className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${paymentMethod === 'YAPE'
                            ? 'border-purple-600 bg-purple-50 text-purple-700'
                            : 'border-gray-200 hover:bg-gray-50'
                            }`}
                    >
                        <CreditCard className="w-5 h-5" />
                        Yape
                    </button>
                </div>

                {/* Change Calculator (Only for Cash) */}
                {paymentMethod === 'CASH' && (
                    <div className="bg-gray-50 p-4 rounded-lg space-y-4 border border-gray-200">
                        <Input
                            label="Monto Recibido"
                            type="number"
                            inputMode="decimal"
                            placeholder="0.00"
                            value={amountReceived}
                            onChange={(e) => setAmountReceived(e.target.value)}
                        />
                        <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                            <span className="font-medium text-gray-600">Vuelto:</span>
                            <span className={`text-2xl font-bold ${change < 0 ? 'text-red-500' : 'text-green-600'}`}>
                                S/ {change > 0 ? change.toFixed(2) : '0.00'}
                            </span>
                        </div>
                    </div>
                )}

                {/* Yape Reference (Only for Yape) */}
                {paymentMethod === 'YAPE' && (
                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                        <Input
                            label="Referencia / Número de Operación"
                            placeholder="Ej. 123456789"
                            value={yapeReference}
                            onChange={(e) => setYapeReference(e.target.value)}
                        />
                    </div>
                )}

                {/* Save Button */}
                <Button
                    onClick={handleSave}
                    className="w-full h-12 text-lg bg-blue-600 hover:bg-blue-700"
                    disabled={currentProducts.length === 0}
                >
                    <Save className="w-5 h-5 mr-2" />
                    Guardar Venta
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
