import { useState } from 'react';
import { ArrowLeft, Phone, MapPin, Package, Clock, Navigation, CreditCard, AlertCircle, CheckCircle, X } from 'lucide-react';
import { Order } from '../data/dummyOrders';
import { theme } from '../theme';

interface OrderDetailsProps {
  order: Order;
  onBack: () => void;
  onStatusChange: (orderId: string, newStatus: Order['status']) => void;
}

const getStatusColor = (status: Order['status']) => {
  return theme.colors.status[status];
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};

const statusFlow: Order['status'][] = ['pending', 'confirmed', 'picked', 'delivered'];

export const OrderDetails = ({ order, onBack, onStatusChange }: OrderDetailsProps) => {
  const [showStatusModal, setShowStatusModal] = useState(false);

  const openInGoogleMaps = () => {
    const { lat: startLat, lng: startLng } = order.storeLocation;
    const { lat: endLat, lng: endLng } = order.deliveryLocation;

    const url = `https://www.google.com/maps/dir/?api=1&origin=${startLat},${startLng}&destination=${endLat},${endLng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  const handleStatusChange = (newStatus: Order['status']) => {
    onStatusChange(order.id, newStatus);
    setShowStatusModal(false);
  };

  const getNextStatus = (): Order['status'] | null => {
    const currentIndex = statusFlow.indexOf(order.status);
    if (currentIndex === -1 || currentIndex === statusFlow.length - 1) return null;
    return statusFlow[currentIndex + 1];
  };

  const nextStatus = getNextStatus();

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.colors.background }}>
      <div className="sticky top-0 z-10 shadow-md" style={{ backgroundColor: theme.colors.primary }}>
        <div className="px-4 py-4 flex items-center">
          <button onClick={onBack} className="mr-3 text-white">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white">Order Details</h1>
            <p className="text-sm" style={{ color: theme.colors.primaryLight }}>
              #{order.id}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        <div
          className="rounded-lg p-4 shadow-md"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-bold" style={{ color: theme.colors.text.primary }}>
                {order.customerName}
              </h2>
              <p className="text-sm mt-1" style={{ color: theme.colors.text.secondary }}>
                {order.customerPhone}
              </p>
            </div>
            <a
              href={`tel:${order.customerPhone}`}
              className="p-3 rounded-full"
              style={{ backgroundColor: theme.colors.primaryLight }}
            >
              <Phone size={20} style={{ color: theme.colors.primary }} />
            </a>
          </div>

          <div className="flex items-center justify-between">
            <div
              className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: getStatusColor(order.status) }}
            >
              {order.status.toUpperCase()}
            </div>
            {order.status !== 'delivered' && order.status !== 'cancelled' && (
              <button
                onClick={() => setShowStatusModal(true)}
                className="px-4 py-2 rounded-lg font-semibold text-white transition-all hover:opacity-90"
                style={{ backgroundColor: theme.colors.primary }}
              >
                Update Status
              </button>
            )}
          </div>
        </div>

        <div
          className="rounded-lg p-4 shadow-md"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div className="flex items-center mb-3">
            <MapPin className="mr-2" size={20} style={{ color: theme.colors.primary }} />
            <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
              Delivery Location
            </h3>
          </div>

          <p className="text-base mb-1" style={{ color: theme.colors.text.primary }}>
            {order.deliveryLocation.address}
          </p>

          {order.deliveryLocation.landmark && (
            <p className="text-sm mb-4" style={{ color: theme.colors.text.secondary }}>
              Landmark: {order.deliveryLocation.landmark}
            </p>
          )}

          <button
            onClick={openInGoogleMaps}
            className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center transition-all hover:opacity-90"
            style={{ backgroundColor: theme.colors.primary }}
          >
            <Navigation className="mr-2" size={20} />
            Navigate to Customer
          </button>
        </div>

        <div
          className="rounded-lg p-4 shadow-md"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div className="flex items-center mb-3">
            <Clock className="mr-2" size={20} style={{ color: theme.colors.primary }} />
            <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
              Time Details
            </h3>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span style={{ color: theme.colors.text.secondary }}>Order Time:</span>
              <span className="font-semibold" style={{ color: theme.colors.text.primary }}>
                {formatTime(order.orderTime)}
              </span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: theme.colors.text.secondary }}>Estimated Delivery:</span>
              <span className="font-semibold" style={{ color: theme.colors.text.primary }}>
                {order.estimatedDeliveryTime}
              </span>
            </div>
          </div>
        </div>

        <div
          className="rounded-lg p-4 shadow-md"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div className="flex items-center mb-3">
            <Package className="mr-2" size={20} style={{ color: theme.colors.primary }} />
            <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
              Order Items
            </h3>
          </div>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <p className="font-medium" style={{ color: theme.colors.text.primary }}>
                    {item.name}
                  </p>
                  <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-semibold" style={{ color: theme.colors.text.primary }}>
                  ₹{item.price}
                </p>
              </div>
            ))}

            <div
              className="pt-3"
              style={{ borderTop: `2px solid ${theme.colors.border}` }}
            >
              <div className="flex justify-between items-center">
                <p className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
                  Total Amount
                </p>
                <p className="font-bold text-xl" style={{ color: theme.colors.primary }}>
                  ₹{order.totalAmount}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="rounded-lg p-4 shadow-md"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <div className="flex items-center mb-3">
            <CreditCard className="mr-2" size={20} style={{ color: theme.colors.primary }} />
            <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
              Payment Method
            </h3>
          </div>

          <p
            className="inline-block px-3 py-1 rounded-lg font-semibold text-sm"
            style={{
              backgroundColor: order.paymentMethod === 'cash' ? '#fef3c7' : theme.colors.primaryLight,
              color: order.paymentMethod === 'cash' ? theme.colors.status.warning : theme.colors.primary,
            }}
          >
            {order.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Paid Online'}
          </p>
        </div>

        {order.specialInstructions && (
          <div
            className="rounded-lg p-4 shadow-md"
            style={{ backgroundColor: theme.colors.surface }}
          >
            <div className="flex items-center mb-2">
              <AlertCircle className="mr-2" size={20} style={{ color: theme.colors.warning }} />
              <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
                Special Instructions
              </h3>
            </div>

            <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
              {order.specialInstructions}
            </p>
          </div>
        )}
      </div>

      {showStatusModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50"
          onClick={() => setShowStatusModal(false)}
        >
          <div
            className="w-full rounded-t-2xl p-6 shadow-lg animate-in slide-in-from-bottom"
            style={{ backgroundColor: theme.colors.surface }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold" style={{ color: theme.colors.text.primary }}>
                Update Order Status
              </h2>
              <button
                onClick={() => setShowStatusModal(false)}
                className="p-1 hover:opacity-70"
              >
                <X size={24} style={{ color: theme.colors.text.secondary }} />
              </button>
            </div>

            <div className="space-y-3">
              {statusFlow.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={statusFlow.indexOf(status) < statusFlow.indexOf(order.status)}
                  className="w-full p-4 rounded-lg border-2 text-left font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    borderColor: getStatusColor(status),
                    backgroundColor: status === order.status ? getStatusColor(status) : 'transparent',
                    color: status === order.status ? 'white' : getStatusColor(status),
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
                    {status === order.status && <CheckCircle size={20} />}
                  </div>
                </button>
              ))}

              <button
                onClick={() => handleStatusChange('cancelled')}
                className="w-full p-4 rounded-lg border-2 text-left font-semibold transition-all"
                style={{
                  borderColor: theme.colors.error,
                  backgroundColor: order.status === 'cancelled' ? theme.colors.error : 'transparent',
                  color: order.status === 'cancelled' ? 'white' : theme.colors.error,
                }}
              >
                <div className="flex items-center justify-between">
                  <span>Cancel Order</span>
                  {order.status === 'cancelled' && <CheckCircle size={20} />}
                </div>
              </button>
            </div>

            <button
              onClick={() => setShowStatusModal(false)}
              className="w-full mt-6 p-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: theme.colors.text.secondary }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
