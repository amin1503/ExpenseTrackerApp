import React, { useRef, useState } from 'react';
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu';

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage(file);
      const preview = URL.createObjectURL(file);
      setPreviewUrl(preview);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = () => {
    inputRef.current.click();
  };

  return (
    <div className="flex justify-center mb-6">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        <div className="flex flex-col items-center">
          <LuUser className="text-6xl mb-2" />
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded"
            onClick={onChooseFile}
          >
            <LuUpload /> Upload Photo
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <img
            src={previewUrl}
            alt="profile"
            className="w-24 h-24 object-cover rounded-full mb-2"
          />
          <button
            type="button"
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded"
            onClick={handleRemoveImage}
          >
            <LuTrash /> Remove Photo
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfilePhotoSelector;
