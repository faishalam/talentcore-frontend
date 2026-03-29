'use client';

import { Box, Button, TextField, Typography, Paper, CircularProgress } from '@mui/material';
import { Controller } from 'react-hook-form';
import useLoginPageContext from '../hooks';

const LoginForm = () => {
  const { form, onSubmit, isLoadingLogin } = useLoginPageContext();
  const { control, handleSubmit } = form;

  return (
    <Paper
      elevation={3}
      sx={{
        p: 4,
        width: '100%',
        maxWidth: 420,
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" fontWeight={700} textAlign="center" mb={1}>
        TalentCore
      </Typography>
      <Typography variant="body2" color="text.secondary" textAlign="center" mb={3}>
        Login ke dashboard CMS
      </Typography>

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              error={!!error}
              helperText={error?.message}
              autoComplete="email"
            />
          )}
        />
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <TextField
              {...field}
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              error={!!error}
              helperText={error?.message}
              autoComplete="current-password"
            />
          )}
        />
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isLoadingLogin}
          sx={{ mt: 2 }}
        >
          {isLoadingLogin ? <CircularProgress size={24} color="inherit" /> : 'Login'}
        </Button>
      </Box>
    </Paper>
  );
};

export default LoginForm;
