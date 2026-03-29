'use client';

import useGlobalContext from '@/app/(private)/hooks';

export default function ModalUpdateProfile() {
  const { setOpenModalUpdateProfile } = useGlobalContext();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-bold mb-4">Update Profile</h2>
        <p className="text-sm text-gray-500 mb-4">TODO: Implement update profile form</p>
        <button
          onClick={() => setOpenModalUpdateProfile(false)}
          className="px-4 py-2 text-sm border rounded hover:bg-gray-50"
        >
          Close
        </button>
      </div>
    </div>
  );
}
