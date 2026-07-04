import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Order, CatalogItem } from '../types';
import { Store, ShoppingBag, Truck, CheckCircle, Package, Clock, Phone, MapPin, Tag } from 'lucide-react';

export const PharmacyDashboard: React.FC = () => {
  const { orders, updateOrderStatus, currentUser, pharmacies } = useApp();
  const [activeTab, setActiveTab] = useState<'orders' | 'catalog'>('orders');
  const [trackingDetails, setTrackingDetails] = useState<Record<string, string>>({});

  if (!currentUser) return null;

  // Find linked store
  const storeName = currentUser.storeName || 'SyncCare Medical & Healthy Foods';
  const store = pharmacies.find(p => p.name === storeName) || pharmacies[0];
  const storeOrders = orders.filter(o => o.storeId === store?.id);

  const handleStatusUpdate = async (orderId: string, status: Order['status']) => {
    const details = trackingDetails[orderId] || '';
    await updateOrderStatus(orderId, status, details);
    if (status === 'delivered') {
      setTrackingDetails(prev => ({ ...prev, [orderId]: '' }));
    }
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <span className="bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1 rounded-full text-xs font-semibold animate-pulse">Pending Order</span>;
      case 'processing':
        return <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-xs font-semibold">Preparing Items</span>;
      case 'dispatched':
        return <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"><Truck className="w-3.5 h-3.5" /> Dispatched</span>;
      case 'delivered':
        return <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"><CheckCircle className="w-3.5 h-3.5" /> Delivered</span>;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Banner / Store Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-slate-900 border border-emerald-850 rounded-3xl p-6 md:p-8 mb-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-white/10 p-4 rounded-2xl border border-white/20">
              <Store className="w-8 h-8 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">{storeName}</h2>
              <p className="text-sm text-emerald-200 font-medium mt-0.5">{store?.address || '450 Health Avenue, Suite A'}</p>
              <div className="flex gap-2 mt-2">
                <span className="text-[10px] font-mono bg-emerald-500/20 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-500/30 font-semibold uppercase">Seller Active</span>
                <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700 font-semibold uppercase">Fulfillment: {currentUser.deliveryRange || '5 miles'}</span>
              </div>
            </div>
          </div>

          <div className="flex bg-slate-950/40 p-1 rounded-2xl border border-white/10 self-start md:self-center">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${
                activeTab === 'orders' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Incoming Orders</span>
              {storeOrders.filter(o => o.status !== 'delivered').length > 0 && (
                <span className="bg-red-500 text-white font-black text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {storeOrders.filter(o => o.status !== 'delivered').length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('catalog')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center space-x-2 ${
                activeTab === 'catalog' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-300 hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Store Inventory</span>
            </button>
          </div>
        </div>
      </div>

      {/* Orders View */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Patient Prescriptions & Food Orders</h3>
            <p className="text-xs text-slate-500">Process incoming medication scripts and dietary needs seamlessly</p>
          </div>

          {storeOrders.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-400">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="font-semibold text-slate-600">No orders received yet.</p>
              <p className="text-xs text-slate-400 mt-1">When a patient buys prescribed items, they will instantly synchronize here.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {storeOrders.map(order => (
                <div key={order.id} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition">
                  
                  {/* Order header */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono text-emerald-600 font-bold">#{order.id}</span>
                        <span className="text-xs text-slate-300">|</span>
                        <span className="text-xs text-slate-500 font-medium">Placed on: {new Date(order.dateCreated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2">
                        {order.patientName}
                      </h4>
                    </div>
                    <div>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  {/* Order Body Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Items List */}
                    <div className="lg:col-span-2 space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 block mb-2">Purchased Items & Prescriptions</span>
                      <div className="space-y-2">
                        {order.items.map(item => (
                          <div key={item.id} className="flex items-center justify-between text-sm bg-white p-2.5 rounded-xl border border-slate-200">
                            <div>
                              <p className="font-semibold text-slate-800">{item.name}</p>
                              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 capitalize">
                                {item.type}
                              </span>
                            </div>
                            <div className="text-right text-xs">
                              <p className="text-slate-500">Qty: <span className="text-slate-800 font-bold">{item.quantity}</span></p>
                              <p className="text-slate-800 font-bold mt-0.5">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between border-t border-slate-200 pt-3 mt-3 text-sm">
                        <span className="font-bold text-slate-600">Total Charged:</span>
                        <span className="text-base font-black text-emerald-600">${order.total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Shipping info / Dispatch panel */}
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-3">
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-500 block mb-1">Patient Delivery Profile</span>
                        <p className="flex items-center gap-2 text-slate-700 font-bold"><Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> {order.patientPhone}</p>
                        <p className="flex items-start gap-2 text-slate-700 font-bold leading-relaxed"><MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" /> {order.patientAddress}</p>
                        <p className="flex items-center gap-2 text-slate-500"><Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" /> Est: <span className="text-slate-800 font-bold">{order.estimatedTime || '30-45 mins'}</span></p>
                      </div>

                      {/* Real-time Order Action workflow */}
                      <div className="space-y-2">
                        {order.status === 'pending' && (
                          <button
                            onClick={() => handleStatusUpdate(order.id, 'processing')}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-blue-600/10"
                          >
                            Accept & Start Preparing
                          </button>
                        )}
                        {order.status === 'processing' && (
                          <div className="space-y-2">
                            <input
                              type="text"
                              placeholder="Add tracking link, runner name, or delivery note..."
                              value={trackingDetails[order.id] || ''}
                              onChange={e => setTrackingDetails({ ...trackingDetails, [order.id]: e.target.value })}
                              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                            />
                            <button
                              onClick={() => handleStatusUpdate(order.id, 'dispatched')}
                              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              <span>Dispatch Delivery Rider</span>
                            </button>
                          </div>
                        )}
                        {order.status === 'dispatched' && (
                          <button
                            onClick={() => handleStatusUpdate(order.id, 'delivered')}
                            className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                            <span>Mark as Delivered</span>
                          </button>
                        )}
                        {order.status === 'delivered' && (
                          <div className="bg-slate-100 p-3 rounded-xl border border-slate-200 text-center text-[10px] uppercase font-mono text-slate-400">
                            Fulfillment Complete
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Catalog view */}
      {activeTab === 'catalog' && store && (
        <div className="space-y-6 animate-fade-in">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Your Pharmacy Store Catalog</h3>
            <p className="text-xs text-slate-500">Manage item pricing, description, and catalog listings</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {store.catalog.map(item => (
              <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex justify-between gap-4 shadow-sm hover:shadow-md transition">
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                    {item.name}
                    <span className="text-[9px] uppercase tracking-wider font-bold bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">
                      {item.type}
                    </span>
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm">{item.description}</p>
                  <p className="text-xs font-mono font-bold text-emerald-600">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex flex-col justify-between items-end shrink-0 text-xs">
                  <span className="text-emerald-600 font-mono flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {item.category}
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    In Stock
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
