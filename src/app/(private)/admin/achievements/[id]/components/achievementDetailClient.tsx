'use client';

import { useEffect } from 'react';
import { useAchievementDetailContext } from '../hooks';
import CInput from '@/components/atoms/input';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

const AchievementDetailClient = () => {
  const { isEdit, form, onSubmit, router, dataAchievementById, isLoadingCreateAchievement, isLoadingUpdateAchievement } = useAchievementDetailContext();
  const { handleSubmit, formState: { errors }, reset, setValue, watch } = form;

  useEffect(() => {
    if (dataAchievementById && isEdit) {
      reset({ title: dataAchievementById.title || '', description: dataAchievementById.description || '', date: dataAchievementById.date || '', image_url: dataAchievementById.image_url || '', is_active: dataAchievementById.is_active ?? true });
    }
  }, [dataAchievementById, isEdit, reset]);

  const isSubmitting = isLoadingCreateAchievement || isLoadingUpdateAchievement;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => router.push('/admin/achievements')} className="p-2 text-slate-400 hover:text-white hover:bg-ignite-800 transition-colors"><ArrowLeft size={20} /></button>
        <div>
          <div className="flex items-center space-x-3 mb-3">
              <div className="w-6 h-[2px] bg-ignite-secondary"></div>
              <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">Detail</span>
            </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">{isEdit ? 'Edit Achievement' : 'Add Achievement'}</h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">{isEdit ? 'Update achievement data' : 'Add new achievement'}</p>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="relative bg-ignite-800 border border-ignite-700 p-8 space-y-6"><div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div><div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CInput inputClassName="bg-ignite-900/30" label="Judul *" placeholder="Masukkan judul" value={watch('title') || ''} onChange={(e) => setValue('title', e.target.value, { shouldValidate: true })} error={!!errors.title} helperText={errors.title?.message} />
          <CInput inputClassName="bg-ignite-900/30" label="Tanggal" placeholder="YYYY-MM-DD" type="date" value={watch('date') || ''} onChange={(e) => setValue('date', e.target.value, { shouldValidate: true })} error={!!errors.date} helperText={errors.date?.message} />
        </div>
        <CInput inputClassName="bg-ignite-900/30" label="Image URL" placeholder="Masukkan URL gambar" value={watch('image_url') || ''} onChange={(e) => setValue('image_url', e.target.value, { shouldValidate: true })} error={!!errors.image_url} helperText={errors.image_url?.message} />
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">Deskripsi</label>
          <textarea value={watch('description') || ''} onChange={(e) => setValue('description', e.target.value, { shouldValidate: true })} placeholder="Masukkan deskripsi..." rows={4} className="w-full bg-ignite-900 border border-ignite-700 text-white text-sm px-4 py-3 outline-none focus:border-ignite-primary/50 transition-colors resize-y" />
        </div>
        <div className="flex items-center gap-3">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Status Aktif</label>
          <button type="button" onClick={() => setValue('is_active', !watch('is_active'))} className={`relative w-11 h-6 rounded-full transition-colors ${watch('is_active') ? 'bg-ignite-primary' : 'bg-ignite-700'}`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${watch('is_active') ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
        <div className="flex justify-end pt-6 border-t border-ignite-700">
          <button type="submit" disabled={isSubmitting} className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-ignite-primary to-ignite-secondary disabled:opacity-50 text-ignite-900 text-xs font-black uppercase tracking-widest transition-opacity hover:opacity-90 disabled:cursor-not-allowed glow-pulse">
            {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
            <span>{isEdit ? 'Update' : 'Save'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AchievementDetailClient;
