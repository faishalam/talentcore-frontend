import { Users } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useTeamDetailContext } from '../../hooks';

export default function TeamInfo() {
  const { controlTeamForm, errorsTeamForm, isView } = useTeamDetailContext();

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<Users size={18} />}
        title="Informasi Team"
        subtitle="Nama team"
      />

      <div className="space-y-6">
        <Controller
          name="name"
          control={controlTeamForm}
          render={({ field }) => (
            <CInput
              inputClassName="bg-ignite-900/30"
              label="Nama Team *"
              placeholder="Masukkan nama team"
              value={field.value || ''}
              onChange={field.onChange}
              error={!!errorsTeamForm.name}
              helperText={errorsTeamForm.name?.message}
              icon={<Users size={14} />}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
