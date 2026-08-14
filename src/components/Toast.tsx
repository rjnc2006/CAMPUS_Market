import React from 'react';
import { CheckCircle2, AlertCircle, Sparkles, X, Info } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error' | 'ai';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto p-4 rounded-2xl shadow-xl border backdrop-blur-md flex items-start gap-3 animate-in slide-in-from-bottom-5 duration-200 ${
            t.type === 'success'
              ? 'bg-emerald-950/90 text-white border-emerald-500/30'
              : t.type === 'ai'
              ? 'bg-indigo-950/90 text-white border-indigo-500/30'
              : t.type === 'error'
              ? 'bg-rose-950/90 text-white border-rose-500/30'
              : 'bg-slate-900/90 text-white border-slate-700'
          }`}
        >
          <div className="shrink-0 mt-0.5">
            {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
            {t.type === 'ai' && <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />}
            {t.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400" />}
            {t.type === 'info' && <Info className="w-5 h-5 text-sky-400" />}
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold leading-tight">{t.title}</h4>
            {t.description && (
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">{t.description}</p>
            )}
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="text-slate-400 hover:text-white p-0.5 rounded-lg shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
