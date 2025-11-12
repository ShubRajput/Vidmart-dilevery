import { useState, useEffect } from 'react';
import { OrderList } from './components/OrderList';
import { OrderDetails } from './components/OrderDetails';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Registration } from './components/Registration';
import { Order, dummyOrders } from './data/dummyOrders';

type AuthState = 'login' | 'signup' | 'registration' | 'authenticated';

function App() {
  const [authState, setAuthState] = useState<AuthState>('login');
  const [token, setToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => [...dummyOrders]);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // 🔹 Restore session
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      const user = JSON.parse(savedUser);
      setToken(savedToken);

      // 🔹 Check registrationStatus
      if (user.registrationStatus === 'approved') {
        setAuthState('authenticated');
      } else {
        setAuthState('registration');
      }
    }
  }, []);

  const selectedOrder = orders.find((order) => order.id === selectedOrderId);

  // 🔹 When login succeeds
  const handleLoginSuccess = (newToken: string) => {
    const savedUser = localStorage.getItem('user');
    const user = savedUser ? JSON.parse(savedUser) : null;

    setToken(newToken);

    if (user && user.registrationStatus === 'approved') {
      setAuthState('authenticated');
    } else {
      setAuthState('registration');
    }
  };

  // 🔹 When signup succeeds
  const handleSignupSuccess = (newToken: string) => {
    setToken(newToken);
    setAuthState('registration');
  };

  const handleRegistrationSuccess = () => {
    // when registration form completed
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      user.registrationStatus = 'approved';
      localStorage.setItem('user', JSON.stringify(user));
    }
    setAuthState('authenticated');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setAuthState('login');
    setSelectedOrderId(null);
  };

  const handleOrderClick = (orderId: string) => {
    setSelectedOrderId(orderId);
  };

  const handleBack = () => {
    setSelectedOrderId(null);
  };

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  // 🔹 Render based on state
  if (authState === 'login') {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onSwitchToSignup={() => setAuthState('signup')}
      />
    );
  }

  if (authState === 'signup') {
    return (
      <Signup
        onSignupSuccess={handleSignupSuccess}
        onSwitchToLogin={() => setAuthState('login')}
      />
    );
  }

  if (authState === 'registration') {
    return (
      <Registration
        token={token!}
        onRegistrationSuccess={handleRegistrationSuccess}
        onLogout={handleLogout}
      />
    );
  }

  if (selectedOrder) {
    return (
      <OrderDetails
        order={selectedOrder}
        onBack={handleBack}
        onStatusChange={handleStatusChange}
      />
    );
  }

  return (
    <div>
      <OrderList orders={orders} onOrderClick={handleOrderClick} />
      <button
        onClick={handleLogout}
        className="fixed bottom-6 right-6 px-4 py-2 rounded-lg font-semibold text-white"
        style={{ backgroundColor: '#ef4444' }}
      >
        Logout
      </button>
    </div>
  );
}

export default App;
