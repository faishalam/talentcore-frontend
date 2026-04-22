import { BarChart3, Percent, Swords, Target, Trophy } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { StatPreview } from './StatPreview';
import CInput from '@/components/atoms/input';
import { useTalentDetailContext } from '../../hooks';
import { Controller } from 'react-hook-form';

export default function Gametatistics() {
  const { watchTalentForm, controlTalentForm, errorsTalentForm, mode } = useTalentDetailContext();
  const isView = mode === 'view';
  return (
    <>
      <div className="relative bg-ignite-800 border border-ignite-700 p-8">
        <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-secondary/10" />
        <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-secondary/10" />

        <SectionHeader
          icon={<BarChart3 size={18} />}
          title="Game Statistics"
          subtitle="Data performa dan pencapaian dalam game"
        />

        {/* Live Stats Preview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <StatPreview
            label="Rank"
            value={watchTalentForm('rank') || ''}
            icon={<Trophy size={16} className="mx-auto text-ignite-accent" />}
          />
          <StatPreview
            label="KDA"
            value={watchTalentForm('kda')?.toString() || ''}
            icon={<Swords size={16} className="mx-auto text-ignite-primary" />}
          />
          <StatPreview
            label="Winrate"
            value={watchTalentForm('winrate') ? `${watchTalentForm('winrate')}%` : ''}
            icon={<Percent size={16} className="mx-auto text-ignite-secondary" />}
          />
          <StatPreview
            label="Total Match"
            value={watchTalentForm('total_match')?.toString() || ''}
            icon={<Target size={16} className="mx-auto text-slate-400" />}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Controller
            name="rank"
            control={controlTalentForm}
            render={({ field }) => (
              <CInput
                {...field}
                inputClassName="bg-ignite-900/30"
                label="Rank *"
                placeholder="e.g. Immortal, Radiant, Mythic Glory"
                error={!!errorsTalentForm.rank}
                helperText={errorsTalentForm.rank?.message}
                icon={<Trophy size={14} />}
                disabled={isView}
              />
            )}
          />
          <Controller
            name="kda"
            control={controlTalentForm}
            render={({ field }) => (
              <CInput
                {...field}
                inputClassName="bg-ignite-900/30"
                label="KDA *"
                placeholder="e.g. 3.5"
                onChange={(e) => {
                  const v = e.target.value.replace(/[^0-9.]/g, '');
                  field.onChange(v);
                }}
                error={!!errorsTalentForm.kda}
                helperText={errorsTalentForm.kda?.message}
                icon={<Swords size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Controller
            name="winrate"
            control={controlTalentForm}
            render={({ field }) => (
              <CInput
                {...field}
                inputClassName="bg-ignite-900/30"
                label="Winrate (%) *"
                placeholder="0 - 100"
                onChange={(e) => {
                  const v = e.target.value.replace(/[^0-9.]/g, '');
                  field.onChange(v);
                }}
                error={!!errorsTalentForm.winrate}
                helperText={errorsTalentForm.winrate?.message}
                unit="%"
                icon={<Percent size={14} />}
                disabled={isView}
              />
            )}
          />
          <Controller
            name="total_match"
            control={controlTalentForm}
            render={({ field }) => (
              <CInput
                inputClassName="bg-ignite-900/30"
                label="Total Match *"
                placeholder="Jumlah total pertandingan"
                type="number"
                value={field.value ?? ''}
                onChange={(e) =>
                  field.onChange(
                    e.target.value ? parseInt(e.target.value, 10) : ('' as unknown as number),
                  )
                }
                error={!!errorsTalentForm.total_match}
                helperText={errorsTalentForm.total_match?.message}
                icon={<Target size={14} />}
                disabled={isView}
              />
            )}
          />
        </div>
      </div>
    </>
  );
}
