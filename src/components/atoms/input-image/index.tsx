'use client';
import { Box, Typography, CircularProgress } from '@mui/material';
import { useId } from 'react';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ImageIcon from '@mui/icons-material/Image';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { toast } from 'sonner';

type CInputImageUploadProps = {
  label?: string;
  required?: boolean;
  description?: string;
  subDescription?: string;
  accept?: string;
  disabled?: boolean;
  error?: boolean;
  value?: string;
  onChangeFile?: (file: File) => void;
  height?: number;
  loading?: boolean;
};

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const getFileNameFromUrl = (url?: string) => {
  if (!url) return '';
  return decodeURIComponent(url.split('/').pop() || '');
};

const CInputImageUpload: React.FC<CInputImageUploadProps> = ({
  description,
  subDescription,
  accept = '.jpg,.jpeg,.png',
  disabled,
  error,
  value,
  onChangeFile,
  height = 200,
  loading = false,
}) => {
  const id = useId();
  const fileName = getFileNameFromUrl(value);
  const isDisabled = disabled && !loading;
  const isInteractionDisabled = disabled || loading;

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {/* Image Preview Section - Fixed width & height */}
        <div className="w-full md:w-1/3 flex-shrink-0">
          <label
            htmlFor={id}
            className="block"
            style={{
              pointerEvents: isInteractionDisabled ? 'none' : 'auto',
              cursor: isInteractionDisabled ? 'not-allowed' : 'pointer',
            }}
          >
            <input
              id={id}
              type="file"
              hidden
              accept={accept}
              disabled={isInteractionDisabled}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                if (file.size > MAX_FILE_SIZE) {
                  toast.error('File size must be at most 2MB');
                  e.target.value = '';
                  return;
                }

                onChangeFile?.(file);
              }}
            />
            <Box
              sx={{
                height: height,
                borderRadius: 2,
                border: error
                  ? '2px dashed #ef4444'
                  : isDisabled
                    ? '2px solid #d1d5db'
                    : value
                      ? '2px solid #3b82f6'
                      : '2px dashed #d1d5db',
                backgroundColor: isDisabled ? '#f9fafb' : value ? '#000' : '#f9fafb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                position: 'relative',
                cursor: isInteractionDisabled ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
                opacity: loading ? 0.6 : isDisabled ? 0.7 : 1,
                '&:hover': {
                  borderColor: isInteractionDisabled ? undefined : '#3b82f6',
                  backgroundColor: value
                    ? undefined
                    : loading || isDisabled
                      ? undefined
                      : '#eff6ff',
                },
              }}
            >
              {loading ? (
                <div className="flex flex-col items-center justify-center text-blue-600 p-4">
                  <CircularProgress size={48} thickness={4} sx={{ mb: 2 }} />
                  <Typography
                    variant="caption"
                    color="primary"
                    align="center"
                    className="font-medium"
                  >
                    Mengunggah...
                  </Typography>
                </div>
              ) : value ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={value}
                  alt={fileName || 'Preview'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: isDisabled ? 'grayscale(30%)' : 'none',
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-gray-400 p-4">
                  <ImageIcon
                    sx={{ fontSize: 48, mb: 1, color: isDisabled ? '#9ca3af' : undefined }}
                  />
                  <Typography variant="caption" color="text.secondary" align="center">
                    {isDisabled ? 'Tidak ada gambar' : 'Klik untuk upload'}
                  </Typography>
                </div>
              )}
            </Box>
          </label>
        </div>

        {/* Description Section - Flex with max height */}
        <div
          className="flex-1 flex flex-col justify-start gap-3 overflow-hidden w-full"
          style={{ maxHeight: height }}
        >
          {/* Status or Upload Prompt */}
          <div
            className={`p-3 rounded-lg border-2 flex-shrink-0 ${
              isDisabled
                ? 'bg-gray-50 border-gray-200'
                : loading
                  ? 'bg-blue-50 border-blue-200'
                  : value
                    ? 'bg-green-50 border-green-200'
                    : 'bg-blue-50 border-blue-200 border-dashed'
            }`}
          >
            {loading ? (
              <div className="flex items-start gap-2">
                <CircularProgress size={20} thickness={4} sx={{ flexShrink: 0, mt: 0.2 }} />
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-xs text-gray-900 mb-0.5">
                    Sedang mengunggah file...
                  </div>
                  <div className="text-gray-600 text-xs">Please wait a moment</div>
                </div>
              </div>
            ) : value ? (
              <div className="flex items-center gap-2">
                <CheckCircleIcon
                  sx={{
                    color: isDisabled ? '#9ca3af' : '#10b981',
                    fontSize: 20,
                    flexShrink: 0,
                    mt: 0.2,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-semibold text-xs mb-0.5 ${isDisabled ? 'text-gray-700' : 'text-gray-900'}`}
                  >
                    File uploaded successfully
                  </div>
                  {/* {!isDisabled && (
                    <div
                      className={`text-xs break-all ${isDisabled ? 'text-gray-500' : 'text-gray-600'}`}
                    >
                      {fileName}
                    </div>
                  )} */}
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-2">
                <CloudUploadIcon
                  sx={{
                    color: isDisabled ? '#9ca3af' : '#3b82f6',
                    fontSize: 20,
                    flexShrink: 0,
                    mt: 0.2,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div
                    className={`font-semibold text-xs mb-0.5 ${isDisabled ? 'text-gray-700' : 'text-gray-900'}`}
                  >
                    {description || 'Upload gambar Anda'}
                  </div>
                  <div className={`text-xs ${isDisabled ? 'text-gray-500' : 'text-gray-600'}`}>
                    {isDisabled
                      ? 'Upload tidak tersedia'
                      : 'Klik area di sebelah kiri untuk memilih file'}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* File Requirements - Scrollable if needed */}
          <div
            className={`p-3 rounded-md border flex-1 overflow-hidden w-full ${
              isDisabled
                ? 'bg-gray-50 border-gray-200 opacity-60'
                : loading
                  ? 'bg-gray-50 border-gray-200 opacity-60'
                  : 'bg-gray-50 border-gray-200'
            }`}
          >
            <div className="flex items-start gap-2 mb-2">
              <InfoOutlinedIcon sx={{ color: '#6b7280', fontSize: 16, mt: 0.2, flexShrink: 0 }} />
              <div className="font-medium text-gray-700 text-xs">Persyaratan File</div>
            </div>
            <ul className="list-disc list-inside space-y-1 ml-5">
              <li className="text-gray-600 text-xs">{subDescription || 'Format: JPG, PNG'}</li>
              <li className="text-gray-600 text-xs">Maximum size: 2MB</li>
              <li className="text-gray-600 text-xs">Minimum resolution: 200x200px</li>
            </ul>
          </div>

          {/* Replace File Hint */}
          {value && !loading && !isDisabled && (
            <Typography
              variant="caption"
              className="text-blue-600 cursor-pointer hover:underline text-center text-xs flex-shrink-0"
              onClick={() => document.getElementById(id)?.click()}
            >
              Klik gambar untuk mengganti file
            </Typography>
          )}
        </div>
      </div>

      {error && !isDisabled && (
        <Typography variant="caption" className="text-red-500 mt-2 block flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
          File is required
        </Typography>
      )}
    </div>
  );
};

export default CInputImageUpload;
