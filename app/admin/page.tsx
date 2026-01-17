'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Eye, 
  EyeOff, 
  Users, 
  RefreshCw,
  Mail,
  CreditCard,
  Calendar,
  FileText,
  DollarSign,
  Package,
  LogOut
} from 'lucide-react';
import { 
  getOrders, 
  updateOrderStatus, 
  deleteOrder,
  getTotalVisitors,
  getActiveVisitors 
} from '@/lib/orders';
import { Order } from '@/lib/orders';
import { format } from 'date-fns';
import { isAuthenticated, logout } from '@/lib/auth';

export default function AdminPanel() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showIdDocument, setShowIdDocument] = useState<string | null>(null);
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [activeVisitors, setActiveVisitors] = useState(0);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'accepted' | 'declined'>('all');

  const loadOrders = async () => {
    const allOrders = await getOrders();
    setOrders(allOrders);
  };

  const loadVisitors = async () => {
    const total = await getTotalVisitors();
    const active = await getActiveVisitors();
    setTotalVisitors(total);
    setActiveVisitors(active);
  };

  useEffect(() => {
    // Check authentication
    if (!isAuthenticated()) {
      router.push('/admin/login');
      return;
    }

    loadOrders();
    loadVisitors();
    
    // Refresh orders and visitors every 5 seconds
    const interval = setInterval(() => {
      loadOrders();
      loadVisitors();
    }, 5000);

    return () => clearInterval(interval);
  }, [router]);

  const handleLogout = () => {
    logout();
    router.push('/admin/login');
  };

  const handleAccept = async (orderId: string) => {
    await updateOrderStatus(orderId, 'accepted');
    await loadOrders();
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: 'accepted' });
    }
  };

  const handleDecline = async (orderId: string) => {
    await updateOrderStatus(orderId, 'declined');
    await loadOrders();
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: 'declined' });
    }
  };

  const handleDelete = async (orderId: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      await deleteOrder(orderId);
      await loadOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder(null);
      }
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filterStatus === 'all') return true;
    return order.status === filterStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-green-500/20 text-green-400 border-green-500/50';
      case 'declined':
        return 'bg-red-500/20 text-red-400 border-red-500/50';
      default:
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 flex items-center space-x-3">
              <div className="bg-gradient-to-r from-green-500 to-blue-500 p-3 rounded-lg">
                <Users className="w-8 h-8" />
              </div>
              <span>Admin Panel</span>
            </h1>
            <p className="text-gray-400">Manage orders and monitor website activity</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg transition-colors text-red-400"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>

        {/* Real-time Visitors */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-500/20 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Total Visitors</h3>
                  <p className="text-sm text-gray-400">All-time unique visitors</p>
                </div>
              </div>
              <button
                onClick={loadVisitors}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title="Refresh"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
            <div className="text-4xl font-bold text-blue-400">{totalVisitors}</div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="bg-green-500/20 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">Active Visitors</h3>
                  <p className="text-sm text-gray-400">Last 30 minutes</p>
                </div>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            <div className="text-4xl font-bold text-green-400">{activeVisitors}</div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex space-x-4 mb-6">
          {(['all', 'pending', 'accepted', 'declined'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filterStatus === status
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800/70'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)} ({orders.filter(o => status === 'all' ? true : o.status === status).length})
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Orders List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredOrders.length === 0 ? (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-12 text-center border border-white/10">
                <Package className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <p className="text-xl text-gray-400">No orders found</p>
                <p className="text-sm text-gray-500 mt-2">
                  {filterStatus === 'all' 
                    ? 'No orders have been placed yet.' 
                    : `No ${filterStatus} orders.`}
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border ${
                    selectedOrder?.id === order.id
                      ? 'border-blue-500 ring-2 ring-blue-500/50'
                      : 'border-white/10 hover:border-white/20'
                  } transition-all cursor-pointer`}
                  onClick={() => setSelectedOrder(order)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-sm font-mono text-gray-400">{order.id}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold mb-1">{order.fullName}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <Mail className="w-4 h-4" />
                          <span>{order.email}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>${order.amount.toFixed(2)}</span>
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {order.status === 'pending' && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAccept(order.id);
                            }}
                            className="p-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg transition-colors"
                            title="Accept Order"
                          >
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDecline(order.id);
                            }}
                            className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors"
                            title="Decline Order"
                          >
                            <XCircle className="w-5 h-5 text-red-400" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">
                    <span className="flex items-center space-x-1 mb-1">
                      <Package className="w-4 h-4" />
                      <span>{order.packageTicket}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <CreditCard className="w-4 h-4" />
                      <span>{order.paymentMethod}</span>
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Order Details Sidebar */}
          <div className="lg:col-span-1">
            {selectedOrder ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-white/10 sticky top-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold">Order Details</h2>
                  <button
                    onClick={() => setSelectedOrder(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Order ID */}
                  <div>
                    <label className="text-sm text-gray-400">Order ID</label>
                    <p className="font-mono text-sm mt-1">{selectedOrder.id}</p>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-sm text-gray-400 flex items-center space-x-1">
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </label>
                    <p className="mt-1">{selectedOrder.email}</p>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="text-sm text-gray-400">Full Name</label>
                    <p className="mt-1">{selectedOrder.fullName}</p>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-sm text-gray-400">Phone</label>
                    <p className="mt-1">{selectedOrder.phone}</p>
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="text-sm text-gray-400 flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Date of Birth</span>
                    </label>
                    <p className="mt-1">{selectedOrder.dateOfBirth}</p>
                  </div>

                  {/* Package / Ticket */}
                  <div>
                    <label className="text-sm text-gray-400 flex items-center space-x-1">
                      <Package className="w-4 h-4" />
                      <span>Package / Ticket</span>
                    </label>
                    <p className="mt-1">{selectedOrder.packageTicket}</p>
                    {selectedOrder.matchDetails && (
                      <div className="mt-2 p-3 bg-gray-900/50 rounded-lg text-sm">
                        <p><strong>Match:</strong> {selectedOrder.matchDetails.team1} vs {selectedOrder.matchDetails.team2}</p>
                        <p><strong>Stage:</strong> {selectedOrder.matchDetails.stage}</p>
                        <p><strong>Venue:</strong> {selectedOrder.matchDetails.venue}, {selectedOrder.matchDetails.city}</p>
                        <p><strong>Date:</strong> {format(new Date(selectedOrder.matchDetails.date), 'MMM d, yyyy')} at {selectedOrder.matchDetails.time}</p>
                      </div>
                    )}
                  </div>

                  {/* Amount */}
                  <div>
                    <label className="text-sm text-gray-400 flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>Amount</span>
                    </label>
                    <p className="mt-1 text-2xl font-bold text-green-400">${selectedOrder.amount.toFixed(2)}</p>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="text-sm text-gray-400 flex items-center space-x-1">
                      <CreditCard className="w-4 h-4" />
                      <span>Payment Method</span>
                    </label>
                    <p className="mt-1">{selectedOrder.paymentMethod}</p>
                  </div>

                  {/* Transaction Hash (for crypto payments) */}
                  {selectedOrder.transactionHash && (
                    <div>
                      <label className="text-sm text-gray-400 flex items-center space-x-1">
                        <FileText className="w-4 h-4" />
                        <span>Transaction Hash</span>
                      </label>
                      <div className="mt-2 p-3 bg-gray-900/50 border border-yellow-500/30 rounded-lg">
                        <p className="font-mono text-xs text-yellow-400 break-all">{selectedOrder.transactionHash}</p>
                      </div>
                    </div>
                  )}

                  {/* Order Date */}
                  <div>
                    <label className="text-sm text-gray-400">Order Date</label>
                    <p className="mt-1">{format(new Date(selectedOrder.orderDate), 'MMM d, yyyy HH:mm')}</p>
                  </div>

                  {/* Status */}
                  <div>
                    <label className="text-sm text-gray-400">Status</label>
                    <div className="mt-1">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(selectedOrder.status)}`}>
                        {selectedOrder.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* ID Document */}
                  {selectedOrder.idImageData && (
                    <div>
                      <label className="text-sm text-gray-400 flex items-center space-x-1">
                        <FileText className="w-4 h-4" />
                        <span>ID Document</span>
                        {selectedOrder.idImageName && (
                          <span className="text-xs text-gray-500">({selectedOrder.idImageName})</span>
                        )}
                      </label>
                      <div className="mt-2">
                        {showIdDocument === selectedOrder.id ? (
                          <div className="space-y-2">
                            <img
                              src={selectedOrder.idImageData}
                              alt="ID Document"
                              className="w-full rounded-lg border border-white/10"
                            />
                            <button
                              onClick={() => setShowIdDocument(null)}
                              className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center space-x-2"
                            >
                              <EyeOff className="w-4 h-4" />
                              <span>Hide Document</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setShowIdDocument(selectedOrder.id)}
                            className="w-full px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg transition-colors flex items-center justify-center space-x-2 border border-blue-500/50"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View ID Document</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-white/10 space-y-2">
                    {selectedOrder.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleAccept(selectedOrder.id)}
                          className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                        >
                          <CheckCircle className="w-5 h-5" />
                          <span>Accept Order</span>
                        </button>
                        <button
                          onClick={() => handleDecline(selectedOrder.id)}
                          className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                        >
                          <XCircle className="w-5 h-5" />
                          <span>Decline Order</span>
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(selectedOrder.id)}
                      className="w-full px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                    >
                      Delete Order
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-12 text-center border border-white/10 sticky top-6">
                <FileText className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                <p className="text-gray-400">Select an order to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
