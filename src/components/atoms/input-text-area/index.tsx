'use client';

import React, { useId } from 'react';

type CTextAreaProps = {
  label?: string | React.ReactNode;
  required?: boolean;
  className?: string;
  inputClassName?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  maxLength?: number;
  rows?: number;
  icon?: React.ReactNode;
};

export function TextArea({
  label,
  required,
  className = '',
  inputClassName = '',
  placeholder = '',
  value = '',
  onChange,
  disabled = false,
  error = false,
  helperText,
  maxLength = 1000,
  rows = 4,
  icon,
}: CTextAreaProps) {
  const id = useId();

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {label && (
        <div className="mb-2">
          {typeof label === 'string' ? (
            <label htmlFor={id} className="text-xs font-medium text-white tracking-wide">
              {label.replace(/\*$/, '')}
              {(required || label.endsWith('*')) && (
                <span className="text-ignite-primary ml-1">*</span>
              )}
            </label>
          ) : (
            <label htmlFor={id} className="text-xs font-medium text-white">
              {label}
            </label>
          )}
        </div>
      )}

      {/* Textarea Container */}
      <div className="relative group">
        {/* Icon */}
        {icon && (
          <div className="absolute top-3 left-4 pointer-events-none text-ignite-gray-800 group-focus-within:text-ignite-primary transition-colors">
            {icon}
          </div>
        )}

        <textarea
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          rows={rows}
          className={`
            w-full
            bg-ignite-800
            border
            ${error ? 'border-ignite-primary/30' : 'border-ignite-700'}
            text-white
            text-xs
            tracking-widest
            ${icon ? 'pl-10' : 'pl-4'}
            pr-4
            py-3
            outline-none
            ${error ? 'focus:border-red-500/50' : 'focus:border-ignite-primary/50'}
            transition-colors
            clip-corner
            resize-y
            disabled:opacity-50
            disabled:cursor-not-allowed
            
            ${inputClassName}
          `}
          style={{ letterSpacing: '0.1em' }}
        />
      </div>

      {/* Helper Text / Error */}
      {helperText && (
        <p className={`mt-1 text-xs ${error ? 'text-ignite-primary' : 'text-ignite-primary'}`}>
          *{helperText}
        </p>
      )}
    </div>
  );
}
