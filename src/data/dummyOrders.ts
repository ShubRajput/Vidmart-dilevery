export interface DeliveryLocation {
  lat: number;
  lng: number;
  address: string;
  landmark?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'picked' | 'delivered' | 'cancelled';
  orderTime: string;
  deliveryLocation: DeliveryLocation;
  storeLocation: DeliveryLocation;
  estimatedDeliveryTime: string;
  paymentMethod: 'cash' | 'online';
  specialInstructions?: string;
}

export const dummyOrders: Order[] = [
  {
    id: 'ORD001',
    customerName: 'Rajesh Sharma',
    customerPhone: '+91 98765 43210',
    items: [
      { id: '1', name: 'Milk (1L)', quantity: 2, price: 60 },
      { id: '2', name: 'Bread', quantity: 1, price: 40 },
      { id: '3', name: 'Eggs (12 pcs)', quantity: 1, price: 84 },
    ],
    totalAmount: 184,
    status: 'confirmed',
    orderTime: '2025-11-08T09:30:00',
    deliveryLocation: {
      lat: 18.5204,
      lng: 73.8567,
      address: '123, Koregaon Park, Pune',
      landmark: 'Near ABC Cafe',
    },
    storeLocation: {
      lat: 18.5314,
      lng: 73.8446,
      address: 'VidMart Store, Shivaji Nagar, Pune',
    },
    estimatedDeliveryTime: '10:00 AM',
    paymentMethod: 'online',
  },
  {
    id: 'ORD002',
    customerName: 'Priya Deshmukh',
    customerPhone: '+91 87654 32109',
    items: [
      { id: '4', name: 'Rice (5kg)', quantity: 1, price: 350 },
      { id: '5', name: 'Dal (1kg)', quantity: 2, price: 280 },
      { id: '6', name: 'Cooking Oil (1L)', quantity: 1, price: 180 },
    ],
    totalAmount: 810,
    status: 'pending',
    orderTime: '2025-11-08T09:45:00',
    deliveryLocation: {
      lat: 18.5642,
      lng: 73.7769,
      address: '456, Aundh, Pune',
      landmark: 'Opposite to Aundh Police Station',
    },
    storeLocation: {
      lat: 18.5314,
      lng: 73.8446,
      address: 'VidMart Store, Shivaji Nagar, Pune',
    },
    estimatedDeliveryTime: '10:30 AM',
    paymentMethod: 'cash',
    specialInstructions: 'Please call before delivery',
  },
  {
    id: 'ORD003',
    customerName: 'Amit Patil',
    customerPhone: '+91 76543 21098',
    items: [
      { id: '7', name: 'Tomatoes (1kg)', quantity: 2, price: 80 },
      { id: '8', name: 'Potatoes (2kg)', quantity: 1, price: 60 },
      { id: '9', name: 'Onions (1kg)', quantity: 1, price: 40 },
      { id: '10', name: 'Coriander', quantity: 1, price: 20 },
    ],
    totalAmount: 200,
    status: 'picked',
    orderTime: '2025-11-08T08:15:00',
    deliveryLocation: {
      lat: 18.4632,
      lng: 73.8671,
      address: '789, Bibwewadi, Pune',
      landmark: 'Near XYZ Temple',
    },
    storeLocation: {
      lat: 18.5314,
      lng: 73.8446,
      address: 'VidMart Store, Shivaji Nagar, Pune',
    },
    estimatedDeliveryTime: '09:00 AM',
    paymentMethod: 'online',
  },
  {
    id: 'ORD004',
    customerName: 'Sneha Kulkarni',
    customerPhone: '+91 65432 10987',
    items: [
      { id: '11', name: 'Maggi (Pack of 12)', quantity: 1, price: 144 },
      { id: '12', name: 'Biscuits', quantity: 3, price: 90 },
      { id: '13', name: 'Tea (250g)', quantity: 1, price: 120 },
    ],
    totalAmount: 354,
    status: 'confirmed',
    orderTime: '2025-11-08T09:00:00',
    deliveryLocation: {
      lat: 18.5074,
      lng: 73.9385,
      address: '321, Hadapsar, Pune',
      landmark: 'Near Seasons Mall',
    },
    storeLocation: {
      lat: 18.5314,
      lng: 73.8446,
      address: 'VidMart Store, Shivaji Nagar, Pune',
    },
    estimatedDeliveryTime: '09:45 AM',
    paymentMethod: 'cash',
  },
  {
    id: 'ORD005',
    customerName: 'Karan Mehta',
    customerPhone: '+91 54321 09876',
    items: [
      { id: '14', name: 'Chicken (1kg)', quantity: 1, price: 280 },
      { id: '15', name: 'Fish (500g)', quantity: 1, price: 320 },
    ],
    totalAmount: 600,
    status: 'delivered',
    orderTime: '2025-11-08T07:30:00',
    deliveryLocation: {
      lat: 18.5435,
      lng: 73.8270,
      address: '555, Deccan Gymkhana, Pune',
      landmark: 'Behind Fergusson College',
    },
    storeLocation: {
      lat: 18.5314,
      lng: 73.8446,
      address: 'VidMart Store, Shivaji Nagar, Pune',
    },
    estimatedDeliveryTime: '08:15 AM',
    paymentMethod: 'online',
  },
];
