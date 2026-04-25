import { HelpCircle, MessageSquare } from 'lucide-react';
import { Controller } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import I18nInput from '@/components/molecules/i18n-input';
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
            <I18nInput
              label="Question"
              required
              value={field.value}
              onChange={field.onChange}
              error={!!errorsFaqForm.question}
              helperText={errorsFaqForm.question?.message as string | undefined}
              disabled={isView}
            />
          )}
        />

        <Controller
          name="answer"
          control={controlFaqForm}
          render={({ field }) => (
            <I18nInput
              label="Answer"
              required
              multiline
              rows={5}
              value={field.value}
              onChange={field.onChange}
              error={!!errorsFaqForm.answer}
              helperText={errorsFaqForm.answer?.message as string | undefined}
              disabled={isView}
            />
          )}
        />
      </div>
    </div>
  );
}
