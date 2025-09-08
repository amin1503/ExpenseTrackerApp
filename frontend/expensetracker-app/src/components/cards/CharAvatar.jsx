import React from 'react'

const getInitials = (name) => {
  if (!name) return "";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};
const CharAvatar = ({ fullName, width = "w-12", height = "h-12", className = "" }) => {
  return (
    <div
      className={`${width} ${height} flex items-center justify-center rounded-full text-gray-900 font-medium bg-gray-100 ${className}`}
    >
      {getInitials(fullName)}
    </div>
  );
};

export default CharAvatar;