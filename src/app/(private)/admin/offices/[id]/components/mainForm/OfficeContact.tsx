import { Phone, Mail, MapPin } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import { useOfficeDetailContext } from '../../hooks';

export default function OfficeContact() {
  const { controlOfficeForm, errorsOfficeForm, mode } = useOfficeDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

      <SectionHeader
        icon={<Phone size={18} />}
        title="Kontak"
        subtitle="Alamat, telepon, dan email kantor"
      />

      <div className="space-y-6">
        <Controller
          name="address"
          control={controlOfficeForm}
          render={({ field }) => (
            <TextArea
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Alamat Lengkap"
              placeholder="cth: Jl. Sudirman No. 123, Jakarta Pusat"
              rows={2}
              maxLength={500}
              error={!!errorsOfficeForm.address}
              helperText={errorsOfficeForm.address?.message}
              icon={<MapPin size={14} />}
              disabled={isView}
            />
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="phone"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                inputClassName="bg-ignite-900/30"
                label="Telepon"
                placeholder="cth: 021-1234567"
                error={!!errorsOfficeForm.phone}
                helperText={errorsOfficeForm.phone?.message}
                icon={<Phone size={14} />}
                disabled={isView}
              />
            )}
          />

          <Controller
            name="email"
            control={controlOfficeForm}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                type="email"
                inputClassName="bg-ignite-900/30"
                label="Email"
                placeholder="cth: jakarta@talentcore.id"
                error={!!errorsOfficeForm.email}
                helperText={errorsOfficeForm.email?.message}
                icon={<Mail size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
}
