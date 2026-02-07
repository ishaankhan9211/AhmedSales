import React, { useState, useEffect } from 'react';
import { ShoppingCart, Package, IndianRupee, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent } from '../components/ui/card';
import { productsApi } from '../services/api';
import { toast } from 'sonner';

export const Retail = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getRetail();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading retail products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppOrder = (product) => {
    const message = `Hi, I'm interested in ordering ${product.name} (₹${product.price}). Please provide more details.`;
    const whatsappUrl = `https://wa.me/917470337992?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white via-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <Badge className="bg-amber-600 text-white text-lg px-6 py-2">
              Retail Products
            </Badge>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Packaged Products for Consumers
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Premium quality forest products in convenient retail packaging
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-2 border-amber-100 hover:border-amber-400 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={product.displayImage}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {product.available && (
                  <Badge className="absolute top-4 right-4 bg-green-600 text-white border-0 flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    Available
                  </Badge>
                )}
              </div>

              <CardContent className="p-6">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {product.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Price</p>
                    <div className="flex items-center gap-1">
                      <IndianRupee className="w-6 h-6 text-amber-600" />
                      <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-amber-400 text-amber-700 text-sm">
                    {product.category}
                  </Badge>
                </div>

                <Button
                  onClick={() => handleWhatsAppOrder(product)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl py-6 font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Order via WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 rounded-3xl p-12 text-white text-center shadow-2xl">
          <Package className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">
            Interested in Wholesale Orders?
          </h2>
          <p className="text-xl text-amber-50 mb-8 max-w-2xl mx-auto">
            Looking to buy in bulk? Check out our wholesale products section for better pricing and deals
          </p>
          <Button
            onClick={() => window.location.href = '/products'}
            className="bg-white text-amber-700 hover:bg-amber-50 px-10 py-6 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            View Wholesale Products
          </Button>
        </div>
      </div>
    </div>
  );
};
