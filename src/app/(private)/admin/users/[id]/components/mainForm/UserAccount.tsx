import { User, Mail, Lock } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useUserDetailContext } from '../../hooks';

export default function UserAccount() {
  const { controlUserForm, errorsUserForm, mode, isUpdate } = useUserDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<User size={18} />}
        title="Akun User"
        subtitle="Identitas dan kredensial untuk login ke CMS"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Controller
          name="username"
          control={controlUserForm}
          render={({ field }) => (
            <CInput
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Username *"
              placeholder="cth: newadmin"
              error={!!errorsUserForm.username}
              helperText={errorsUserForm.username?.message}
              icon={<User size={14} />}
              disabled={isView}
            />
          )}
        />

        <Controller
          name="email"
          control={controlUserForm}
          render={({ field }) => (
            <CInput
              {...field}
              value={field.value ?? ''}
              type="email"
              inputClassName="bg-ignite-900/30"
              label="Email *"
              placeholder="cth: newadmin@mail.com"
              error={!!errorsUserForm.email}
              helperText={errorsUserForm.email?.message}
              icon={<Mail size={14} />}
              disabled={isView}
            />
          )}
        />
      </div>

      {!isView && (
        <div className="mt-6">
          <Controller
            name="password"
            control={controlUserForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                type="password"
                inputClassName="bg-ignite-900/30"
                label={isUpdate ? 'New Password (optional)' : 'Password *'}
                placeholder={
                  isUpdate
                    ? 'Kosongkan jika tidak ingin mengubah password'
                    : 'Minimal 6 karakter'
                }
                error={!!errorsUserForm.password}
                helperText={errorsUserForm.password?.message}
                icon={<Lock size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>
      )}
    </div>
  );
}
