'use client';

import { Heart, Plus, Edit, Trash2, X, Loader2, Save } from 'lucide-react';
import { Controller } from 'react-hook-form';
import I18nInput from '@/components/molecules/i18n-input';
import I18nPreview from '@/components/molecules/i18n-preview';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import { IconButton } from '@mui/material';
import useFoundationFormContext from '../hooks';

const SectionHeader = ({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 bg-ignite-secondary/10 border border-ignite-secondary/20 flex items-center justify-center clip-corner flex-shrink-0">
      <span className="text-ignite-secondary">{icon}</span>
    </div>
    <div>
      <h3 className="text-sm font-black text-white uppercase tracking-widest">{title}</h3>
      <p className="text-slate-400 text-xs mt-1">{subtitle}</p>
    </div>
  </div>
);

export default function CoreValuesSection() {
  const {
    coreValues,
    coreValueEditor,
    openCreateCoreValue,
    openEditCoreValue,
    closeCoreValueEditor,
    cvControl,
    cvHandleSubmit,
    cvErrors,
    submitCoreValue,
    isLoadingCv,
    confirmDeleteCoreValue,
  } = useFoundationFormContext();

  const editorOpen = coreValueEditor.mode !== 'closed';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="flex items-start justify-between mb-6 gap-3">
        <SectionHeader
          icon={<Heart size={18} />}
          title="Core Values"
          subtitle="Manage core values that belong to this foundation"
        />
        {!editorOpen && (
          <CButton startIcon={<Plus size={14} />} onClick={openCreateCoreValue} size="small">
            Add Value
          </CButton>
        )}
      </div>

      {editorOpen && (
        <form
          onSubmit={cvHandleSubmit(submitCoreValue)}
          className="bg-ignite-900/40 border border-ignite-700 p-5 mb-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-widest text-ignite-secondary">
              {coreValueEditor.mode === 'create' ? 'New Core Value' : 'Edit Core Value'}
            </p>
            <button
              type="button"
              onClick={closeCoreValueEditor}
              disabled={isLoadingCv}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>

          <Controller
            name="title"
            control={cvControl}
            render={({ field }) => (
              <I18nInput
                label="Title"
                required
                value={field.value}
                onChange={field.onChange}
                error={!!cvErrors.title}
                helperText={cvErrors.title?.message as string | undefined}
              />
            )}
          />
          <Controller
            name="description"
            control={cvControl}
            render={({ field }) => (
              <I18nInput
                label="Description"
                required
                multiline
                rows={3}
                value={field.value}
                onChange={field.onChange}
                error={!!cvErrors.description}
                helperText={cvErrors.description?.message as string | undefined}
              />
            )}
          />

          <div className="flex justify-end gap-2">
            <CButtonOutline onClick={closeCoreValueEditor} disabled={isLoadingCv}>
              Cancel
            </CButtonOutline>
            <CButton type="submit" loading={isLoadingCv} disabled={isLoadingCv}>
              {isLoadingCv ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>{coreValueEditor.mode === 'create' ? 'Add' : 'Save'}</span>
            </CButton>
          </div>
        </form>
      )}

      {coreValues.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-ignite-700">
          <Heart size={20} className="text-slate-600 mx-auto mb-2" />
          <p className="text-xs text-slate-500">No core values yet for this foundation.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {coreValues.map((cv) => (
            <div
              key={cv.id}
              className="bg-ignite-900/40 border border-ignite-700 p-4 hover:border-ignite-secondary/40 transition-colors group"
            >
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="w-7 h-7 bg-ignite-secondary/10 border border-ignite-secondary/30 flex items-center justify-center flex-shrink-0">
                  <Heart size={12} className="text-ignite-secondary" />
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <IconButton
                    size="small"
                    color="secondary"
                    title="Edit"
                    onClick={() => openEditCoreValue(cv)}
                  >
                    <Edit size={12} />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    title="Delete"
                    onClick={() => confirmDeleteCoreValue(cv)}
                  >
                    <Trash2 size={12} />
                  </IconButton>
                </div>
              </div>
              <I18nPreview value={cv.title} className="text-sm font-bold" />
              <div className="mt-2">
                <I18nPreview value={cv.description} showAllBadge={false} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
