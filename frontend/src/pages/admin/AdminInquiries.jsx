import React, { useState, useEffect } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { Mail, Phone, Building, Package, MessageSquare, Calendar, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { inquiriesApi } from '../../services/api';
import { toast } from 'sonner';

export const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, contacted, completed

  useEffect(() => {
    loadInquiries();
  }, []);

  const loadInquiries = async () => {
    try {
      setLoading(true);
      const response = await inquiriesApi.getAll();
      setInquiries(response.data);
    } catch (error) {
      console.error('Error loading inquiries:', error);
      toast.error('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (inquiryId, newStatus) => {
    try {
      await inquiriesApi.updateStatus(inquiryId, newStatus);
      toast.success(`Status updated to ${newStatus}`);
      loadInquiries();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500';
      case 'contacted':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const filteredInquiries = inquiries.filter(inquiry => {
    if (filter === 'all') return true;
    return inquiry.status === filter;
  });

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
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Customer Inquiries</h1>
          <p className="text-gray-600">Manage and respond to customer inquiries</p>
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          {['all', 'pending', 'contacted', 'completed'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                filter === status
                  ? 'bg-emerald-700 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-emerald-500'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== 'all' && (
                <span className="ml-2 text-xs">
                  ({inquiries.filter(i => i.status === status).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Inquiries List */}
        <div className="space-y-4">
          {filteredInquiries.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-xl text-gray-500">No inquiries found</p>
              </CardContent>
            </Card>
          ) : (
            filteredInquiries.map((inquiry) => (
              <Card key={inquiry.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl text-gray-900">
                        {inquiry.name}
                      </CardTitle>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge className={`${getStatusColor(inquiry.status)} text-white`}>
                          {inquiry.status}
                        </Badge>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(inquiry.createdAt).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {inquiry.status !== 'contacted' && (
                        <Button
                          onClick={() => handleStatusChange(inquiry.id, 'contacted')}
                          size="sm"
                          variant="outline"
                          className="border-blue-500 text-blue-700 hover:bg-blue-50"
                        >
                          Mark Contacted
                        </Button>
                      )}
                      {inquiry.status !== 'completed' && (
                        <Button
                          onClick={() => handleStatusChange(inquiry.id, 'completed')}
                          size="sm"
                          variant="outline"
                          className="border-green-500 text-green-700 hover:bg-green-50"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-gray-700">
                      <Mail className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-xs text-gray-500">Email</p>
                        <a href={`mailto:${inquiry.email}`} className="font-medium hover:text-emerald-700">
                          {inquiry.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <Phone className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <a href={`tel:${inquiry.phone}`} className="font-medium hover:text-emerald-700">
                          {inquiry.phone}
                        </a>
                      </div>
                    </div>
                    {inquiry.company && (
                      <div className="flex items-center gap-3 text-gray-700">
                        <Building className="w-5 h-5 text-emerald-600" />
                        <div>
                          <p className="text-xs text-gray-500">Company</p>
                          <p className="font-medium">{inquiry.company}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center gap-3 text-gray-700">
                      <Package className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="text-xs text-gray-500">Product Interest</p>
                        <p className="font-medium">{inquiry.product}</p>
                      </div>
                    </div>
                  </div>

                  {inquiry.quantity && (
                    <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
                      <p className="text-sm text-gray-600 mb-1">Expected Quantity</p>
                      <p className="font-semibold text-gray-900">{inquiry.quantity}</p>
                    </div>
                  )}

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">Message</p>
                    <p className="text-gray-900 leading-relaxed">{inquiry.message}</p>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button
                      onClick={() => window.open(`mailto:${inquiry.email}`, '_blank')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                    <Button
                      onClick={() => window.open(`https://wa.me/${inquiry.phone.replace(/[^0-9]/g, '')}`, '_blank')}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      WhatsApp
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};
