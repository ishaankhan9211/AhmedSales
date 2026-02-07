import React, { useState, useEffect } from 'react';
import { Package, Search, Eye } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { productsApi } from '../services/api';
import { toast } from 'sonner';

export const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getWholesale();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-white via-emerald-50/20 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-emerald-900 mb-4">
            Wholesale Products
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Premium quality forest products for dealers and distributors nationwide
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 space-y-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-emerald-200 focus:border-emerald-500 focus:outline-none transition-colors text-lg"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-emerald-700 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 border-2 border-emerald-200 hover:border-emerald-500 hover:scale-105'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-emerald-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.displayImage}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <Badge className="absolute top-4 right-4 bg-emerald-600 text-white border-0">
                  {product.category}
                </Badge>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Min Order:</span>
                    <span className="font-semibold text-gray-900">{product.minOrder}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Packaging:</span>
                    <span className="font-semibold text-gray-900">{product.packaging}</span>
                  </div>
                </div>

                <Button
                  onClick={() => setSelectedProduct(product)}
                  className="w-full bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl py-6 font-semibold text-base transition-all duration-300 group-hover:shadow-lg"
                >
                  <Eye className="w-5 h-5 mr-2" />
                  View Details & Real Images
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No products found</p>
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl font-bold text-emerald-900">
                  {selectedProduct.name}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Image Gallery */}
                <div className="grid grid-cols-2 gap-4">
                  {selectedProduct.realImages.map((img, idx) => (
                    <div key={idx} className="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
                      <img
                        src={img}
                        alt={`${selectedProduct.name} ${idx + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-emerald-700">
                        Real Product Image {idx + 1}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Product Details */}
                <div className="bg-emerald-50 rounded-2xl p-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                    <p className="text-gray-700 leading-relaxed">{selectedProduct.description}</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Category</h4>
                      <Badge className="bg-emerald-700 text-white">{selectedProduct.category}</Badge>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Minimum Order</h4>
                      <p className="text-gray-700">{selectedProduct.minOrder}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Packaging</h4>
                    <p className="text-gray-700">{selectedProduct.packaging}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Uses</h4>
                    <p className="text-gray-700">{selectedProduct.uses}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    onClick={() => {
                      setSelectedProduct(null);
                      window.location.href = '/contact';
                    }}
                    className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl py-6 font-semibold text-lg"
                  >
                    Request Quotation
                  </Button>
                  <Button
                    onClick={() => setSelectedProduct(null)}
                    variant="outline"
                    className="px-8 py-6 rounded-xl border-2 border-emerald-700 text-emerald-700 hover:bg-emerald-50"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
