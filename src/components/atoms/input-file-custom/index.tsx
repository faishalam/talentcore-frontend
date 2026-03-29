'use client';

import { Box, Typography, CircularProgress } from '@mui/material';
import { useState, useId, useEffect } from 'react';
import { toast } from 'sonner';

type TCardOptionProps = {
  description: string;
  subDescription?: string;
  icon: React.ReactNode;
  type?: 'button' | 'file';
  accept?: string;
  maxSize?: number;
  disabled?: boolean;
  active?: boolean;
  label?: string | React.ReactNode;
  required?: boolean;
  onClick?: () => void;
  onChangeFile?: (file: File) => void;
  className?: string;
  error?: boolean;
  helperText?: string;
  loading?: boolean; // ✅ NEW
  value?: {
    object_name?: string;
    full_url?: string;
    document_type?: string;
    file_name?: string;
  } | null;
};

const CInputFileCustom: React.FC<TCardOptionProps> = ({
  description,
  subDescription,
  icon,
  type = 'button',
  accept,
  maxSize = 2 * 1024 * 1024,
  disabled,
  active,
  onClick,
  label,
  required,
  onChangeFile,
  className = 'min-h-[200px]',
  error,
  helperText,
  loading = false,
  value,
}) => {
  const [fileName, setFileName] = useState('');
  const reactId = useId();

  useEffect(() => {
    if (value?.file_name) setFileName(value.file_name);
  }, [value?.file_name]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    const file = e.target.files[0];

    if (file.size > maxSize) {
      toast.error('Ukuran file tidak boleh lebih dari 2MB');
      e.target.value = '';
      return;
    }

    onChangeFile?.(file);
  };

  const isDisabled = disabled || loading;

  const cardContent = (
    <Box
      className={className}
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        p: 4,
        borderRadius: '10px',
        border: isDisabled
          ? '1px solid #d1d5db'
          : error
            ? '2px dashed #ef4444'
            : active
              ? '2px dashed #3b82f6'
              : '1px solid #e5e7eb',
        bgcolor: isDisabled ? '#f3f4f6' : error ? '#fef2f2' : active ? '#eff6ff' : '#fff',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        textAlign: 'center',
        opacity: isDisabled ? 0.8 : 1,
        transition: 'all 0.2s ease',
      }}
    >
      {/* 🔥 LOADING OVERLAY */}
      {loading && (
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: 'rgba(255,255,255,0.7)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            borderRadius: '10px',
          }}
        >
          <CircularProgress size={28} />
          <div className="text-xs mt-1">Mengunggah...</div>
        </Box>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>{icon}</Box>

      <Typography variant="h6" fontWeight={600} className="!text-sm text-black">
        {fileName ? `File dipilih: ${fileName}` : 'Belum ada file'}
      </Typography>

      <Typography variant="body2" className="!text-xs text-black">
        {description}
      </Typography>

      {subDescription && (
        <Typography variant="caption" className="!text-xs text-black">
          {subDescription}
        </Typography>
      )}
    </Box>
  );

  return (
    <div className="w-full">
      {typeof label === 'string' ? (
        <small>
          <label className="font-medium text-black">
            {label.replace(/\*$/, '')}
            {(required || label.endsWith('*')) && <span style={{ color: 'red' }}>*</span>}
          </label>
        </small>
      ) : (
        <small>
          <label className="font-medium">{label}</label>
        </small>
      )}

      {type === 'file' ? (
        <label htmlFor={reactId}>
          <input
            id={reactId}
            type="file"
            hidden
            accept={accept || '.pdf'}
            disabled={isDisabled}
            onChange={handleChange}
          />
          {cardContent}
        </label>
      ) : (
        <div onClick={!isDisabled ? onClick : undefined}>{cardContent}</div>
      )}

      {helperText && (
        <Typography variant="caption" color={error ? 'error' : 'text.secondary'}>
          {helperText}
        </Typography>
      )}
    </div>
  );
};

export default CInputFileCustom;
