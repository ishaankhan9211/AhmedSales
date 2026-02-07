import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { productsApi } from '../../services/api';
import { toast } from 'sonner';

export const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    displayImage: '',
    realImages: '',
    minOrder: '',
    packaging: '',
    uses: '',
    isRetail: false,
    price: '',
    available: true
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productsApi.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      displayImage: product.displayImage,
      realImages: product.realImages.join('\n'),
      minOrder: product.minOrder,
      packaging: product.packaging,
      uses: product.uses,
      isRetail: product.isRetail,
      price: product.price || '',
      available: product.available
    });
    setIsDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: '',
      description: '',
      displayImage: '',
      realImages: '',
      minOrder: '',
      packaging: '',
      uses: '',
      isRetail: false,
      price: '',
      available: true
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const productData = {
        ...formData,
        realImages: formData.realImages.split('\n').filter(url => url.trim()),
        price: formData.price ? parseFloat(formData.price) : null
      };

      if (editingProduct) {
        await productsApi.update(editingProduct.id, productData);
        toast.success('Product updated successfully');
      } else {
        await productsApi.create(productData);
        toast.success('Product created successfully');
      }
      
      setIsDialogOpen(false);
      loadProducts();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Failed to save product');
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await productsApi.delete(productId);
      toast.success('Product deleted successfully');
      loadProducts();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-700"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Products Management</h1>
            <p className="text-gray-600">Manage your wholesale and retail products</p>
          </div>
          <Button
            onClick={handleAdd}
            className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-6 rounded-xl font-semibold"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add Product
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <img
                  src={product.displayImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-3 right-3 bg-emerald-600 text-white">
                  {product.category}
                </Badge>
                {product.isRetail && (
                  <Badge className="absolute top-3 left-3 bg-amber-600 text-white">
                    Retail
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-lg text-gray-900 mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Min Order:</span>
                    <span className="font-semibold">{product.minOrder}</span>
                  </div>
                  {product.isRetail && product.price && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Price:</span>
                      <span className="font-semibold">₹{product.price}</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleEdit(product)}
                    variant="outline"
                    className="flex-1 border-emerald-600 text-emerald-700 hover:bg-emerald-50"
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => handleDelete(product.id)}
                    variant="outline"
                    className="flex-1 border-red-600 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Add/Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Product Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g., Salai Guggul"
                />
              </div>
              <div>
                <Label>Category *</Label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  placeholder="e.g., Resin, Gum, Honey"
                />
              </div>
            </div>

            <div>
              <Label>Description *</Label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={3}
                placeholder="Detailed product description"
              />
            </div>

            <div>
              <Label>Display Image URL *</Label>
              <Input
                value={formData.displayImage}
                onChange={(e) => setFormData({ ...formData, displayImage: e.target.value })}
                required
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div>
              <Label>Real Product Images (one URL per line)</Label>
              <Textarea
                value={formData.realImages}
                onChange={(e) => setFormData({ ...formData, realImages: e.target.value })}
                rows={3}
                placeholder="https://example.com/image1.jpg&#10;https://example.com/image2.jpg"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Minimum Order *</Label>
                <Input
                  value={formData.minOrder}
                  onChange={(e) => setFormData({ ...formData, minOrder: e.target.value })}
                  required
                  placeholder="e.g., 50 kg"
                />
              </div>
              <div>
                <Label>Packaging *</Label>
                <Input
                  value={formData.packaging}
                  onChange={(e) => setFormData({ ...formData, packaging: e.target.value })}
                  required
                  placeholder="e.g., Bulk bags"
                />
              </div>
            </div>

            <div>
              <Label>Uses *</Label>
              <Input
                value={formData.uses}
                onChange={(e) => setFormData({ ...formData, uses: e.target.value })}
                required
                placeholder="e.g., Ayurvedic medicine, aromatherapy"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isRetail}
                  onChange={(e) => setFormData({ ...formData, isRetail: e.target.checked })}
                  className="w-4 h-4"
                />
                <span>Retail Product</span>
              </label>

              {formData.isRetail && (
                <div className="flex-1">
                  <Label>Price (₹) *</Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required={formData.isRetail}
                    placeholder="450"
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" className="flex-1 bg-emerald-700 hover:bg-emerald-800">
                <Save className="w-4 h-4 mr-2" />
                {editingProduct ? 'Update Product' : 'Create Product'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsDialogOpen(false)}
                className="flex-1"
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};
