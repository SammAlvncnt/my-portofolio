/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type,
  onClose,
  duration = 5000
}) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: {
      container: 'bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-200 dark:border-emerald-850 text-emerald-800 dark:text-emerald-200',
      icon: 'text-emerald-500 dark:text-emerald-400'
    },
    error: {
      container: 'bg-rose-50 dark:bg-rose-950/90 border border-rose-200 dark:border-rose-850 text-rose-800 dark:text-rose-200',
      icon: 'text-rose-500 dark:text-rose-400'
    }
  };

  const activeStyle = styles[type];

  return (
    <div
      role="alert"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl transition-all duration-300 transform translate-y-0 scale-100 animate-in slide-in-from-bottom-5 ${activeStyle.container}`}
    >
      <div className="flex-shrink-0">
        {type === 'success' ? (
          <CheckCircle2 className={`w-5 h-5 ${activeStyle.icon}`} />
        ) : (
          <AlertCircle className={`w-5 h-5 ${activeStyle.icon}`} />
        )}
      </div>

      <p className="text-sm font-semibold tracking-wide font-sans">{message}</p>

      <button
        onClick={onClose}
        className="flex-shrink-0 p-1 rounded-md text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
};
