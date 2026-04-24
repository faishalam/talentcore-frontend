'use client';

import { useSponsorDetailContext } from '../hooks';
import CInput from '@/components/atoms/input';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

const SponsorDetailClient = () => {
  const {
    isUpdate,
    isView,
    handleSubmitSponsorForm,
    onSubmitSponsorForm,
    setValueSponsorForm,
    watchSponsorForm,
    errorsSponsorForm: errors,
    router,
    isLoadingCreateSponsor,
    isLoadingUpdateSponsor,
  } = useSponsorDetailContext();

  const isSubmitting = isLoadingCreateSponsor || isLoadingUpdateSponsor;
  const disabled = isView;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push('/admin/sponsors')}
          className="p-2 text-slate-400 hover:text-white hover:bg-ignite-800 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-6 h-[2px] bg-ignite-secondary"></div>
            <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">
              Detail
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">
            {isUpdate ? 'Edit Sponsor' : isView ? 'View Sponsor' : 'Add Sponsor'}
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">
            {isUpdate ? 'Update sponsor data' : isView ? 'View sponsor details' : 'Add new sponsor'}
          </p>
        </div>
      </div>
      <form
        onSubmit={handleSubmitSponsorForm(onSubmitSponsorForm)}
        className="relative bg-ignite-800 border border-ignite-700 p-8 space-y-6"
      >
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div>
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CInput
            inputClassName="bg-ignite-900/30"
            label="Nama Sponsor *"
            placeholder="Masukkan nama"
            value={watchSponsorForm('name') || ''}
            onChange={(e) => setValueSponsorForm('name', e.target.value, { shouldValidate: true })}
            error={!!errors.name}
            helperText={errors.name?.message}
            disabled={disabled}
          />
          <CInput
            inputClassName="bg-ignite-900/30"
            label="Type"
            placeholder="Gold, Silver, etc"
            value={watchSponsorForm('type') || ''}
            onChange={(e) => setValueSponsorForm('type', e.target.value, { shouldValidate: true })}
            error={!!errors.type}
            helperText={errors.type?.message}
            disabled={disabled}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CInput
            inputClassName="bg-ignite-900/30"
            label="Logo URL"
            placeholder="Masukkan URL logo"
            value={watchSponsorForm('logo_url') || ''}
            onChange={(e) =>
              setValueSponsorForm('logo_url', e.target.value, { shouldValidate: true })
            }
            error={!!errors.logo_url}
            helperText={errors.logo_url?.message}
            disabled={disabled}
          />
          <CInput
            inputClassName="bg-ignite-900/30"
            label="Website URL"
            placeholder="https://..."
            value={watchSponsorForm('website_url') || ''}
            onChange={(e) =>
              setValueSponsorForm('website_url', e.target.value, { shouldValidate: true })
            }
            error={!!errors.website_url}
            helperText={errors.website_url?.message}
            disabled={disabled}
          />
        </div>
        {!isView && (
          <div className="flex justify-end pt-6 border-t border-ignite-700">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-ignite-primary to-ignite-secondary disabled:opacity-50 text-ignite-900 text-xs font-black uppercase tracking-widest transition-opacity hover:opacity-90 disabled:cursor-not-allowed glow-pulse"
            >
              {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{isUpdate ? 'Update' : 'Save'}</span>
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default SponsorDetailClient;
