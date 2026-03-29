'use client';

import React, { useId } from 'react';
import { TextField, TextFieldProps } from '@mui/material';

interface TextAreaProps extends Omit<TextFieldProps, 'multiline'> {
  label: string;
  required?: boolean;
  inputClassName?: string;
  inputFontSize?: number | string; // <— NEW
}

export function TextArea({
  label,
  required = false,
  inputClassName,
  inputFontSize = 12, // <— DEFAULT
  ...props
}: TextAreaProps) {
  const generatedID = useId();
  const id = props.id || generatedID;

  return (
    <div className={props.className}>
      {/* Label */}
      {typeof label === 'string' ? (
        <small>
          <label htmlFor={id} className="font-medium">
            {label.replace(/\*$/, '')}
            {(required || label.endsWith('*')) && <span style={{ color: 'red' }}>*</span>}
          </label>
        </small>
      ) : (
        <small>
          <label htmlFor={id} className="font-medium">
            {label}
          </label>
        </small>
      )}

      {/* TextArea */}
      <TextField
        className={inputClassName}
        multiline
        rows={4}
        fullWidth
        required={required}
        inputProps={{ maxLength: 1000 }}
        variant="outlined"
        {...props}
        value={props.value ?? ''}
        id={id}
        sx={{
          backgroundColor: props?.disabled ? '#F3F4F6' : 'white',
          width: '100%',
          '& .MuiOutlinedInput-root': {
            borderRadius: '6px',
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          // FONT SIZE MASUK KE SINI
          '& .MuiInputBase-input': {
            fontSize: typeof inputFontSize === 'number' ? `${inputFontSize}px` : inputFontSize,
            lineHeight: '1.5rem',
          },
          '& textarea': {
            resize: 'vertical',
          },
          '& .Mui-disabled': {
            backgroundColor: '#F3F4F6',
          },
          ...props.sx,
        }}
      />
    </div>
  );
}
