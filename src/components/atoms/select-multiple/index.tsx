import {
  FormControl,
  FormHelperText,
  InputAdornment,
  MenuItem,
  Select,
  SelectProps,
  Chip,
  Box,
  Button,
  SelectChangeEvent,
} from '@mui/material';
import { useId, useState } from 'react';

type TOption = {
  label: string;
  value: string | number;
};

type MultiValue = string[] | number[];

type TProps = Omit<SelectProps<MultiValue>, 'multiple' | 'value' | 'onChange'> & {
  label?: string;
  placeholder?: string;
  unit?: string;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  startAdornment?: React.ReactNode;
  inputFontSize?: string | number;
  options: TOption[];
  value?: MultiValue;
  onChange?: (value: MultiValue) => void;
};

const CSelectMultiple: React.FC<TProps> = ({
  label,
  placeholder,
  unit,
  disabled,
  required,
  error,
  helperText,
  startAdornment,
  inputFontSize,
  options,
  value = [],
  onChange,
  className,
  ...props
}) => {
  const generatedID = useId();
  const id = props.id || generatedID;
  const [open, setOpen] = useState(false);

  const handleChange = (event: SelectChangeEvent<MultiValue>) => {
    const newValue = event.target.value;
    const parsed: MultiValue =
      typeof newValue === 'string' ? (newValue.split(',') as MultiValue) : newValue;

    onChange?.(parsed);
  };

  return (
    <div className={className}>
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

      <FormControl
        fullWidth
        error={!!error}
        disabled={disabled}
        className={disabled ? 'bg-[#F3F4F6] text-black' : ''}
      >
        <Select
          {...props}
          id={id}
          multiple
          value={value}
          onChange={handleChange}
          open={open}
          onOpen={() => setOpen(true)}
          onClose={() => setOpen(false)}
          displayEmpty
          renderValue={(selected: MultiValue) => {
            if (selected.length === 0) {
              return (
                <span
                  style={{
                    color: '#9ca3af',
                    fontSize: inputFontSize ?? '12px',
                  }}
                >
                  {placeholder || 'Select...'}
                </span>
              );
            }

            return (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'nowrap',
                  gap: 0.5,
                  overflowX: 'auto',
                  overflowY: 'hidden',
                  maxWidth: '100%',
                  '&::-webkit-scrollbar': { height: '4px' },
                  '&::-webkit-scrollbar-track': { background: '#f1f1f1' },
                  '&::-webkit-scrollbar-thumb': {
                    background: '#888',
                    borderRadius: '4px',
                  },
                  '&::-webkit-scrollbar-thumb:hover': { background: '#555' },
                }}
              >
                {selected.map((val) => {
                  const option = options.find((opt) => opt.value === val);
                  return (
                    <Chip
                      key={String(val)}
                      label={option?.label ?? val}
                      size="small"
                      onDelete={() => {
                        const filtered = selected.filter((v) => v !== val) as MultiValue;
                        onChange?.(filtered);
                      }}
                      onMouseDown={(e) => e.stopPropagation()}
                      sx={{
                        fontSize: '10px',
                        height: '20px',
                        flexShrink: 0,
                        '& .MuiChip-deleteIcon': {
                          fontSize: '14px',
                          margin: '0 4px 0 -4px',
                        },
                      }}
                    />
                  );
                })}
              </Box>
            );
          }}
          startAdornment={
            startAdornment ? (
              <InputAdornment position="start">{startAdornment}</InputAdornment>
            ) : undefined
          }
          endAdornment={unit ? <InputAdornment position="end">{unit}</InputAdornment> : undefined}
          sx={{
            height: '36px',
            fontSize: inputFontSize ?? '12px',
            borderRadius: '6px',
            '& .MuiSelect-select': {
              height: '36px',
              padding: '8px 14px',
              display: 'flex',
              alignItems: 'center',
            },
            '& .MuiOutlinedInput-notchedOutline': {
              borderRadius: '6px',
            },
          }}
          MenuProps={{
            anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
            transformOrigin: { vertical: 'top', horizontal: 'left' },
            PaperProps: {
              sx: {
                maxHeight: 300,
                marginTop: '4px',
                '& .MuiMenuItem-root': {
                  fontSize: inputFontSize ?? '12px',
                },
                '& .MuiList-root': { paddingBottom: 0 },
              },
            },
          }}
        >
          {options.map((option) => (
            <MenuItem key={String(option.value)} value={option.value}>
              {option.label}
            </MenuItem>
          ))}

          <Box
            sx={{
              position: 'sticky',
              bottom: 0,
              backgroundColor: 'white',
              borderTop: '1px solid #e5e7eb',
              padding: '8px 16px',
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <Button
              variant="contained"
              size="small"
              onClick={() => setOpen(false)}
              sx={{
                fontSize: '12px',
                textTransform: 'none',
                minWidth: '80px',
              }}
            >
              Selesai
            </Button>
          </Box>
        </Select>

        {helperText && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </div>
  );
};

export default CSelectMultiple;
