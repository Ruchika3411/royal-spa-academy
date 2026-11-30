import React, { useState } from 'react';
import { X, Key, Check, AlertCircle, HelpCircle } from 'lucide-react';

export default function RazorpaySettingsModal({ isOpen, onClose, currentConfig, onSaveConfig }) {
  if (!isOpen) return null;

  const [keyId, setKeyId] = useState(currentConfig?.keyId || '');
  const [keySecret, setKeySecret] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!keyId.trim()) {
      setMessage({ text: 'Razorpay Key ID cannot be empty.', type: 'error' });
      return;
    }

    setIsSaving(true);
    setMessage({ text: '', type: '' });

    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyId, keySecret: keySecret || 'dummy_secret_for_ui' }),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({ text: 'Razorpay credentials saved successfully!', type: 'success' });
        if (onSaveConfig) {
          onSaveConfig({
            keyId: data.keyId,
            isCustomKey: data.isCustomKey,
          });
        }
        setTimeout(() => {
          onClose();
        }, 1200);
      } else {
        setMessage({ text: data.error || 'Failed to save configuration.', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Error connecting to backend server.', type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleUseDemo = async () => {
    setKeyId('rzp_test_samplekey123');
    setKeySecret('sample_secret_key_456');
    setIsSaving(true);
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyId: 'rzp_test_samplekey123', keySecret: 'sample_secret_key_456' }),
      });
      const data = await res.json();
      setMessage({ text: 'Switched to Demo Sandbox mode!', type: 'success' });
      if (onSaveConfig) {
        onSaveConfig({ keyId: data.keyId, isCustomKey: false });
      }
      setTimeout(() => onClose(), 1000);
    } catch (err) {
      setMessage({ text: 'Failed to reset.', type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-sage-200">
        <div className="bg-gradient-to-r from-sage-900 to-sage-800 text-white p-6 flex items-center justify-between border-b border-sage-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold-400/20 border border-gold-400/40 flex items-center justify-center text-gold-300">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold">Razorpay Integration Settings</h3>
              <p className="text-xs text-sage-300">Configure Live or Test API credentials</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-sage-400 hover:text-white rounded-full hover:bg-white/10">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-5">
          <div className={`p-3.5 rounded-2xl border text-xs flex items-center justify-between ${
            currentConfig?.isCustomKey
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-gold-50 border-gold-200 text-gold-950'
          }`}>
            <div className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${
                currentConfig?.isCustomKey ? 'bg-emerald-500 animate-pulse' : 'bg-gold-500'
              }`}></span>
              <span className="font-semibold">
                Status: {currentConfig?.isCustomKey ? 'Custom Keys Active' : 'Interactive Sandbox Demo Mode'}
              </span>
            </div>
            <span className="text-[11px] font-mono opacity-80">
              {currentConfig?.keyId ? `${currentConfig.keyId.slice(0, 10)}...` : 'Not configured'}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-sage-800 uppercase tracking-wider mb-1.5">
                Razorpay Key ID (rzp_test_... or rzp_live_...)
              </label>
              <input
                type="text"
                placeholder="rzp_test_1234567890abcdef"
                value={keyId}
                onChange={(e) => setKeyId(e.target.value)}
                className="w-full bg-white border border-sage-300 rounded-xl p-3 text-xs sm:text-sm font-mono text-sage-900 focus:ring-2 focus:ring-sage-600 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-sage-800 uppercase tracking-wider mb-1.5">
                Razorpay Key Secret
              </label>
              <input
                type="password"
                placeholder="Enter your Razorpay Secret Key"
                value={keySecret}
                onChange={(e) => setKeySecret(e.target.value)}
                className="w-full bg-white border border-sage-300 rounded-xl p-3 text-xs sm:text-sm font-mono text-sage-900 focus:ring-2 focus:ring-sage-600 focus:outline-none"
              />
              <span className="text-[11px] text-sage-500 mt-1 block">
                Stored locally on the backend server for HMAC SHA-256 webhook signature verification.
              </span>
            </div>
          </div>

          <div className="bg-spa-50 p-4 rounded-2xl border border-sage-200/80 text-xs text-sage-700 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-sage-900">
              <HelpCircle className="w-3.5 h-3.5 text-sage-600" />
              <span>How to get free Razorpay API Keys:</span>
            </div>
            <ol className="list-decimal pl-4 space-y-1 text-[11px] text-sage-600">
              <li>Sign in to your account at <a href="https://dashboard.razorpay.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-medium">dashboard.razorpay.com</a>.</li>
              <li>Navigate to <b>Settings &gt; API Keys</b>.</li>
              <li>Click <b>Generate Key</b> to copy your Key ID and Key Secret.</li>
              <li>Paste them above and click "Save Credentials".</li>
            </ol>
          </div>

          {message.text && (
            <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}>
              {message.type === 'success' ? <Check className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
              <span>{message.text}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-sage-200">
            <button
              type="button"
              onClick={handleUseDemo}
              className="text-xs text-sage-600 hover:text-sage-900 underline"
            >
              Reset to Demo Mode
            </button>

            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-sage-300 text-sage-700 hover:bg-sage-50 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-sage-800 hover:bg-sage-900 text-white text-xs font-semibold shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Credentials'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
