'use client';
import LeftPanel from './components/LeftPanel';
import RightPanel from './components/RightPanel';

export default function LoginPage() {
  return (
    <>
      <div className="relative min-h-screen bg-white flex overflow-hidden">
        <LeftPanel />

        <RightPanel />
      </div>
    </>
  );
}
