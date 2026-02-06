import React from 'react';
import { FiType, FiHash } from 'react-icons/fi';

const StatsBar = ({ markdown }) => {
  const wordCount = markdown.trim().length === 0 
    ? 0 
    : markdown.trim().split(/\s+/).length;
  
  const charCount = markdown.length;
  const charCountNoSpaces = markdown.replace(/\s/g, '').length;

  return (
    <div className="bg-gray-100 border-t border-gray-300 px-4 py-2">
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <FiType className="text-gray-500" />
            <span className="font-medium">Words:</span>
            <span className="text-gray-900 font-semibold">{wordCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiHash className="text-gray-500" />
            <span className="font-medium">Characters:</span>
            <span className="text-gray-900 font-semibold">{charCount}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">No Spaces:</span>
            <span className="text-gray-900 font-semibold">{charCountNoSpaces}</span>
          </div>
        </div>
        <div className="text-xs text-gray-500">
          Auto-saved locally
        </div>
      </div>
    </div>
  );
};

export default StatsBar;