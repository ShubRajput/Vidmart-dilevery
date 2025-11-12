import { useState } from 'react';
import { CreditCard, FileText, Truck, AlertCircle, Loader, ArrowLeft, CheckCircle } from 'lucide-react';
import { authAPI, RegistrationPayload } from '../utils/api';
import { theme } from '../theme';

interface RegistrationProps {
  token: string;
  onRegistrationSuccess: () => void;
  onLogout: () => void;
}

export const Registration = ({ token, onRegistrationSuccess, onLogout }: RegistrationProps) => {
  const [formData, setFormData] = useState<RegistrationPayload>({
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    licenseNumber: '',
    vehicleNumber: '',
    vehicleType: 'bike',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await authAPI.register(formData, token);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex flex-col" style={{ backgroundColor: theme.colors.background }}>
        <div
          className="px-6 py-8 text-white flex items-center"
          style={{ backgroundColor: theme.colors.primary }}
        >
          <h1 className="text-3xl font-bold">VidMart</h1>
        </div>

        <div className="flex-1 flex items-center justify-center px-4">
          <div
            className="w-full max-w-sm rounded-2xl p-8 shadow-lg text-center"
            style={{ backgroundColor: theme.colors.surface }}
          >
            <div className="flex justify-center mb-4">
              <div
                className="p-4 rounded-full"
                style={{ backgroundColor: theme.colors.primaryLight }}
              >
                <CheckCircle size={48} style={{ color: theme.colors.primary }} />
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-2" style={{ color: theme.colors.text.primary }}>
              Registration Submitted
            </h2>
            <p className="text-sm mb-6" style={{ color: theme.colors.text.secondary }}>
              Your documents have been submitted for verification. We'll notify you once your account is approved.
            </p>

            <div
              className="p-4 rounded-lg mb-6"
              style={{ backgroundColor: theme.colors.primaryLight }}
            >
              <p className="text-sm font-medium" style={{ color: theme.colors.primary }}>
                Approval usually takes 24-48 hours.
              </p>
            </div>

            <button
              onClick={onRegistrationSuccess}
              className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: theme.colors.primary }}
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: theme.colors.background }}>
      <div
        className="px-6 py-8 text-white flex items-center"
        style={{ backgroundColor: theme.colors.primary }}
      >
        <button onClick={onLogout} className="mr-3">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-3xl font-bold">VidMart</h1>
          <p className="text-sm mt-1" style={{ color: theme.colors.primaryLight }}>
            Complete Registration
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div
          className="w-full max-w-2xl rounded-2xl p-6 shadow-lg"
          style={{ backgroundColor: theme.colors.surface }}
        >
          <h2 className="text-2xl font-bold mb-2" style={{ color: theme.colors.text.primary }}>
            Complete Your Profile
          </h2>
          <p className="text-sm mb-6" style={{ color: theme.colors.text.secondary }}>
            Provide your bank and vehicle details to start deliveries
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

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-4" style={{ color: theme.colors.text.primary }}>
                <CreditCard size={20} className="inline-block mr-2" />
                Bank Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                    Account Number
                  </label>
                  <input
                    type="text"
                    name="accountNumber"
                    value={formData.accountNumber}
                    onChange={handleChange}
                    placeholder="0123456789"
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.background,
                    }}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                    Bank Name
                  </label>
                  <input
                    type="text"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    placeholder="HDFC Bank"
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.background,
                    }}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    name="ifscCode"
                    value={formData.ifscCode}
                    onChange={handleChange}
                    placeholder="HDFC0001234"
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.background,
                    }}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${theme.colors.border}` }} className="pt-6">
              <h3 className="font-bold text-lg mb-4" style={{ color: theme.colors.text.primary }}>
                <FileText size={20} className="inline-block mr-2" />
                License Details
              </h3>
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                  Driving License Number
                </label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  placeholder="MH01AB1234CD1234"
                  className="w-full px-4 py-2 rounded-lg border"
                  style={{
                    borderColor: theme.colors.border,
                    backgroundColor: theme.colors.background,
                  }}
                  required
                />
              </div>
            </div>

            <div style={{ borderTop: `1px solid ${theme.colors.border}` }} className="pt-6">
              <h3 className="font-bold text-lg mb-4" style={{ color: theme.colors.text.primary }}>
                <Truck size={20} className="inline-block mr-2" />
                Vehicle Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                    Vehicle Number
                  </label>
                  <input
                    type="text"
                    name="vehicleNumber"
                    value={formData.vehicleNumber}
                    onChange={handleChange}
                    placeholder="MH 01 AB 1234"
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.background,
                    }}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: theme.colors.text.primary }}>
                    Vehicle Type
                  </label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border"
                    style={{
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.background,
                    }}
                    required
                  >
                    <option value="bike">Bike</option>
                    <option value="scooter">Scooter</option>
                    <option value="car">Car</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-70"
              style={{ backgroundColor: theme.colors.primary }}
            >
              {loading && <Loader size={20} className="animate-spin" />}
              {loading ? 'Submitting...' : 'Submit Registration'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
