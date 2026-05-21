import React from 'react';

const Loader = () => {
  return (
    <div className="absolute inset-0 flex flex-col justify-center items-center bg-[#0a0a0a] z-50">
      <div className="flex flex-col items-center gap-4">
        
        {/* Modern Custom CSS Animated Spinner Ring */}
        <div className="w-14 h-14 border-4 border-t-purple-500 border-r-transparent border-b-pink-500 border-l-transparent rounded-full animate-spin" />
        
        {/* Loading Progress Subtext */}
        <div className="text-center">
          <p className="text-white font-medium text-sm tracking-widest uppercase animate-pulse">
            Loading Experience
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Preparing 3D Assets...
          </p>
        </div>

      </div>
    </div>
  );
};

export default Loader;