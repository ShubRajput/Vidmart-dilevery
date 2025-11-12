import { Package, Clock, MapPin } from 'lucide-react';
import { Order } from '../data/dummyOrders';
import { theme } from '../theme';

interface OrderListProps {
  orders: Order[];
  onOrderClick: (orderId: string) => void;
}

const getStatusColor = (status: Order['status']) => {
  return theme.colors.status[status];
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};

export const OrderList = ({ orders, onOrderClick }: OrderListProps) => {
  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.colors.background }}>
      <div className="sticky top-0 z-10 shadow-md" style={{ backgroundColor: theme.colors.primary }}>
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-white">VidMart Delivery</h1>
          <p className="text-sm" style={{ color: theme.colors.primaryLight }}>
            {orders.length} orders assigned
          </p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {orders.map((order) => (
          <div
            key={order.id}
            onClick={() => onOrderClick(order.id)}
            className="rounded-lg p-4 shadow-md cursor-pointer transition-all hover:shadow-lg"
            style={{ backgroundColor: theme.colors.surface }}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg" style={{ color: theme.colors.text.primary }}>
                  {order.customerName}
                </h3>
                <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
                  Order #{order.id}
                </p>
              </div>
              <div
                className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: getStatusColor(order.status) }}
              >
                {order.status.toUpperCase()}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-start">
                <MapPin className="mr-2 mt-0.5 flex-shrink-0" size={16} style={{ color: theme.colors.text.secondary }} />
                <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
                  {order.deliveryLocation.address}
                </p>
              </div>

              <div className="flex items-center">
                <Clock className="mr-2 flex-shrink-0" size={16} style={{ color: theme.colors.text.secondary }} />
                <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
                  Ordered at {formatTime(order.orderTime)} • Deliver by {order.estimatedDeliveryTime}
                </p>
              </div>

              <div className="flex items-center">
                <Package className="mr-2 flex-shrink-0" size={16} style={{ color: theme.colors.text.secondary }} />
                <p className="text-sm" style={{ color: theme.colors.text.secondary }}>
                  {order.items.length} items • ₹{order.totalAmount}
                </p>
              </div>
            </div>

            <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${theme.colors.border}` }}>
              <p className="text-xs font-medium" style={{ color: theme.colors.primary }}>
                Tap to view details →
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
