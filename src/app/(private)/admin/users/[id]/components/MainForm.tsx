import { Loader2, Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useUserDetailContext } from '../hooks';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import UserAccount from './mainForm/UserAccount';
import UserRole from './mainForm/UserRole';

export default function MainForm() {
  const {
    isUpdate,
    handleSubmitUserForm,
    onSubmitUserForm,
    isLoadingCreateUser,
    isLoadingUpdateUser,
    mode,
  } = useUserDetailContext();
  const router = useRouter();
  const isView = mode === 'view';
  const isSubmitting = isLoadingCreateUser || isLoadingUpdateUser;

  return (
    <div className="w-full flex flex-col gap-10">
      <form onSubmit={handleSubmitUserForm(onSubmitUserForm)} className="space-y-6">
        <UserAccount />

        <UserRole />

        {!isView && (
          <div className="flex items-center justify-end gap-4 bg-ignite-800 border border-ignite-700 p-6">
            <CButtonOutline onClick={() => router.push('/admin/users')}>Cancel</CButtonOutline>

            <CButton type="submit" loading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update User' : 'Save User'}</span>
            </CButton>
          </div>
        )}
      </form>
    </div>
  );
}
