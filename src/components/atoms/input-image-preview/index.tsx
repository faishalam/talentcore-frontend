'use client';

import { useCallback, useId, useRef, useState } from 'react';
import { ImageIcon, UploadCloud, Loader2, X, RefreshCw, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

type CInputImagePreviewProps = {
  label?: string;
  required?: boolean;
  description?: string;
  accept?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  /** URL gambar yang sudah ada (mode edit) atau hasil upload */
  value?: string;
  /** Dipanggil saat user pilih file baru yang valid */
  onChangeFile?: (file: File) => void;
  /** Dipanggil saat user hapus gambar */
  onClear?: () => void;
  /** Maksimal ukuran file dalam byte. Default 2MB */
  maxSize?: number;
  /** Sedang upload */
  loading?: boolean;
  /** Tinggi preview (px) */
  height?: number;
  className?: string;
};

const DEFAULT_MAX_SIZE = 2 * 1024 * 1024; // 2 MB

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const CInputImagePreview: React.FC<CInputImagePreviewProps> = ({
  label,
  required,
  description,
  accept = 'image/png,image/jpeg,image/jpg,image/webp',
  disabled,
  error,
  helperText,
  value,
  onChangeFile,
  onClear,
  maxSize = DEFAULT_MAX_SIZE,
  loading = false,
  height = 220,
  className,
}) => {
  const id = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const isInteractionDisabled = disabled || loading;
  const maxSizeMb = (maxSize / (1024 * 1024)).toFixed(0);

  const validateAndEmit = useCallback(
    (file: File | undefined | null) => {
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        toast.error('File harus berupa gambar');
        return;
      }

      if (file.size > maxSize) {
        toast.error(`Ukuran file maksimal ${maxSizeMb}MB (file Anda: ${formatBytes(file.size)})`);
        return;
      }

      onChangeFile?.(file);
    },
    [maxSize, maxSizeMb, onChangeFile],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    validateAndEmit(file);
    // reset agar bisa pilih file yg sama lagi
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (isInteractionDisabled) return;
    const file = e.dataTransfer.files?.[0];
    validateAndEmit(file);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInteractionDisabled) return;
    onClear?.();
  };

  const handleReplace = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInteractionDisabled) return;
    inputRef.current?.click();
  };

  const borderColor = error
    ? 'border-red-500/70'
    : isDragging
      ? 'border-ignite-primary'
      : value
        ? 'border-ignite-primary/40'
        : 'border-ignite-700';

  return (
    <div className={`w-full ${className ?? ''}`}>
      {label && (
        <label htmlFor={id} className="block mb-2 text-xs font-bold text-white tracking-widest">
          {label.replace(/\*$/, '')}
          {(required || label.endsWith('*')) && <span className="text-ignite-primary ml-1">*</span>}
        </label>
      )}

      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          if (!isInteractionDisabled) setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`group relative block w-full overflow-hidden border-2 border-dashed transition-all duration-200 clip-corner bg-ignite-900/40 ${borderColor} ${
          isInteractionDisabled
            ? 'cursor-not-allowed opacity-70'
            : 'cursor-pointer hover:border-ignite-primary/70 hover:bg-ignite-900/60'
        }`}
        style={{ height }}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          hidden
          disabled={isInteractionDisabled}
          onChange={handleChange}
        />

        {/* Decorative corners */}
        <div className="pointer-events-none absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-ignite-primary/30" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-ignite-primary/30" />

        {loading ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-ignite-primary">
            <Loader2 className="animate-spin" size={36} />
            <span className="text-[11px] font-semibold tracking-widest uppercase">
              Mengunggah...
            </span>
          </div>
        ) : value ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="h-full w-full object-contain bg-black/30"
              onError={(e) => {
                (e.target as HTMLImageElement).style.opacity = '0.2';
              }}
            />

            {/* Hover overlay */}
            {!isInteractionDisabled && (
              <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={handleReplace}
                  className="flex items-center gap-2 px-4 py-2 bg-ignite-primary text-white text-[11px] font-bold tracking-widest uppercase clip-corner hover:bg-ignite-primary/80 transition-colors"
                >
                  <RefreshCw size={14} />
                  Ganti
                </button>
                {onClear && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-[11px] font-bold tracking-widest uppercase clip-corner hover:bg-red-700 transition-colors"
                  >
                    <X size={14} />
                    Hapus
                  </button>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <div
              className={`p-4 rounded-full border ${
                isDragging
                  ? 'border-ignite-primary bg-ignite-primary/10'
                  : 'border-ignite-700 bg-ignite-900/50'
              } transition-colors`}
            >
              {isDragging ? (
                <UploadCloud size={28} className="text-ignite-primary" />
              ) : (
                <ImageIcon size={28} className="text-ignite-primary/70" />
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-white tracking-widest uppercase">
                {isDragging ? 'Lepaskan di sini' : description || 'Klik atau drag gambar'}
              </p>
              <p className="text-[10px] text-slate-400 mt-1 tracking-wider">
                PNG, JPG, WEBP &middot; Maks {maxSizeMb}MB
              </p>
            </div>
          </div>
        )}
      </label>

      {/* Helper / error text */}
      <div className="mt-2 min-h-[18px] flex items-center justify-between gap-2">
        {error && helperText ? (
          <p className="flex items-center gap-1 text-[11px] text-red-400">
            <AlertCircle size={12} />
            {helperText}
          </p>
        ) : helperText ? (
          <p className="text-[11px] text-slate-400">{helperText}</p>
        ) : (
          <span />
        )}
        <span className="text-[10px] text-slate-500 tracking-wider">Maks {maxSizeMb}MB</span>
      </div>
    </div>
  );
};

export default CInputImagePreview;
