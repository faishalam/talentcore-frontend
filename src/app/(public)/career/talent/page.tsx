import { TalentApplicationProvider } from './hooks';
import TalentForm from './components/TalentForm';

export default function TalentApplicationPage() {
  return (
    <TalentApplicationProvider>
      <TalentForm />
    </TalentApplicationProvider>
  );
}
