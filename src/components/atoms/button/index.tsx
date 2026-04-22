'use client';
import { Button, ButtonProps, CircularProgress, styled } from '@mui/material';
import Link from 'next/link';
import { brandColors } from '@/utils/colors';

type TProps = ButtonProps & {
  children?: React.ReactNode;
  href?: string;
  loading?: boolean;
  loadingText?: string;
};

const clipPath =
  'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))';

const StyledButton = styled(Button)({
  '&&': {
    clipPath,
    background: `linear-gradient(to right, ${brandColors.primary}, ${brandColors.secondary})`,
    color: brandColors.bg,
    fontSize: '0.75rem',
    fontWeight: 900,
    // letterSpacing: '0.2em',
    borderRadius: 0,
    transition: 'all 0.15s ease',
    minWidth: 'unset',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '9px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  '&&:hover': {
    background: `linear-gradient(to right, ${brandColors.secondary}, ${brandColors.accent})`,
    boxShadow: `0 0 30px rgba(255,107,0,0.25)`,
    transform: 'scale(1.01)',
  },
  '&&:active': {
    transform: 'scale(0.99)',
  },
  '&&.Mui-disabled': {
    background: `linear-gradient(to right, ${brandColors.primary}, ${brandColors.secondary})`,
    color: brandColors.bg,
    opacity: 0.5,
    pointerEvents: 'none',
  },
});

const StyledOutlineButton = styled(Button)({
  '&&': {
    clipPath,
    background: 'transparent',
    color: '#888888',
    fontSize: '0.75rem',
    fontWeight: 900,
    borderRadius: 0,
    border: `1px solid ${brandColors.border}`,
    transition: 'all 0.15s ease',
    minWidth: 'unset',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '9px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  '&&:hover': {
    background: brandColors.surface,
    borderColor: '#555555',
    color: '#ffffff',
  },
  '&&:active': {
    transform: 'scale(0.99)',
  },
  '&&.Mui-disabled': {
    background: 'transparent',
    color: '#888888',
    opacity: 0.5,
    pointerEvents: 'none',
  },
});

const CButton: React.FC<TProps> = ({ children, href, sx, loading, loadingText, ...props }) => {
  return (
    <StyledButton {...props} {...(href ? { component: Link, href } : {})} disableRipple sx={sx}>
      {loading ? (
        <>
          <CircularProgress size={16} thickness={5} sx={{ color: brandColors.bg }} />
          {loadingText && <span>{loadingText}</span>}
        </>
      ) : (
        children
      )}
    </StyledButton>
  );
};

export const CButtonOutline: React.FC<TProps> = ({
  children,
  href,
  sx,
  loading,
  loadingText,
  ...props
}) => {
  return (
    <StyledOutlineButton
      {...props}
      {...(href ? { component: Link, href } : {})}
      disableRipple
      sx={sx}
    >
      {loading ? (
        <>
          <CircularProgress size={16} thickness={5} sx={{ color: '#888888' }} />
          {loadingText && <span>{loadingText}</span>}
        </>
      ) : (
        children
      )}
    </StyledOutlineButton>
  );
};

export default CButton;
