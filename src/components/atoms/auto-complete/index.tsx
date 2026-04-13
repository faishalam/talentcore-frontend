'use client';

import React, { useId } from 'react';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { Search, ChevronDown, X } from 'lucide-react';

type CAutoCompleteProps<T> = Omit<AutocompleteProps<T, false, false, false>, 'renderInput'> & {
  label?: string | React.ReactNode;
  required?: boolean;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  className?: string;
  inputClassName?: string;
  icon?: React.ReactNode;
  unit?: string;
  disabled?: boolean;
  showClearButton?: boolean;
  onClear?: () => void;
  variant?: 'search' | 'dropdown';
};

const CAutoComplete = <T,>({
  label,
  required,
  placeholder = '',
  error = false,
  helperText,
  className = '',
  inputClassName = '',
  icon,
  unit,
  disabled = false,
  showClearButton = false,
  onClear,
  variant = 'search',
  value,
  onChange,
  ...props
}: CAutoCompleteProps<T>) => {
  const id = useId();
  const isDropdown = variant === 'dropdown';

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else if (onChange) {
      //eslint-disable-next-line @typescript-eslint/no-explicit-any
      onChange(null as any, null as any, 'clear');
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
        {/* Icon */}
        {!isDropdown && (
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-[#444] group-focus-within:text-[#FF6B00]">
            {icon ?? <Search size={14} />}
          </div>
        )}

        <Autocomplete
          {...props}
          id={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          popupIcon={<ChevronDown size={14} />}
          componentsProps={{
            paper: {
              className: `
                bg-[#1C1C1C] 
                border border-[#FF6B00]/30 
                shadow-2xl mt-1
              `,
            },
          }}
          renderOption={(optionProps, option) => {
            const { key, ...rest } = optionProps;
            return (
              <li
                key={key}
                {...rest}
                className="
                  text-[#666]
                  text-xs
                  font-black
                  uppercase
                  tracking-widest
                  px-4 py-3
                  border-b border-[#222]
                  hover:bg-black hover:text-white
                  aria-selected:bg-[#FF6B00]/10
                  aria-selected:text-[#FF6B00]
                "
              >
                {props.getOptionLabel ? props.getOptionLabel(option) : String(option)}
              </li>
            );
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              placeholder={placeholder}
              variant="outlined"
              InputProps={{
                ...params.InputProps,
                className: `
                  w-full
                  bg-[#1C1C1C]
                  border
                  ${error ? 'border-red-500' : 'border-[#2A2A2A]'}
                  text-white
                  text-xs
                  font-bold
                  uppercase
                  tracking-widest
                  ${isDropdown ? 'pl-4' : 'pl-10'}
                  ${showClearButton || unit ? 'pr-10' : 'pr-4'}
                  py-3
                  outline-none
                  ${error ? 'focus-within:border-red-500/50' : 'focus-within:border-[#FF6B00]/50'}
                  transition-colors
                  clip-corner
                  ${inputClassName}
                `,
                endAdornment: (
                  <>
                    {/* Unit */}
                    {unit && !showClearButton && (
                      <span className="text-[#444] text-xs uppercase mr-2">{unit}</span>
                    )}

                    {/* Clear */}
                    {showClearButton && value && !disabled && (
                      <button
                        type="button"
                        onClick={handleClear}
                        className="text-[#444] hover:text-[#FF6B00] mr-2"
                      >
                        <X size={14} />
                      </button>
                    )}

                    {params.InputProps.endAdornment}
                  </>
                ),
              }}
            />
          )}
        />
      </div>

      {/* Helper */}
      {helperText && (
        <p className={`mt-1 text-xs ${error ? 'text-red-500' : 'text-[#444]'}`}>{helperText}</p>
      )}
    </div>
  );
};

export default CAutoComplete;
