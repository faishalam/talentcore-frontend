import { Box } from '@mui/material';
import LoginForm from './components/loginForm';

export default function LoginPage() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <LoginForm />
    </Box>
  );
}
