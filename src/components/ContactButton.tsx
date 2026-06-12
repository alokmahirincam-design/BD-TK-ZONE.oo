/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle, X } from 'lucide-react';
import { useState } from 'react';

interface ContactLink {
  platform: 'telegram' | 'whatsapp' | 'facebook' | 'custom';
  label: string;
  url: string;
  icon?: React.ReactNode;
  color: string;
}

interface ContactButtonProps {
  contactLinks: ContactLink[];
  isOpen?: boolean;
}

export default function ContactButton({ contactLinks, isOpen: initialOpen = false }: ContactButtonProps) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'telegram':
        return '✈️';
      case 'whatsapp':
        return '💬';
      case 'facebook':
        return '📘';
      case 'custom':
        return '📞';
      default:
        return '💬';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'telegram':
        return 'hover:bg-blue-500';
      case 'whatsapp':
        return 'hover:bg-green-500';
      case 'facebook':
        return 'hover:bg-blue-600';
      case 'custom':
        return 'hover:bg-slate-600';
      default:
        return 'hover:bg-slate-600';
    }
  };

  if (!contactLinks || contactLinks.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-28 md:bottom-6 right-6 z-40">
      {/* Expanded Menu */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
          <div className="p-3 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">আমাদের সাথে যোগাযোগ করুন</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">নিচের যেকোনো প্ল্যাটফর্মে আমাদের সাথে কথা বলুন</p>
          </div>
          
          <div className="divide-y divide-slate-100">
            {contactLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-2.5 px-4 py-3 text-xs font-semibold text-white transition-all cursor-pointer ${getPlatformColor(link.platform)}`}
              >
                <span className="text-lg">{getPlatformIcon(link.platform)}</span>
                <div className="text-left">
                  <div className="text-xs font-bold">{link.label}</div>
                  <div className="text-[10px] opacity-90">{link.platform.toUpperCase()}</div>
                </div>
                <span className="ml-auto text-lg">→</span>
              </a>
            ))}
          </div>

          <div className="p-2 bg-slate-50 text-center">
            <p className="text-[10px] text-slate-400 font-mono">
              🕐 সাড়া দেওয়ার সময় ২৪ ঘন্টা
            </p>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold shadow-lg transition-all transform ${
          isOpen
            ? 'bg-slate-600 scale-100 rotate-45'
            : 'bg-teal-600 hover:bg-teal-700 scale-100 hover:scale-110'
        }`}
        title={isOpen ? 'বন্ধ করুন' : 'যোগাযোগ করুন'}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
