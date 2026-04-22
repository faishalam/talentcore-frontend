import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { Info, AlertTriangle, HelpCircle, X, Loader2 } from 'lucide-react';

type ModalType = 'warning' | 'info' | 'confirm';

interface ModalConfig {
  onConfirm?: () => void | Promise<void>;
  onCancel?: () => void;
  message?: string | ReactNode;
  title?: string;
  cancelText?: string;
  confirmText?: string;
  type?: ModalType;
  hideCancelButton?: boolean;
}

interface ModalState extends Required<Omit<ModalConfig, 'onConfirm' | 'onCancel'>> {
  isOpen: boolean;
  isLoading: boolean;
  onConfirm: (() => void | Promise<void>) | null;
  onCancel: (() => void) | null;
}

interface ModalContextType {
  open: (config: ModalConfig) => void;
  close: () => void;
}

const ModalWarningInfoContext = createContext<ModalContextType | undefined>(undefined);

const defaultState: ModalState = {
  isOpen: false,
  isLoading: false,
  onConfirm: null,
  onCancel: null,
  message: 'Are you sure?',
  title: 'Confirmation',
  cancelText: 'Cancel',
  confirmText: 'Confirm',
  type: 'confirm',
  hideCancelButton: false,
};

const modalConfig = {
  warning: {
    title: 'Warning',
    confirmText: 'Continue',
    icon: AlertTriangle,
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-400/10 border border-amber-400/20',
    confirmClass: 'bg-amber-500 hover:bg-amber-600 text-white',
  },
  info: {
    title: 'Information',
    confirmText: 'OK',
    icon: Info,
    iconColor: 'text-ignite-primary',
    iconBg: 'bg-ignite-primary/10 border border-ignite-primary/20',
    confirmClass: 'bg-ignite-primary hover:bg-ignite-primary/80 text-white',
  },
  confirm: {
    title: 'Confirmation',
    confirmText: 'Confirm',
    icon: HelpCircle,
    iconColor: 'text-ignite-secondary',
    iconBg: 'bg-ignite-secondary/10 border border-ignite-secondary/20',
    confirmClass: 'bg-ignite-primary hover:bg-ignite-primary/80 text-white',
  },
};

export const ModalWarningInfoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ModalState>(defaultState);

  const open = useCallback((config: ModalConfig) => {
    const typeConfig = modalConfig[config.type || 'confirm'];

    setState({
      isOpen: true,
      isLoading: false,
      onConfirm: config.onConfirm || null,
      onCancel: config.onCancel || null,
      message: config.message || 'Are you sure?',
      title: config.title || typeConfig.title,
      cancelText: config.cancelText || 'Cancel',
      confirmText: config.confirmText || typeConfig.confirmText,
      type: config.type || 'confirm',
      hideCancelButton: config.hideCancelButton || false,
    });
  }, []);

  const close = useCallback(() => {
    setState(defaultState);
  }, []);

  const handleCancel = useCallback(() => {
    state.onCancel?.();
    close();
  }, [state, close]);

  const handleConfirm = useCallback(async () => {
    if (!state.onConfirm) {
      close();
      return;
    }

    try {
      setState((prev) => ({ ...prev, isLoading: true }));
      await Promise.resolve(state.onConfirm());
      close();
    } catch (error) {
      console.error('Error in modal confirm:', error);
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [state, close]);

  const config = modalConfig[state.type];
  const Icon = config.icon;

  return (
    <ModalWarningInfoContext.Provider value={{ open, close }}>
      {children}
      {state.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/5 backdrop-blur-[1px]" onClick={handleCancel} />

          {/* Modal */}
          <div className="relative w-full max-w-sm bg-ignite-800 border border-ignite-700 shadow-2xl">
            {/* Corner decorations */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-ignite-primary/20 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-ignite-primary/20 pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ignite-700">
              <div className="flex items-center gap-3">
                <div className={`p-1.5 ${config.iconBg}`}>
                  <Icon className={`w-4 h-4 ${config.iconColor}`} />
                </div>
                <h3 className="text-sm font-bold text-white">{state.title}</h3>
              </div>
              <button
                type="button"
                onClick={handleCancel}
                disabled={state.isLoading}
                className="p-1.5 text-slate-400 hover:text-white hover:bg-ignite-700 transition-colors disabled:opacity-50"
              >
                <X size={14} />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-4">
              <p className="text-xs text-slate-300 leading-relaxed">{state.message}</p>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-ignite-700 flex justify-end gap-2">
              {!state.hideCancelButton && (
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={state.isLoading}
                  className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 border border-ignite-600 hover:border-ignite-500 hover:text-white transition-colors disabled:opacity-50"
                >
                  {state.cancelText}
                </button>
              )}

              {state.type !== 'info' && (
                <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={state.isLoading}
                  className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 flex items-center gap-1.5 ${config.confirmClass}`}
                >
                  {state.isLoading && <Loader2 size={12} className="animate-spin" />}
                  {state.isLoading ? 'Processing...' : state.confirmText}
                </button>
              )}

              {state.type === 'info' && (
                <button
                  type="button"
                  onClick={close}
                  disabled={state.isLoading}
                  className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50 ${config.confirmClass}`}
                >
                  {state.confirmText}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </ModalWarningInfoContext.Provider>
  );
};

export const useModalWarningInfo = (): ModalContextType => {
  const context = useContext(ModalWarningInfoContext);
  if (!context) {
    throw new Error('useModalWarningInfo must be used within a ModalWarningInfoProvider');
  }
  return context;
};
