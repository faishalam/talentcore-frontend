'use client';

import useGlobalContext from '@/app/(private)/hooks';

export default function ModalUserProfile() {
  const {
    setOpenModalProfile,
    setOpenModalUpdateProfile,
    setOpenModalChangePassword,
    dataProfile,
  } = useGlobalContext();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <h2 className="text-lg font-bold mb-4">Profile</h2>
        <p className="text-sm text-gray-600 mb-2">
          {dataProfile?.first_name} {dataProfile?.last_name}
        </p>
        <p className="text-sm text-gray-600 mb-4">{dataProfile?.email}</p>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setOpenModalProfile(false);
              setOpenModalUpdateProfile(true);
            }}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Update Profile
          </button>
          <button
            onClick={() => {
              setOpenModalProfile(false);
              setOpenModalChangePassword(true);
            }}
            className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
          >
            Change Password
          </button>
          <button
            onClick={() => setOpenModalProfile(false)}
            className="px-4 py-2 text-sm border rounded hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
