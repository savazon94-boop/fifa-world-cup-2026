'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Smartphone, Wallet, Building2, Copy, Check, Clock } from 'lucide-react';
import { Match } from '@/data/matches';
import { format } from 'date-fns';
import EmailConfirmation from './EmailConfirmation';
import { sendOrderConfirmationEmail } from '@/lib/emailjs';
import { saveOrder, Order } from '@/lib/orders';

interface PaymentFormProps {
  match: Match;
  packagePrice?: number;
  packageData?: any;
  onClose: () => void;
}

type PaymentMethod = 'credit' | 'crypto' | 'sepa' | 'paypal' | null;

const PayPalIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.174 1.351 1.05 3.3.927 4.717-.016.193-.03.384-.042.564-.12 1.811-.22 3.309 1.927 4.214 1.89.784 2.627 2.242 2.918 3.658.343 1.658.14 3.1-.597 4.168-1.138 1.64-3.572 2.556-6.604 2.556h-2.87c-.524 0-.968.382-1.05.9l-1.12 7.596zm14.146-14.4a.477.477 0 0 0-.415.24c-.064.116-.096.195-.138.3a7.923 7.923 0 0 1-1.168 2.049c-.883 1.044-2.215 1.566-3.756 1.566h-2.844c-.266 0-.49.195-.532.457l-.818 5.538h2.793c.266 0 .49-.195.532-.457l.506-3.428a.642.642 0 0 1 .632-.524h.48c2.077 0 3.604-.598 4.427-1.752.618-.86.753-1.857.438-3.061-.18-.867-.575-1.684-1.573-1.684z"/>
  </svg>
);

export default function PaymentForm({ match, packagePrice, packageData, onClose }: PaymentFormProps) {
  const [step, setStep] = useState<'method' | 'personal' | 'crypto-select' | 'payment' | 'otp' | 'processing' | 'success' | 'error' | 'pending' | 'email'>('method');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const [selectedCrypto, setSelectedCrypto] = useState<string>('');
  const [cryptoTimer, setCryptoTimer] = useState(900); // 15 minutes
  const [showEmail, setShowEmail] = useState(false);
  const [orderId, setOrderId] = useState<string>('');

  const generateOrderId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `WC2026-${timestamp}-${random}`;
  };
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
    phone: '',
    idImage: null as File | null,
    // Credit card
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    // OTP
    otp: '',
    // Crypto
    transactionHash: '',
  });

  const paymentMethods = [
    { id: 'credit' as PaymentMethod, name: 'Credit Card', icon: CreditCard, color: 'from-blue-500 to-blue-600' },
    { id: 'crypto' as PaymentMethod, name: 'Cryptocurrency', icon: Wallet, color: 'from-yellow-500 to-orange-500' },
    { id: 'sepa' as PaymentMethod, name: 'SEPA Transfer', icon: Building2, color: 'from-blue-600 to-indigo-700' },
    { id: 'paypal' as PaymentMethod, name: 'PayPal', icon: PayPalIcon, color: 'from-blue-400 to-blue-500' },
  ];

  const cryptoAddresses: Record<string, string> = {
    'TRC20 USDT': 'TD3hwSvit2U4Qw61JyhoL8XfzUo49NkpWJ',
    'ERC20 USDT': '0xa2b07Faa7E82Ab188880348ae2Db85E7A65272CF',
    'BTC': 'bc1qdm0u9ah0n9gp24wrxwe0fzhjyr4cll2cmr6pwv',
    'Solana': 'F2hLTFGXT51cuDBBHzPd3hxQDJqqo5vqxWcELuEnBYs2',
    'ETH': '0xa2b07Faa7E82Ab188880348ae2Db85E7A65272CF',
  };

  const totalAmount = packagePrice || match.price;

  // Timer countdown for crypto payment
  useEffect(() => {
    if (step === 'payment' && paymentMethod === 'crypto' && cryptoTimer > 0) {
      const interval = setInterval(() => {
        setCryptoTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [step, paymentMethod, cryptoTimer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const validateCardNumber = (cardNumber: string): boolean => {
    const cleaned = cardNumber.replace(/\s/g, '');
    // Visa starts with 4, Mastercard starts with 5
    const isVisa = /^4/.test(cleaned);
    const isMastercard = /^5[1-5]/.test(cleaned);
    return (isVisa || isMastercard) && cleaned.length >= 13 && cleaned.length <= 19;
  };

  const handleMethodSelect = (method: PaymentMethod) => {
    setPaymentMethod(method);
    setStep('personal');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    if (name === 'idImage' && files && files[0]) {
      setFormData({ ...formData, idImage: files[0] });
    } else if (name === 'cardNumber') {
      // Format card number with spaces
      const formatted = value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim();
      setFormData({ ...formData, [name]: formatted });
    } else if (name === 'expiryDate') {
      // Format expiry date MM/YY
      const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
      setFormData({ ...formData, [name]: formatted });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handlePersonalInfoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'crypto') {
      setStep('crypto-select');
    } else if (paymentMethod === 'paypal') {
      setStep('payment');
    } else if (paymentMethod === 'credit') {
      setStep('payment');
    } else if (paymentMethod === 'sepa') {
      setStep('payment');
    }
  };

  const handleCryptoSelect = (crypto: string) => {
    setSelectedCrypto(crypto);
    setCryptoTimer(900); // Reset timer to 15 minutes
    setStep('payment');
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const saveOrderToStorage = async (orderId: string, status: 'pending' | 'accepted') => {
    try {
      let idImageData: string | undefined;
      let idImageName: string | undefined;

      if (formData.idImage) {
        idImageData = await fileToBase64(formData.idImage);
        idImageName = formData.idImage.name;
      }

      const packageTicket = packageData 
        ? packageData.name 
        : `${match.team1} vs ${match.team2} - ${match.stage}`;

      const order: Order = {
        id: orderId,
        email: formData.email,
        fullName: formData.fullName,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        orderDate: new Date().toISOString(),
        packageTicket: packageTicket,
        matchId: match.id,
        packageId: packageData?.id,
        amount: totalAmount,
        paymentMethod: selectedMethod?.name || paymentMethod || 'Unknown',
        status: status,
        idImageData: idImageData,
        idImageName: idImageName,
        transactionHash: paymentMethod === 'crypto' ? formData.transactionHash : undefined,
        matchDetails: {
          team1: match.team1,
          team2: match.team2,
          stage: match.stage,
          venue: match.venue,
          city: match.city,
          date: match.date,
          time: match.time,
        },
      };

      await saveOrder(order);
    } catch (error) {
      console.error('Failed to save order:', error);
    }
  };

  const sendEmailConfirmation = async (orderId: string) => {
    if (!formData.email || !formData.fullName) return;
    
    try {
      await sendOrderConfirmationEmail({
        toEmail: formData.email,
        toName: formData.fullName,
        orderId: orderId,
        matchDetails: match ? `${match.team1} vs ${match.team2} - ${match.stage}` : 'N/A',
        venue: match ? `${match.venue}, ${match.city}` : 'N/A',
        matchDate: match ? format(new Date(match.date), 'EEEE, MMMM d, yyyy \'at\' HH:mm') : 'N/A',
        packageName: packageData?.name,
        paymentMethod: selectedMethod?.name || paymentMethod || 'Unknown',
        totalAmount: totalAmount,
      });
    } catch (error) {
      console.error('Failed to send email:', error);
    }
  };

  const showSuccessWithEmail = async () => {
    const newOrderId = generateOrderId();
    setOrderId(newOrderId);
    await saveOrderToStorage(newOrderId, 'pending');
    setTimeout(() => {
      setStep('success');
      sendEmailConfirmation(newOrderId);
      setTimeout(() => setShowEmail(true), 500);
    }, 2000);
  };

  const showPendingWithEmail = async () => {
    const newOrderId = generateOrderId();
    setOrderId(newOrderId);
    await saveOrderToStorage(newOrderId, 'pending');
    setTimeout(() => {
      setStep('pending');
      sendEmailConfirmation(newOrderId);
      setTimeout(() => setShowEmail(true), 500);
    }, 2000);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'credit') {
      if (!validateCardNumber(formData.cardNumber)) {
        alert('Please enter a valid Visa or Mastercard number');
        return;
      }
      setStep('otp');
    } else if (paymentMethod === 'crypto') {
      if (!formData.transactionHash) {
        alert('Please enter the transaction hash');
        return;
      }
      setStep('processing');
      const newOrderId = generateOrderId();
      setOrderId(newOrderId);
      saveOrderToStorage(newOrderId, 'pending');
      setTimeout(() => {
        setStep('pending'); // Show pending instead of success for crypto
        sendEmailConfirmation(newOrderId);
        setTimeout(() => setShowEmail(true), 500);
      }, 3000);
    } else if (paymentMethod === 'sepa') {
      setStep('processing');
      showPendingWithEmail();
    } else {
      setStep('processing');
      showSuccessWithEmail();
    }
  };

  const handleOTPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    // Simulate network failure
    setTimeout(() => {
      setStep('error');
    }, 2000);
  };

  const handleOTPResubmit = async () => {
    setStep('processing');
    await showSuccessWithEmail();
  };

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAddress(key);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const selectedMethod = paymentMethods.find(m => m.id === paymentMethod);

  return (
    <div className="mt-6">
      <AnimatePresence mode="wait">
        {step === 'method' && (
          <motion.div
            key="method"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <h4 className="text-xl font-semibold mb-4">Select Payment Method</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <motion.button
                    key={method.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleMethodSelect(method.id)}
                    className={`p-4 rounded-lg border-2 border-white/20 bg-gradient-to-r ${method.color} hover:border-white/40 transition-all text-left`}
                  >
                    <Icon className="w-6 h-6 mb-2" />
                    <div className="font-semibold">{method.name}</div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {step === 'personal' && selectedMethod && (
          <motion.form
            key="personal"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handlePersonalInfoSubmit}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('method')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">Personal Information</span>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                required
                value={formData.dateOfBirth}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="john.doe@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                ID Document (Passport, Driver's License, or ID Card)
              </label>
              <input
                type="file"
                name="idImage"
                accept="image/*"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-green-500 file:text-white hover:file:bg-green-600"
              />
              {formData.idImage && (
                <p className="mt-2 text-sm text-gray-400">Selected: {formData.idImage.name}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all mt-4"
            >
              Continue
            </button>
          </motion.form>
        )}

        {step === 'crypto-select' && (
          <motion.div
            key="crypto-select"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('personal')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">Select Cryptocurrency</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {Object.keys(cryptoAddresses).map((crypto) => (
                <button
                  key={crypto}
                  onClick={() => handleCryptoSelect(crypto)}
                  className="p-4 bg-white/5 border border-white/10 rounded-lg hover:border-yellow-500/50 hover:bg-white/10 transition-all text-left"
                >
                  <div className="font-semibold text-lg">{crypto}</div>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'payment' && paymentMethod === 'crypto' && selectedCrypto && (
          <motion.div
            key="crypto"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('crypto-select')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">{selectedCrypto} Payment</span>
            </div>

            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-red-200 font-semibold">Time Remaining</span>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-red-400" />
                  <span className="text-red-200 font-mono text-lg">{formatTime(cryptoTimer)}</span>
                </div>
              </div>
              <p className="text-xs text-red-100">
                Complete your payment within the time limit or the address will expire.
              </p>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-4">
              <p className="text-sm text-yellow-200 mb-2">
                Send exactly <strong>${totalAmount} USD</strong> worth of {selectedCrypto} to:
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{selectedCrypto}</span>
                <button
                  onClick={() => copyToClipboard(cryptoAddresses[selectedCrypto], selectedCrypto)}
                  className="flex items-center space-x-1 text-sm text-green-400 hover:text-green-300"
                >
                  {copiedAddress === selectedCrypto ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
              <div className="bg-black/30 rounded p-3 font-mono text-sm break-all">
                {cryptoAddresses[selectedCrypto]}
              </div>
            </div>

            <form onSubmit={handlePaymentSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Transaction Hash</label>
                <input
                  type="text"
                  name="transactionHash"
                  required
                  value={formData.transactionHash}
                  onChange={handleInputChange}
                  placeholder="Paste your transaction hash here"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <p className="text-xs text-gray-400 mt-1">
                  After sending the payment, paste the transaction hash from your wallet
                </p>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Confirm Payment
              </button>
            </form>
          </motion.div>
        )}

        {step === 'payment' && paymentMethod === 'credit' && (
          <motion.form
            key="credit"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handlePaymentSubmit}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('personal')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">Card Details (Visa/Mastercard only)</span>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                required
                value={formData.cardNumber}
                onChange={handleInputChange}
                maxLength={19}
                className={`w-full px-4 py-2 bg-white/10 border rounded-lg focus:outline-none focus:ring-2 ${
                  formData.cardNumber && !validateCardNumber(formData.cardNumber)
                    ? 'border-red-500 focus:ring-red-500'
                    : 'border-white/20 focus:ring-green-500'
                }`}
                placeholder="1234 5678 9012 3456"
              />
              {formData.cardNumber && !validateCardNumber(formData.cardNumber) && (
                <p className="text-xs text-red-400 mt-1">Only Visa and Mastercard are accepted</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Cardholder Name</label>
              <input
                type="text"
                name="cardName"
                required
                value={formData.cardName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="JOHN DOE"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Expiry Date</label>
                <input
                  type="text"
                  name="expiryDate"
                  required
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  maxLength={5}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="MM/YY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CVV</label>
                <input
                  type="text"
                  name="cvv"
                  required
                  value={formData.cvv}
                  onChange={handleInputChange}
                  maxLength={4}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="123"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-green-400">${totalAmount}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Continue to Verification
              </button>
            </div>
          </motion.form>
        )}

        {step === 'payment' && paymentMethod === 'sepa' && (
          <motion.form
            key="sepa"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handlePaymentSubmit}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('personal')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">SEPA Transfer Details</span>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
              <p className="text-sm text-blue-200 font-semibold mb-2">Transfer Instructions</p>
              <div className="text-sm text-blue-100 space-y-1">
                <p><strong>Beneficiary Name:</strong> FIFA World Cup 2026 Tickets</p>
                <p><strong>IBAN:</strong> GB82 WEST 1234 5698 7654 32</p>
                <p><strong>BIC/SWIFT:</strong> WESTGB22</p>
                <p><strong>Bank:</strong> Westpac Banking Corporation</p>
                <p><strong>Amount:</strong> ${totalAmount} USD</p>
                <p><strong>Reference:</strong> WC2026-{match.id}</p>
              </div>
            </div>

            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-sm text-gray-300 mb-4">
                Please complete the SEPA transfer using the details above. Your booking will be confirmed once payment is received.
              </p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-green-400">${totalAmount}</span>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Confirm Transfer Details
              </button>
            </div>
          </motion.form>
        )}

        {step === 'payment' && paymentMethod === 'paypal' && (
          <motion.div
            key="paypal"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('personal')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">PayPal Payment</span>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 mb-4 text-center">
              <p className="text-sm text-blue-200 mb-4">
                Pay with PayPal to: <strong>montecarloshopmarket@gmail.com</strong>
              </p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-green-400">${totalAmount}</span>
              </div>
              <form action="https://www.paypal.com/cgi-bin/webscr" method="post" target="_blank">
                <input type="hidden" name="cmd" value="_xclick" />
                <input type="hidden" name="business" value="montecarloshopmarket@gmail.com" />
                <input type="hidden" name="item_name" value={`FIFA World Cup 2026 Ticket - ${match.stage}`} />
                <input type="hidden" name="amount" value={totalAmount.toString()} />
                <input type="hidden" name="currency_code" value="USD" />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-400 to-blue-500 px-6 py-4 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <PayPalIcon className="w-6 h-6" />
                  <span>Pay with PayPal</span>
                </button>
              </form>
            </div>
          </motion.div>
        )}

        {step === 'otp' && (
          <motion.form
            key="otp"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handleOTPSubmit}
            className="space-y-4"
          >
            <div className="flex items-center space-x-2 mb-4">
              <button
                type="button"
                onClick={() => setStep('payment')}
                className="text-gray-400 hover:text-white"
              >
                ← Back
              </button>
              <span className="text-gray-400">|</span>
              <span className="font-semibold">OTP Verification</span>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
              <div className="flex items-start space-x-3">
                <Smartphone className="w-5 h-5 text-blue-400 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-200 font-semibold mb-1">Verification Code Sent</p>
                  <p className="text-xs text-blue-100">
                    We've sent a 6-digit verification code to your phone number ending in {formData.phone.slice(-4)}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Enter Verification Code</label>
              <input
                type="text"
                name="otp"
                required
                value={formData.otp}
                onChange={handleInputChange}
                maxLength={6}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-center text-2xl tracking-widest font-mono"
                placeholder="000000"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Verify & Complete Payment
            </button>

            <button
              type="button"
              className="w-full text-sm text-gray-400 hover:text-white"
              onClick={() => {
                alert('Verification code resent!');
              }}
            >
              Resend Code
            </button>
          </motion.form>
        )}

        {step === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Processing Payment...</h4>
            <p className="text-gray-400">Please wait while we process your transaction</p>
          </motion.div>
        )}

        {step === 'error' && (
          <motion.div
            key="error"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.div>
            <h4 className="text-2xl font-bold mb-2 text-red-400">Failed to Reach Network</h4>
            <p className="text-gray-400 mb-6">We couldn't verify your code. Please try again.</p>
            <button
              onClick={() => {
                setStep('processing');
                const newOrderId = generateOrderId();
                setOrderId(newOrderId);
                setTimeout(() => {
                  setStep('success');
                  sendEmailConfirmation(newOrderId);
                  setTimeout(() => setShowEmail(true), 500);
                }, 2000);
              }}
              className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all mr-2"
            >
              Try Again
            </button>
            <button
              onClick={() => setStep('payment')}
              className="bg-gray-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-all"
            >
              Go Back
            </button>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </motion.div>
            <h4 className="text-2xl font-bold mb-2">Payment Successful!</h4>
            <p className="text-gray-400 mb-6">Your tickets have been confirmed. A confirmation email has been sent to {formData.email}.</p>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Close
            </button>
          </motion.div>
        )}

        {step === 'pending' && (
          <motion.div
            key="pending"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </motion.div>
            <h4 className="text-2xl font-bold mb-2 text-yellow-400">
              {paymentMethod === 'crypto' ? 'Pending Transaction' : 'Payment Waiting for Confirmation'}
            </h4>
            <p className="text-gray-300 mb-4">
              {paymentMethod === 'crypto' 
                ? 'Your cryptocurrency transaction is pending confirmation. Your order details are below.'
                : 'Your payment is being processed and waiting for confirmation.'}
            </p>
            {paymentMethod === 'crypto' && formData.transactionHash && (
              <div className="bg-gray-800/50 border border-yellow-500/30 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-400 mb-1">Transaction Hash:</p>
                <p className="font-mono text-sm text-yellow-400 break-all">{formData.transactionHash}</p>
              </div>
            )}
            <p className="text-gray-400 mb-6 text-sm">
              Please check your email ({formData.email}) for further instructions. We will notify you once your payment has been confirmed and your tickets are ready.
            </p>
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {showEmail && (
        <EmailConfirmation
          formData={{
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
          }}
          match={match}
          packageData={packageData}
          totalAmount={totalAmount}
          paymentMethod={selectedMethod?.name || paymentMethod || 'Unknown'}
          orderId={orderId}
          onClose={() => {
            setShowEmail(false);
            onClose();
          }}
        />
      )}
    </div>
  );
}