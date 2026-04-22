import CInput from '@/components/atoms/input';
import { Crosshair, Eye, EyeOff, Mail, Shield, Target, Trophy, Zap } from 'lucide-react';
import { useState } from 'react';
import { Controller } from 'react-hook-form';
import useLoginPublicContext from '../hooks';
import CButton from '@/components/atoms/button';

export default function RightPanel() {
  const {
    control,
    handleSubmit,
    formState: { errors },
    rememberMe,
    setRememberMe,
    onSubmit,
    isLoadingMutateLogin,
  } = useLoginPublicContext();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  return (
    <>
      <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 relative">
        {/* Background subtle */}
        <div className="absolute inset-0 bg-ignite-800" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-ignite-primary/3 blur-[120px] rounded-full lg:hidden" />

        {/* Separator line for lg */}
        <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[1px] bg-ignite-700" />

        {/* Corner decorations */}
        <div className="absolute top-6 right-6 hidden lg:block">
          <div className="w-12 h-[1px] bg-gradient-to-l from-ignite-primary/30 to-transparent" />
          <div className="w-[1px] h-12 bg-gradient-to-b from-ignite-primary/30 to-transparent absolute right-0" />
        </div>
        <div className="absolute bottom-6 left-6 hidden lg:block">
          <div className="w-12 h-[1px] bg-gradient-to-r from-ignite-accent/20 to-transparent" />
          <div className="w-[1px] h-12 bg-gradient-to-t from-ignite-accent/20 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-full bg-ignite-900/30 rounded-lg px-10 py-10">
          {/* Mobile-only logo */}
          <div className="flex flex-col items-center mb-10 lg:hidden">
            <div className="relative mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner flex items-center justify-center">
                <Trophy size={24} className="text-ignite-900" />
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-ignite-primary to-ignite-accent clip-corner opacity-20 blur-md -z-10" />
            </div>
            <h1 className="text-xl font-black text-white uppercase tracking-wider">TalentCore</h1>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-ignite-primary mt-1">
              Admin Panel
            </span>
          </div>

          {/* Form header */}
          <div className="mb-8 hidden lg:block">
            <div className="flex items-center gap-2 mb-3">
              <Shield size={14} className="text-ignite-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-ignite-primary">
                Secure Access
              </span>
            </div>
            <h2 className="text-2xl font-black text-ignite-accent uppercase tracking-tight">
              Sign <span className="text-white">IN</span>
            </h2>
            <p className="text-ignite-gray-600 text-sm mt-1.5">Masuk ke admin dashboard</p>
          </div>

          {/* ─── FORM ─── */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  label="Email*"
                  placeholder="Email Address"
                  type="email"
                  icon={<Mail size={15} />}
                  helperText={errors.email?.message}
                />
              )}
            />
            {/* Password */}
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <CInput
                  {...field}
                  label="Password*"
                  placeholder="Your Password"
                  type={showPassword ? 'text' : 'password'}
                  icon={
                    showPassword ? (
                      <EyeOff
                        size={15}
                        onClick={() => setShowPassword(false)}
                        className="cursor-pointer"
                      />
                    ) : (
                      <Eye
                        size={15}
                        onClick={() => setShowPassword(true)}
                        className="cursor-pointer"
                      />
                    )
                  }
                  helperText={errors.password?.message}
                />
              )}
            />

            {/* Remember me */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                <div
                  className={`
                    w-4 h-4 border flex items-center justify-center transition-all
                    ${rememberMe ? 'bg-ignite-primary border-ignite-primary' : 'border-ignite-gray-900 group-hover:border-ignite-primary/50'}
                  `}
                  onClick={() => setRememberMe(!rememberMe)}
                >
                  {rememberMe && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="#0A0A0A"
                        strokeWidth="2"
                        strokeLinecap="square"
                      />
                    </svg>
                  )}
                </div>
                <span className="text-xs text-ignite-gray-600 group-hover:text-ignite-gray-300 transition-colors">
                  Remember me
                </span>
              </label>
            </div>

            {/* Submit */}
            <CButton
              type="submit"
              fullWidth
              disabled={isLoadingMutateLogin}
              loading={isLoadingMutateLogin}
              loadingText="Authenticating..."
            >
              <Crosshair size={16} />
              <span>Access Dashboard</span>
            </CButton>
            <div className="h-[2px] bg-gradient-to-r from-transparent via-ignite-primary/40 to-transparent mt-1" />
          </form>

          {/* Feature badges below form */}
          <div className="mt-10 flex items-center justify-center gap-6">
            <div className="flex items-center gap-1.5 text-ignite-gray-800">
              <Shield size={11} />
              <span className="text-[9px] font-bold uppercase tracking-wider">Encrypted</span>
            </div>
            <div className="w-[1px] h-3 bg-ignite-700" />
            <div className="flex items-center gap-1.5 text-ignite-gray-800">
              <Zap size={11} />
              <span className="text-[9px] font-bold uppercase tracking-wider">Real-time</span>
            </div>
            <div className="w-[1px] h-3 bg-ignite-700" />
            <div className="flex items-center gap-1.5 text-ignite-gray-800">
              <Target size={11} />
              <span className="text-[9px] font-bold uppercase tracking-wider">Secure</span>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 text-center">
            <span className="text-[9px] font-mono text-ignite-gray-900 tracking-widest uppercase">
              &copy; 2026 TalentCore Foundation
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
