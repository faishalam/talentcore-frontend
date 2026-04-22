'use client';

import React, { useId, useState, useRef, useEffect, useCallback } from 'react';
import { Search, ChevronDown, X, Loader2 } from 'lucide-react';

type CAutoCompleteProps<T> = {
  options: T[];
  getOptionLabel?: (option: T) => string;
  isOptionEqualToValue?: (option: T, value: T) => boolean;
  value?: T | null;
  onChange?: (
    event: React.SyntheticEvent | null,
    value: T | null,
    reason?: string,
  ) => void;
  inputValue?: string;
  onInputChange?: (
    event: React.SyntheticEvent | null,
    value: string,
    reason: 'input' | 'reset' | 'clear',
  ) => void;
  label?: string | React.ReactNode;
  required?: boolean;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  className?: string;
  inputClassName?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  showClearButton?: boolean;
  onClear?: () => void;
  variant?: 'search' | 'dropdown';
  loading?: boolean;
  noOptionsText?: string;
  ListboxProps?: {
    onScroll?: (event: React.UIEvent<HTMLUListElement>) => void;
  };
};

const CAutoComplete = <T,>({
  options,
  getOptionLabel,
  isOptionEqualToValue,
  value = null,
  onChange,
  inputValue: controlledInputValue,
  onInputChange,
  label,
  required,
  placeholder = '',
  error = false,
  helperText,
  className = '',
  inputClassName = '',
  icon,
  disabled = false,
  showClearButton = false,
  onClear,
  variant = 'search',
  loading = false,
  noOptionsText = 'Tidak ada data',
  ListboxProps,
}: CAutoCompleteProps<T>) => {
  const id = useId();
  const isDropdown = variant === 'dropdown';
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [internalInputValue, setInternalInputValue] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const getLabel = useCallback(
    (option: T) => (getOptionLabel ? getOptionLabel(option) : String(option)),
    [getOptionLabel],
  );

  const isEqual = useCallback(
    (a: T, b: T) => (isOptionEqualToValue ? isOptionEqualToValue(a, b) : a === b),
    [isOptionEqualToValue],
  );

  // Controlled vs uncontrolled input value
  const isInputControlled = controlledInputValue !== undefined;
  const displayValue = isInputControlled
    ? controlledInputValue
    : isOpen
      ? internalInputValue
      : value
        ? getLabel(value)
        : '';

  // Filter options only when input is uncontrolled (parent handles filtering otherwise)
  const filteredOptions = isInputControlled
    ? options
    : options.filter((opt) =>
        getLabel(opt).toLowerCase().includes(internalInputValue.toLowerCase()),
      );

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
        if (!isInputControlled) {
          setInternalInputValue('');
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [value, getLabel, isInputControlled]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const items = listRef.current.children;
      if (items[highlightedIndex]) {
        items[highlightedIndex].scrollIntoView({ block: 'nearest' });
      }
    }
  }, [highlightedIndex]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (!isInputControlled) {
      setInternalInputValue(val);
    }
    onInputChange?.(e, val, 'input');
    if (!isOpen) setIsOpen(true);
    setHighlightedIndex(-1);
  };

  const handleSelect = (option: T, e?: React.MouseEvent) => {
    onChange?.(e ?? null, option);
    if (!isInputControlled) {
      setInternalInputValue('');
    }
    onInputChange?.(null, getLabel(option), 'reset');
    setIsOpen(false);
    setHighlightedIndex(-1);
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      onChange?.(null, null, 'clear');
    }
    if (!isInputControlled) {
      setInternalInputValue('');
    }
    onInputChange?.(null, '', 'clear');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) setIsOpen(true);
      setHighlightedIndex((prev) =>
        Math.min(prev + 1, filteredOptions.length - 1),
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && highlightedIndex >= 0) {
      e.preventDefault();
      handleSelect(filteredOptions[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const handleFocus = () => {
    if (!disabled) {
      setIsOpen(true);
      if (!isInputControlled) {
        setInternalInputValue('');
      }
    }
  };

  const hasIcon = isDropdown ? !!icon : true;

  return (
    <div className={`w-full ${className}`} ref={containerRef}>
      {/* Label */}
      {label && (
        <div className="mb-2">
          {typeof label === 'string' ? (
            <label
              htmlFor={id}
              className="text-xs font-medium text-white tracking-wide"
            >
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

      {/* Input Container */}
      <div className="relative group">
        {/* Icon Left */}
        {hasIcon && (
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-ignite-gray-800 group-focus-within:text-ignite-primary transition-colors z-10">
            {icon ?? <Search size={14} />}
          </div>
        )}

        {/* Input Field */}
        <input
          id={id}
          ref={inputRef}
          type="text"
          value={displayValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          className={`
            w-full
            bg-ignite-800
            border
            ${error ? 'border-ignite-primary/30' : 'border-ignite-700'}
            text-white
            text-xs
            tracking-widest
            ${hasIcon ? 'pl-10' : 'pl-4'}
            pr-10
            py-3
            outline-none
            ${error ? 'focus:border-red-500/50' : 'focus:border-ignite-primary/50'}
            transition-colors
            clip-corner
            disabled:opacity-50
            disabled:cursor-not-allowed
            ${inputClassName}
          `}
          style={{ letterSpacing: '0.1em' }}
        />

        {/* Right side: clear + chevron */}
        <div className="absolute inset-y-0 right-4 flex items-center gap-1">
          {showClearButton && value && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="text-ignite-gray-800 hover:text-ignite-primary transition-colors"
            >
              <X size={14} />
            </button>
          )}
          {isDropdown && (
            <button
              type="button"
              onClick={() => {
                if (!disabled) {
                  if (isOpen) {
                    setIsOpen(false);
                    setHighlightedIndex(-1);
                  } else {
                    setIsOpen(true);
                    inputRef.current?.focus();
                  }
                }
              }}
              className={`text-ignite-gray-800 hover:text-ignite-primary transition-colors ${
                disabled ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              tabIndex={-1}
            >
              <ChevronDown
                size={14}
                className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
          )}
        </div>

        {/* Dropdown List */}
        {isOpen && !disabled && (
          <ul
            ref={listRef}
            className="absolute z-50 w-full mt-1 bg-ignite-800 border border-ignite-primary/30 shadow-2xl max-h-60 overflow-y-auto"
            onScroll={ListboxProps?.onScroll}
          >
            {filteredOptions.length === 0 && !loading ? (
              <li className="text-ignite-gray-600 text-xs font-black uppercase tracking-widest px-4 py-3">
                {noOptionsText}
              </li>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected = value ? isEqual(option, value) : false;
                const isHighlighted = index === highlightedIndex;
                return (
                  <li
                    key={index}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleSelect(option, e);
                    }}
                    onMouseEnter={() => setHighlightedIndex(index)}
                    className={`
                      text-xs font-black uppercase tracking-widest px-4 py-3
                      border-b border-ignite-gray-950
                      cursor-pointer select-none
                      ${
                        isSelected
                          ? 'bg-ignite-primary/10 text-ignite-primary'
                          : 'text-ignite-gray-600'
                      }
                      ${isHighlighted && !isSelected ? 'bg-black text-white' : ''}
                      hover:bg-black hover:text-white
                    `}
                  >
                    {getLabel(option)}
                  </li>
                );
              })
            )}
            {loading && (
              <li className="flex items-center justify-center gap-2 text-ignite-gray-600 text-xs font-black uppercase tracking-widest px-4 py-3">
                <Loader2 size={12} className="animate-spin" />
                <span>Loading...</span>
              </li>
            )}
          </ul>
        )}
      </div>

      {/* Helper Text / Error Message */}
      {helperText && (
        <p
          className={`mt-1 text-xs ${error ? 'text-ignite-primary' : 'text-ignite-primary'}`}
        >
          *{helperText}
        </p>
      )}
    </div>
  );
};

export default CAutoComplete;
