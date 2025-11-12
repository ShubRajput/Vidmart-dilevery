import { useState } from 'react';
import { User, Mail, Phone, Lock, AlertCircle, Loader, ArrowLeft } from 'lucide-react';
import { authAPI } from '../utils/api';
import { theme } from '../theme';

interface SignupProps {
  onSignupSuccess: (token: string) => void;
  onSwitchToLogin: () => void;
}

export const Signup = ({ onSignupSuccess, onSwitchToLogin }: SignupProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authAPI.signup(formData);
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.deliveryBoy));
      onSignupSuccess(response.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: theme.colors.background }}>
      <div
        className="px-6 py-8 text-white flex items-center"
        style={{ backgroundColor: theme.colors.primary }}
      >
        <button onClick={onSwitchToLogin} className="mr-3">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold">VidMart</h1>
          <p className="text-sm mt-1" style={{ color: theme.colors.primaryLight }}>
            Create Account
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div
          className="w-full max-w-sm rounded-2xl p-6 shadow-lg"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <h2 className="text-2xl font-bold mb-2" style={{ color: theme.colors.text.primary }}>
            Get Started
          </h2>
          <p className="text-sm mb-6" style={{ color: theme.colors.text.secondary }}>
            Join as a delivery partner with VidMart
          </p>

          {error && (
            <div
              className="mb-4 p-3 rounded-lg flex items-start gap-2"
              style={{ backgroundColor: '#fee2e2' }}
            >
              <AlertCircle size={20} style={{ color: theme.colors.error }} className="flex-shrink-0 mt-0.5" />
              <p className="text-sm" style={{ color: theme.colors.error }}>
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                Full Name
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: theme.colors.text.secondary }}
                />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: theme.colors.text.secondary }}
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: theme.colors.text.secondary }}
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: theme.colors.text.secondary }}
                />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                Confirm Password
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-3"
                  style={{ color: theme.colors.text.secondary }}
                />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-70"
              style={{ backgroundColor: theme.colors.primary }}
            >
              {loading && <Loader size={20} className="animate-spin" />}
              {loading ? 'Creating Account...' : 'Sign Up'}
            </button>
          </form>

          <div className="mt-6 pt-6" style={{ borderTop: `1px solid ${theme.colors.border}` }}>
            <p className="text-center text-sm" style={{ color: theme.colors.text.secondary }}>
              Already have an account?{' '}
              <button
                onClick={onSwitchToLogin}
                className="font-semibold transition-colors hover:opacity-80"
                style={{ color: theme.colors.primary }}
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
