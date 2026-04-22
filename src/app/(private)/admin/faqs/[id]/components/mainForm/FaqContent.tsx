import { HelpCircle, MessageSquare } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import CInput from '@/components/atoms/input';
import { TextArea } from '@/components/atoms/input-text-area';
import { useFaqDetailContext } from '../../hooks';

export default function FaqContent() {
  const { controlFaqForm, errorsFaqForm, mode } = useFaqDetailContext();
  const isView = mode === 'view';

  return (
    <div className="relative bg-ignite-800 border border-ignite-700 p-8">
      <div className="absolute top-0 right-0 w-14 h-14 border-t-2 border-r-2 border-ignite-primary/10" />
      <div className="absolute bottom-0 left-0 w-14 h-14 border-b-2 border-l-2 border-ignite-primary/10" />

      <SectionHeader
        icon={<HelpCircle size={18} />}
        title="Konten FAQ"
        subtitle="Questions and answers shown to visitors"
      />

      <div className="space-y-6">
        <Controller
          name="question"
          control={controlFaqForm}
          render={({ field }) => (
            <CInput
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Question *"
              placeholder="Contoh: Bagaimana cara mendaftar menjadi talent?"
              error={!!errorsFaqForm.question}
              helperText={errorsFaqForm.question?.message}
              icon={<HelpCircle size={14} />}
              disabled={isView}
            />
          )}
        />

        <Controller
          name="answer"
          control={controlFaqForm}
          render={({ field }) => (
            <TextArea
              {...field}
              value={field.value ?? ''}
              inputClassName="bg-ignite-900/30"
              label="Jawaban *"
              placeholder="Tuliskan jawaban yang jelas dan informatif..."
              rows={6}
              maxLength={2000}
              error={!!errorsFaqForm.answer}
              helperText={errorsFaqForm.answer?.message}
              icon={<MessageSquare size={14} />}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
