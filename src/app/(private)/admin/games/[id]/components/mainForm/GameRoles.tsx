import { Plus, Trash2, Shield } from 'lucide-react';
import { Controller } from 'react-hook-form';
import { Button, IconButton } from '@mui/material';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { useGameDetailContext } from '../../hooks';
import { TextArea } from '@/components/atoms/input-text-area';

export default function GameRoles() {
  const {
    gameRoleFields,
    onAddGameRoleRow,
    removeGameRole,
    controlGameForm,
    errorsGameForm,
    mode,
  } = useGameDetailContext();

  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-accent/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-accent/10" />

      <div className="flex items-start justify-between mb-6">
        <SectionHeader
          icon={<Shield size={18} />}
          title="Game Roles"
          subtitle="Add roles — will be submitted along with game form"
        />
        {!isView && (
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            size="small"
            startIcon={<Plus size={14} />}
            onClick={onAddGameRoleRow}
          >
            Add
          </Button>
        )}
      </div>

      {gameRoleFields.length === 0 ? (
        <div className="text-center py-8 border border-dashed border-ignite-700">
          <Shield size={20} className="mx-auto mb-2 text-slate-500" />
          <p className="text-slate-400 text-xs italic tracking-widest">
            No roles yet — click &quot;Add&quot; to add one (optional)
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {gameRoleFields.map((field, index) => {
            const roleErrors = errorsGameForm.game_roles?.[index];
            return (
              <div
                key={field.id}
                className="relative p-4 border border-ignite-700 bg-ignite-900/30 group"
              >
                {!isView && (
                  <IconButton
                    size="small"
                    onClick={() => removeGameRole(index)}
                    title="Delete"
                    color="error"
                    sx={{ position: 'absolute', top: 8, right: 8 }}
                  >
                    <Trash2 size={13} />
                  </IconButton>
                )}

                <div className="flex flex-col w-full gap-4">
                  <Controller
                    name={`game_roles.${index}.name`}
                    control={controlGameForm}
                    render={({ field: f }) => (
                      <CInput
                        {...f}
                        inputClassName="bg-ignite-900/30"
                        label="Nama Role *"
                        placeholder="Contoh: Marksman, Tank, Support..."
                        error={!!roleErrors?.name}
                        helperText={roleErrors?.name?.message}
                        icon={<Shield size={14} />}
                        disabled={isView}
                      />
                    )}
                  />
                  <Controller
                    name={`game_roles.${index}.description`}
                    control={controlGameForm}
                    render={({ field: f }) => (
                      <TextArea
                        {...f}
                        value={f.value ?? ''}
                        inputClassName="bg-ignite-900/30"
                        label="Deskripsi"
                        placeholder="Deskripsi singkat tentang role ini..."
                        error={!!roleErrors?.description}
                        helperText={roleErrors?.description?.message}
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
