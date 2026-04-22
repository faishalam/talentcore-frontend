import { Building2, MapPin, FileText } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import { useOfficeDetailContext } from '../../hooks';

export default function OfficeBasic() {
  const { controlOfficeForm, errorsOfficeForm, mode } = useOfficeDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<Building2 size={18} />}
        title="Informasi Dasar"
        subtitle="Identitas dan deskripsi kantor"
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="name"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                inputClassName="bg-ignite-900/30"
                label="Office Name *"
                placeholder="cth: TalentCore Jakarta HQ"
                error={!!errorsOfficeForm.name}
                helperText={errorsOfficeForm.name?.message}
                icon={<Building2 size={14} />}
                disabled={isView}
              />
            )}
          />

          <Controller
            name="city"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                inputClassName="bg-ignite-900/30"
                label="Kota *"
                placeholder="cth: Jakarta"
                error={!!errorsOfficeForm.city}
                helperText={errorsOfficeForm.city?.message}
                icon={<MapPin size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>

        <Controller
          name="description"
          control={controlOfficeForm}
          render={({ field }) => (
            <TextArea
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Deskripsi *"
              placeholder="Tuliskan deskripsi singkat kantor ini..."
              rows={4}
              maxLength={1000}
              error={!!errorsOfficeForm.description}
              helperText={errorsOfficeForm.description?.message}
              icon={<FileText size={14} />}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
