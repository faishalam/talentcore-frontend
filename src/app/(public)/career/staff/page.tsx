import { StaffApplicationProvider } from './hooks';
import StaffForm from './components/StaffForm';

export default function StaffApplicationPage() {
  return (
    <StaffApplicationProvider>
      <StaffForm />
    </StaffApplicationProvider>
  );
}
