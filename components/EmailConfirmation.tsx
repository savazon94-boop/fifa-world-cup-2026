'use client';

import { motion } from 'framer-motion';
import { Mail, Calendar, MapPin, Ticket, Package, DollarSign, Clock, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Match } from '@/data/matches';
import { Package as PackageType } from '@/data/packages';
import { format } from 'date-fns';

interface EmailConfirmationProps {
  formData: {
    fullName: string;
    email: string;
    phone: string;
  };
  match?: Match;
  packageData?: PackageType;
  totalAmount: number;
  paymentMethod: string;
  orderId: string;
  onClose: () => void;
}

export default function EmailConfirmation({
  formData,
  match,
  packageData,
  totalAmount,
  paymentMethod,
  orderId,
  onClose,
}: EmailConfirmationProps) {
  const [copied, setCopied] = useState(false);

  const copyOrderId = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const finalOrderId = orderId || `WC2026-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Email Header */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 px-6 py-4 rounded-t-lg">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 rounded-full p-2">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">FIFA World Cup 2026</h3>
              <p className="text-white/80 text-sm">Official Ticket Sales</p>
            </div>
          </div>
        </div>

        {/* Email Content */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* From/To Header */}
            <div className="border-b border-gray-200 pb-4 mb-4">
              <div className="flex justify-between items-start text-sm">
                <div>
                  <p className="text-gray-500">From:</p>
                  <p className="font-semibold">noreply@fifawc2026.com</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500">To:</p>
                  <p className="font-semibold">{formData.email}</p>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-gray-500 text-sm">Date: {format(new Date(), 'EEE, MMM d, yyyy h:mm a')}</p>
              </div>
            </div>

            {/* Email Subject */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Order Confirmation - Transaction Pending
              </h2>
            </div>

            {/* Greeting */}
            <div className="mb-6">
              <p className="text-gray-700 leading-relaxed">
                Dear {formData.fullName},
              </p>
              <p className="text-gray-700 leading-relaxed mt-2">
                Thank you for your purchase! We have received your order and it is currently pending confirmation.
              </p>
            </div>

            {/* Order ID */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Ticket className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="text-sm text-gray-600">Order ID</p>
                    <p className="font-mono font-bold text-gray-900">{finalOrderId}</p>
                  </div>
                </div>
                <button
                  onClick={copyOrderId}
                  className="flex items-center space-x-2 px-3 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Order Details */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Package className="w-5 h-5 mr-2 text-blue-600" />
                Order Details
              </h3>

              {packageData ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <Package className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">{packageData.name}</p>
                        <p className="text-sm text-gray-600 mt-1">{packageData.description}</p>
                      </div>
                    </div>
                  </div>

                  {match && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <Calendar className="w-5 h-5 text-green-600 mt-0.5" />
                        <div className="flex-1">
                          <p className="font-semibold text-gray-900">{match.stage}</p>
                          <p className="text-sm text-gray-600 mt-1 flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {match.venue}, {match.city}
                          </p>
                          <p className="text-sm text-gray-600 mt-1">
                            {format(new Date(match.date), 'EEEE, MMMM d, yyyy')} at {match.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : match ? (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Ticket className="w-5 h-5 text-green-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{match.team1} vs {match.team2}</p>
                      <p className="text-sm text-gray-600 mt-1">{match.stage}</p>
                      <p className="text-sm text-gray-600 mt-1 flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {match.venue}, {match.city}
                      </p>
                      <p className="text-sm text-gray-600 mt-1 flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {format(new Date(match.date), 'EEEE, MMMM d, yyyy')} at {match.time}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Payment Information */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                Payment Information
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-semibold text-gray-900">{paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-bold text-green-600 text-lg">${totalAmount.toFixed(2)} USD</span>
                </div>
              </div>
            </div>

            {/* Status Alert */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
              <div className="flex items-start">
                <Clock className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
                <div>
                  <p className="font-semibold text-yellow-800">Transaction Status: Pending</p>
                  <p className="text-sm text-yellow-700 mt-1">
                    Your payment is being processed. You will receive another email once your transaction is confirmed and your tickets are ready.
                  </p>
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Important Information</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Please keep this order confirmation email for your records.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Your order ID is required for any inquiries about your purchase.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>You will receive your tickets via email once payment is confirmed.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <span>Confirmation typically takes 24-48 hours for bank transfers.</span>
                </li>
              </ul>
            </div>

            {/* Contact Information */}
            <div className="border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-600 mb-2">Need assistance?</p>
              <p className="text-sm text-gray-600">
                Contact us at <a href="mailto:support@fifawc2026.com" className="text-blue-600 hover:underline">support@fifawc2026.com</a> or call <a href="tel:+14167829354" className="text-blue-600 hover:underline">+1 (416) 782-9354</a>
              </p>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 pt-4 mt-6 text-center">
              <p className="text-xs text-gray-500">
                This is an automated message. Please do not reply to this email.
              </p>
              <p className="text-xs text-gray-500 mt-2">
                © 2026 FIFA World Cup 2026 Official Ticket Sales. All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="bg-gray-100 px-6 py-4 rounded-b-lg flex justify-end">
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-green-500 to-blue-500 px-6 py-2 rounded-lg text-white font-semibold hover:shadow-lg transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}
