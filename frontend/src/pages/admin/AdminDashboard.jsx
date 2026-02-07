import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Package, ShoppingCart, MessageSquare, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { productsApi, inquiriesApi } from '../../services/api';

export const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    wholesaleProducts: 0,
    retailProducts: 0,
    totalInquiries: 0,
    pendingInquiries: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [productsRes, inquiriesRes] = await Promise.all([
        productsApi.getAll(),
        inquiriesApi.getAll()
      ]);

      const products = productsRes.data;
      const inquiries = inquiriesRes.data;

      setStats({
        totalProducts: products.length,
        wholesaleProducts: products.filter(p => !p.isRetail).length,
        retailProducts: products.filter(p => p.isRetail).length,
        totalInquiries: inquiries.length,
        pendingInquiries: inquiries.filter(i => i.status === 'pending').length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: Package,
      color: 'from-blue-500 to-blue-600',
      description: `${stats.wholesaleProducts} Wholesale, ${stats.retailProducts} Retail`
    },
    {
      title: 'Total Inquiries',
      value: stats.totalInquiries,
      icon: MessageSquare,
      color: 'from-purple-500 to-purple-600',
      description: `${stats.pendingInquiries} pending responses`
    },
    {
      title: 'Wholesale Products',
      value: stats.wholesaleProducts,
      icon: ShoppingCart,
      color: 'from-emerald-500 to-emerald-600',
      description: 'Active wholesale items'
    },
    {
      title: 'Retail Products',
      value: stats.retailProducts,
      icon: TrendingUp,
      color: 'from-amber-500 to-amber-600',
      description: 'Active retail items'
    }
  ];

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
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome to Ahmed Sales Admin Panel</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className={`bg-gradient-to-r ${stat.color} text-white pb-4`}>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold">{stat.title}</CardTitle>
                    <Icon className="w-8 h-8 opacity-80" />
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <a
                href="/admin/products"
                className="p-6 bg-emerald-50 hover:bg-emerald-100 rounded-xl border-2 border-emerald-200 transition-colors"
              >
                <Package className="w-8 h-8 text-emerald-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-1">Manage Products</h3>
                <p className="text-sm text-gray-600">Add, edit, or delete products</p>
              </a>
              
              <a
                href="/admin/inquiries"
                className="p-6 bg-purple-50 hover:bg-purple-100 rounded-xl border-2 border-purple-200 transition-colors"
              >
                <MessageSquare className="w-8 h-8 text-purple-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-1">View Inquiries</h3>
                <p className="text-sm text-gray-600">Respond to customer inquiries</p>
              </a>

              <a
                href="/"
                target="_blank"
                className="p-6 bg-blue-50 hover:bg-blue-100 rounded-xl border-2 border-blue-200 transition-colors"
              >
                <TrendingUp className="w-8 h-8 text-blue-700 mb-3" />
                <h3 className="font-bold text-gray-900 mb-1">View Website</h3>
                <p className="text-sm text-gray-600">Open public website</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};
