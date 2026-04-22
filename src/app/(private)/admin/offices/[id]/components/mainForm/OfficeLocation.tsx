import { MapPin, Hash } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useOfficeDetailContext } from '../../hooks';

export default function OfficeLocation() {
  const { controlOfficeForm, errorsOfficeForm, mode } = useOfficeDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-emerald-500/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-emerald-500/10" />

      <SectionHeader
        icon={<MapPin size={18} />}
        title="Koordinat & Urutan"
        subtitle="Geographic position and display order on public page"
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="lat"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                type="number"
                inputClassName="bg-ignite-900/30"
                label="Latitude"
                placeholder="cth: -6.2"
                error={!!errorsOfficeForm.lat}
                helperText={errorsOfficeForm.lat?.message}
                icon={<MapPin size={14} />}
                disabled={isView}
              />
            )}
          />

          <Controller
            name="lng"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                type="number"
                inputClassName="bg-ignite-900/30"
                label="Longitude"
                placeholder="cth: 106.8"
                error={!!errorsOfficeForm.lng}
                helperText={errorsOfficeForm.lng?.message}
                icon={<MapPin size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>

        <Controller
          name="order"
          control={controlOfficeForm}
          render={({ field }) => (
            <CInput
              {...field}
              value={field.value ?? ''}
              type="number"
              inputClassName="bg-ignite-900/30"
              label="Urutan Tampil *"
              placeholder="cth: 0"
              error={!!errorsOfficeForm.order}
              helperText={errorsOfficeForm.order?.message}
              icon={<Hash size={14} />}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
