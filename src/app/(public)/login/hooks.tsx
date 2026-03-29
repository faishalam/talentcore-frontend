'use client';

import { createContext, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import useLogin from '@/services/auth/useLogin';
import { authServices } from '@/services/authServices';
import { loginFormSchema, TLoginForm } from './validator';

const useLoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/admin/dashboard';

  const form = useForm<TLoginForm>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { mutate: mutateLogin, isPending: isLoadingLogin } = useLogin({
    onSuccess: (data) => {
      authServices.setAccessToken(data.accessToken);
      toast.success('Login berhasil');
      router.push(callbackUrl);
    },
    onError: (error) => {
      toast.error(error as string);
    },
  });

  const onSubmit = (data: TLoginForm) => {
    mutateLogin(data);
  };

  return {
    form,
    onSubmit,
    isLoadingLogin,
  };
};

const LoginPageContext = createContext<ReturnType<typeof useLoginPage> | undefined>(undefined);

export const LoginPageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useLoginPage();
  return <LoginPageContext.Provider value={value}>{children}</LoginPageContext.Provider>;
};

export const useLoginPageContext = () => {
  const context = useContext(LoginPageContext);
  if (context === undefined) {
    throw new Error('LoginPageContext must be used within LoginPageProvider');
  }
  return context;
};

export default useLoginPageContext;
