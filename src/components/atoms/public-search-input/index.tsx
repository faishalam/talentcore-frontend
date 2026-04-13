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
          className="text-[#444] group-focus-within:text-[#FF6B00] transition-colors"
        />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-xs font-bold uppercase tracking-widest placeholder:text-[#444] placeholder:normal-case placeholder:font-normal placeholder:tracking-normal pl-10 pr-10 py-3 outline-none focus:border-[#FF6B00]/50 transition-colors clip-corner"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-4 flex items-center text-[#444] hover:text-[#FF6B00] transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default PublicSearchInput;
