'use client';

import { Search, X } from 'lucide-react';

type PublicSearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
};

const PublicSearchInput: React.FC<PublicSearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}) => {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <Search
          size={14}
          className="text-ignite-gray-800 group-focus-within:text-ignite-primary transition-colors"
        />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-ignite-800 border border-ignite-700 text-white text-xs font-bold uppercase tracking-widest placeholder:text-ignite-gray-800 placeholder:normal-case placeholder:font-normal placeholder:tracking-normal pl-10 pr-10 py-3 outline-none focus:border-ignite-primary/50 transition-colors clip-corner"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-4 flex items-center text-ignite-gray-800 hover:text-ignite-primary transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default PublicSearchInput;
