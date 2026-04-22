import { Plus, Trash2, Award, Calendar } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { Button, IconButton } from '@mui/material';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useTalentDetailContext } from '../../hooks';
import { TextArea } from '@/components/atoms/input-text-area';

export default function Achievements() {
  const {
    achievementFields,
    onAddAchievementRow,
    removeAchievement,
    controlTalentForm,
    errorsTalentForm,
    mode,
  } = useTalentDetailContext();

  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

      <div className="flex items-start justify-between mb-6">
        <SectionHeader
          icon={<Award size={18} />}
          title="Achievements"
          subtitle="Add achievements — will be submitted along with talent form"
        />
        {!isView && (
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            size="small"
            startIcon={<Plus size={14} />}
            onClick={onAddAchievementRow}
          >
            Add
          </Button>
        )}
      </div>

      {achievementFields.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-ignite-700">
          <Award size={20} className="mx-auto mb-2 text-slate-500" />
          <p className="text-slate-400 text-xs italic tracking-widest">
            No achievements yet — click &quot;Add&quot; to add one (optional)
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {achievementFields.map((field, index) => {
            const achErrors = errorsTalentForm.achievements?.[index];
            return (
              <div
                key={field.id}
                className="relative p-4 border border-ignite-700 bg-ignite-900/30 group"
              >
                {!isView && (
                  <IconButton
                    size="small"
                    onClick={() => removeAchievement(index)}
                    title="Delete"
                    color="error"
                    sx={{ position: 'absolute', top: 8, right: 8 }}
                  >
                    <Trash2 size={13} />
                  </IconButton>
                )}

                <div className="flex flex-col">
                  <Controller
                    name={`achievements.${index}.title`}
                    control={controlTalentForm}
                    render={({ field: f }) => (
                      <CInput
                        {...f}
                        inputClassName="bg-ignite-900/30"
                        label="Judul Achievement *"
                        placeholder="Contoh: Juara 1 MPL S12..."
                        error={!!achErrors?.title}
                        helperText={achErrors?.title?.message}
                        icon={<Award size={14} />}
                        disabled={isView}
                      />
                    )}
                  />
                  <Controller
                    name={`achievements.${index}.description`}
                    control={controlTalentForm}
                    render={({ field: f }) => (
                      <TextArea
                        {...f}
                        inputClassName="bg-ignite-900/30"
                        label="Description (optional)"
                        placeholder="Deskripsi singkat tentang achievement ini"
                        error={!!achErrors?.description}
                        helperText={achErrors?.description?.message}
                        icon={<Award size={14} />}
                        disabled={isView}
                      />
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
