'use client';

import React, { useId } from 'react';
import { X } from 'lucide-react';

type CInputProps = {
  icon?: React.ReactNode;
  label?: string | React.ReactNode;
  unit?: string;
  unitOptions?: string[];
  onUnitChange?: (unit: string) => void;
  required?: boolean;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  type?: string;
  error?: boolean;
  helperText?: string;
  maxLength?: number;
  onClear?: () => void;
  showClearButton?: boolean;
};

const CInput: React.FC<CInputProps> = ({
  icon,
  label,
  unit,
  unitOptions,
  onUnitChange,
  required,
  className = '',
  inputClassName = '',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  type = 'text',
  error = false,
  helperText,
  maxLength = 257,
  onClear,
  showClearButton = false,
  ...props
}) => {
  const id = useId();

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {label && (
        <div className="mb-2">
          {typeof label === 'string' ? (
            <label htmlFor={id} className="text-xs font-medium text-white uppercase tracking-wide">
              {label.replace(/\*$/, '')}
              {(required || label.endsWith('*')) && <span className="text-[#FF6B00] ml-1">*</span>}
            </label>
          ) : (
            <label htmlFor={id} className="text-xs font-medium text-white">
              {label}
            </label>
          )}
        </div>
      )}

      {/* Input Container */}
      <div className="relative group">
        {/* Icon Left */}
        {icon && (
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-[#444] group-focus-within:text-[#FF6B00] transition-colors">
            {icon}
          </div>
        )}

        {/* Input Field */}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={`
    w-full 
    bg-[#1C1C1C] 
    border 
    ${error ? 'border-red-500' : 'border-[#2A2A2A]'}
    text-white 
    text-xs 
    font-bold 
    tracking-widest 
    ${icon ? 'pl-10' : 'pl-10'}
    ${showClearButton || unit ? 'pr-10' : 'pr-4'}
    py-3 
    outline-none 
    ${error ? 'focus:border-red-500/50' : 'focus:border-[#FF6B00]/50'}
    transition-colors 
    clip-corner
    disabled:opacity-50 
    disabled:cursor-not-allowed
    ${inputClassName}
  `}
          style={{
            textTransform: '',
            letterSpacing: '0.1em',
          }}
          {...props}
        />

        {/* Clear Button */}
        {showClearButton && value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-4 flex items-center text-[#444] hover:text-[#FF6B00] transition-colors"
          >
            <X size={14} />
          </button>
        )}

        {/* Unit Display */}
        {unit && !showClearButton && (
          <div className="absolute inset-y-0 right-4 flex items-center">
            {unitOptions ? (
              <select
                value={unit}
                onChange={(e) => onUnitChange && onUnitChange(e.target.value)}
                className="bg-transparent text-[#444] text-xs font-normal uppercase tracking-wide outline-none border-none cursor-pointer hover:text-[#FF6B00] transition-colors"
                disabled={disabled}
              >
                {unitOptions.map((option) => (
                  <option key={option} value={option} className="bg-[#1C1C1C] text-white">
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-[#444] text-xs font-normal uppercase">{unit}</span>
            )}
          </div>
        )}
      </div>

      {/* Helper Text / Error Message */}
      {helperText && (
        <p className={`mt-1 text-xs ${error ? 'text-red-500' : 'text-[#444]'}`}>{helperText}</p>
      )}
    </div>
  );
};

export default CInput;
