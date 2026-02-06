import React from 'react';
import { FiEdit, FiEye } from 'react-icons/fi';

const MobileTabSwitcher = ({ activeTab, onTabChange }) => {
  return (
    <div className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="flex">
        <button
          onClick={() => onTabChange('editor')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium transition-colors ${
            activeTab === 'editor'
              ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <FiEdit />
          <span>Editor</span>
        </button>
        <button
          onClick={() => onTabChange('preview')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 font-medium transition-colors ${
            activeTab === 'preview'
              ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
              : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
        >
          <FiEye />
          <span>Preview</span>
        </button>
      </div>
    </div>
  );
};

export default MobileTabSwitcher;