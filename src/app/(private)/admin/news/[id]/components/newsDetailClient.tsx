'use client';

import { useEffect } from 'react';
import { useNewsDetailContext } from '../hooks';
import CInput from '@/components/atoms/input';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

const NewsDetailClient = () => {
  const { isEdit, form, onSubmit, router, dataNewsById, isLoadingCreateNews, isLoadingUpdateNews } = useNewsDetailContext();
  const { handleSubmit, formState: { errors }, reset, setValue, watch } = form;

  useEffect(() => {
    if (dataNewsById && isEdit) {
      reset({
        title: dataNewsById.title || '',
        slug: dataNewsById.slug || '',
        content: dataNewsById.content || '',
        thumbnail_url: dataNewsById.thumbnail_url || '',
        is_published: dataNewsById.is_published ?? true,
      });
    }
  }, [dataNewsById, isEdit, reset]);

  const isSubmitting = isLoadingCreateNews || isLoadingUpdateNews;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => router.push('/admin/news')} className="p-2 text-slate-400 hover:text-white hover:bg-ignite-800 transition-colors"><ArrowLeft size={20} /></button>
        <div>
          <div className="flex items-center space-x-3 mb-3">
              <div className="w-6 h-[2px] bg-ignite-secondary"></div>
              <span className="text-ignite-secondary text-[10px] font-black uppercase tracking-[0.3em]">Detail</span>
            </div>
          <h1 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">{isEdit ? 'Edit News' : 'Add News'}</h1>
          <p className="text-slate-400 text-sm leading-relaxed mt-2">{isEdit ? 'Update news data' : 'Add new news'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="relative bg-ignite-800 border border-ignite-700 p-8 space-y-6"><div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10"></div><div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CInput inputClassName="bg-ignite-900/30" label="Judul *" placeholder="Masukkan judul" value={watch('title') || ''} onChange={(e) => setValue('title', e.target.value, { shouldValidate: true })} error={!!errors.title} helperText={errors.title?.message} />
          <CInput inputClassName="bg-ignite-900/30" label="Slug *" placeholder="masukkan-slug" value={watch('slug') || ''} onChange={(e) => setValue('slug', e.target.value, { shouldValidate: true })} error={!!errors.slug} helperText={errors.slug?.message} />
        </div>
        <CInput inputClassName="bg-ignite-900/30" label="Thumbnail URL" placeholder="Masukkan URL thumbnail" value={watch('thumbnail_url') || ''} onChange={(e) => setValue('thumbnail_url', e.target.value, { shouldValidate: true })} error={!!errors.thumbnail_url} helperText={errors.thumbnail_url?.message} />
        <div>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2 block">Konten *</label>
          <textarea value={watch('content') || ''} onChange={(e) => setValue('content', e.target.value, { shouldValidate: true })} placeholder="Masukkan konten berita..." rows={8} className="w-full bg-ignite-900 border border-ignite-700 text-white text-sm px-4 py-3 outline-none focus:border-ignite-primary/50 transition-colors resize-y" />
          {errors.content && <p className="mt-1 text-xs text-ignite-primary">{errors.content.message}</p>}
        </div>
        <div className="flex items-center gap-3">
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Published</label>
          <button type="button" onClick={() => setValue('is_published', !watch('is_published'))} className={`relative w-11 h-6 rounded-full transition-colors ${watch('is_published') ? 'bg-ignite-primary' : 'bg-ignite-700'}`}>
            <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${watch('is_published') ? 'translate-x-5' : 'translate-x-0'}`} />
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

export default NewsDetailClient;
