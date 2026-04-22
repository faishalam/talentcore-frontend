'use client';
import Cookies from 'js-cookie';
import { zodResolver } from '@hookform/resolvers/zod';
import { createContext, useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { loginFormSchema, TLoginForm } from './validator';
import { Schema } from 'zod';
import useLogin from '@/services/auth/useLogin';
import { AuthServices } from '@/services/authServices';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const useLoginPublic = () => {
  const router = useRouter();
  const [rememberMe, setRememberMe] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('rememberMe') === 'true';
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TLoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email:
        typeof window !== 'undefined' && localStorage.getItem('rememberMe') === 'true'
          ? localStorage.getItem('savedEmail') || ''
          : '',
      password: '',
    },
  });

  const { mutate: mutateLogin, isPending: isLoadingMutateLogin } = useLogin({
    onSuccess: (data) => {
      Cookies.set('accessToken', data.access_token, { expires: 1 });
      Cookies.set('refreshToken', data.refresh_token, { expires: 7 });
      toast.success(`Welcome back, ${data.user.username}!`);
      router.push('/admin/dashboard');
    },
    onError: (error) => {
      const msg = (error as { message?: string })?.message || 'Login failed';
      toast.error(msg);
    },
  });

  const onSubmit = (data: TLoginForm) => {
    if (rememberMe) {
      localStorage.setItem('savedEmail', data.email);
    }
    mutateLogin(data);
  };

  return {
    control,
    register,
    handleSubmit,
    errors,
    onSubmit,
    rememberMe,
    setRememberMe,
    isLoadingMutateLogin,
    formState: { errors },
  };
};

const LoginPublicContext = createContext<ReturnType<typeof useLoginPublic> | undefined>(undefined);
export const LoginPublicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useLoginPublic();
  return <LoginPublicContext.Provider value={value}>{children}</LoginPublicContext.Provider>;
};
export const useLoginPublicContext = () => {
  const context = useContext(LoginPublicContext);
  if (!context) throw new Error('LoginPublicContext must be used within LoginPublicProvider');
  return context;
};
export default useLoginPublicContext;
