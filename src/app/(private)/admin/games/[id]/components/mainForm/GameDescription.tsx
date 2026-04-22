import { FileText } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import { useGameDetailContext } from '../../hooks';
import { TextArea } from '@/components/atoms/input-text-area';

export default function GameDescription() {
  const { controlGameForm, errorsGameForm, watchGameForm, mode } = useGameDetailContext();
  const isView = mode === 'view';
  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <SectionHeader
        icon={<FileText size={18} />}
        title="Deskripsi"
        subtitle="Deskripsi singkat tentang game ini"
      />

      <div className="space-y-6">
        <Controller
          name="description"
          control={controlGameForm}
          render={({ field }) => (
            <TextArea
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Deskripsi Game *"
              placeholder="Masukkan deskripsi singkat tentang game ini"
              error={!!errorsGameForm.description}
              helperText={errorsGameForm.description?.message}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
