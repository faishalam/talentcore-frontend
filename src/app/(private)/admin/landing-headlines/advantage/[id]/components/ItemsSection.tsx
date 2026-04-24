'use client';

import { ListChecks, Plus, Edit, Trash2, X, Loader2, Save, Sparkles } from 'lucide-react';
import { Controller } from 'react-hook-form';
import CInput from '@/components/atoms/input';
import I18nInput from '@/components/molecules/i18n-input';
import I18nPreview from '@/components/molecules/i18n-preview';
import CButton, { CButtonOutline } from '@/components/atoms/button';
import { IconButton } from '@mui/material';
import useAdvantageFormContext from '../hooks';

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

export default function ItemsSection() {
  const {
    items,
    itemEditor,
    openCreateItem,
    openEditItem,
    closeItemEditor,
    itemControl,
    itemHandleSubmit,
    itemErrors,
    submitItem,
    isLoadingItem,
    confirmDeleteItem,
  } = useAdvantageFormContext();

  const editorOpen = itemEditor.mode !== 'closed';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="flex items-start justify-between mb-6 gap-3">
        <SectionHeader
          icon={<ListChecks size={18} />}
          title="Items"
          subtitle="Manage feature items shown inside this advantage section"
        />
        {!editorOpen && (
          <CButton startIcon={<Plus size={14} />} onClick={openCreateItem} size="small">
            Add Item
          </CButton>
        )}
      </div>

      {editorOpen && (
        <form
          onSubmit={itemHandleSubmit(submitItem)}
          className="bg-ignite-900/40 border border-ignite-700 p-5 mb-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-widest text-ignite-secondary">
              {itemEditor.mode === 'create' ? 'New Item' : 'Edit Item'}
            </p>
            <button
              type="button"
              onClick={closeItemEditor}
              disabled={isLoadingItem}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X size={14} />
            </button>
          </div>

          <Controller
            name="icon"
            control={itemControl}
            render={({ field }) => (
              <CInput
                {...field}
                value={field.value ?? ''}
                inputClassName="bg-ignite-900/30"
                label="Icon"
                placeholder="e.g. trophy, users, sparkles"
                icon={<Sparkles size={14} />}
                error={!!itemErrors.icon}
                helperText={itemErrors.icon?.message}
              />
            )}
          />
          <Controller
            name="title"
            control={itemControl}
            render={({ field }) => (
              <I18nInput
                label="Title"
                required
                value={field.value}
                onChange={field.onChange}
                error={!!itemErrors.title}
                helperText={itemErrors.title?.message as string | undefined}
              />
            )}
          />
          <Controller
            name="description"
            control={itemControl}
            render={({ field }) => (
              <I18nInput
                label="Description"
                required
                multiline
                rows={3}
                value={field.value}
                onChange={field.onChange}
                error={!!itemErrors.description}
                helperText={itemErrors.description?.message as string | undefined}
              />
            )}
          />

          <div className="flex justify-end gap-2">
            <CButtonOutline onClick={closeItemEditor} disabled={isLoadingItem}>
              Cancel
            </CButtonOutline>
            <CButton type="submit" loading={isLoadingItem} disabled={isLoadingItem}>
              {isLoadingItem ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>{itemEditor.mode === 'create' ? 'Add' : 'Save'}</span>
            </CButton>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-ignite-700">
          <ListChecks size={20} className="text-slate-600 mx-auto mb-2" />
          <p className="text-xs text-slate-500">No items yet for this section.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {items.map((it) => (
            <div
              key={it.id}
              className="bg-ignite-900/40 border border-ignite-700 p-4 hover:border-ignite-secondary/40 transition-colors group"
            >
              <div className="flex items-start justify-between mb-2 gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 bg-ignite-secondary/10 border border-ignite-secondary/30 flex items-center justify-center flex-shrink-0">
                    <Sparkles size={12} className="text-ignite-secondary" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 truncate">
                    {it.icon || '—'}
                  </span>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <IconButton
                    size="small"
                    color="secondary"
                    title="Edit"
                    onClick={() => openEditItem(it)}
                  >
                    <Edit size={12} />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    title="Delete"
                    onClick={() => confirmDeleteItem(it)}
                  >
                    <Trash2 size={12} />
                  </IconButton>
                </div>
              </div>
              <I18nPreview value={it.title} className="text-sm font-bold" />
              <div className="mt-2">
                <I18nPreview value={it.description} showAllBadge={false} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
