import { Handshake, Camera, Globe } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useSponsorDetailContext } from '../../hooks';

export default function SponsorInfo() {
  const { controlSponsorForm, errorsSponsorForm, watchSponsorForm, mode } =
    useSponsorDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<Handshake size={18} />}
        title="Informasi Sponsor"
        subtitle="Nama sponsor dan informasi kontak"
      />

      <div className="space-y-6">
        <Controller
          name="name"
          control={controlSponsorForm}
          render={({ field }) => (
            <CInput
              {...field}
              inputClassName="bg-ignite-900/30"
              label="Nama Sponsor *"
              placeholder="Masukkan nama sponsor"
              error={!!errorsSponsorForm.name}
              helperText={errorsSponsorForm.name?.message}
              icon={<Handshake size={14} />}
              disabled={isView}
            />
          )}
        />

        <Controller
          name="website_url"
          control={controlSponsorForm}
          render={({ field }) => (
            <CInput
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Website URL *"
              placeholder="https://example.com"
              error={!!errorsSponsorForm.website_url}
              helperText={errorsSponsorForm.website_url?.message}
              icon={<Globe size={14} />}
              disabled={isView}
            />
          )}
        />

        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <Controller
              name="logo_url"
              control={controlSponsorForm}
              render={({ field }) => (
                <CInput
                  {...field}
                  value={field.value ?? ''}
                  inputClassName="bg-ignite-900/30"
                  label="Logo URL *"
                  placeholder="https://example.com/logo.png"
                  error={!!errorsSponsorForm.logo_url}
                  helperText={errorsSponsorForm.logo_url?.message}
                  icon={<Camera size={14} />}
                  disabled={isView}
                />
              )}
            />
          </div>
          {watchSponsorForm('logo_url') && !errorsSponsorForm.logo_url && (
            <div className="w-28 h-28 flex-shrink-0 bg-ignite-900 border border-ignite-700 clip-corner overflow-hidden flex items-center justify-center p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={watchSponsorForm('logo_url')}
                alt="Preview"
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
