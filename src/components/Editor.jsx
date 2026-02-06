import React from 'react';

const Editor = ({ value, onChange }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h2 className="text-sm font-semibold text-gray-700">EDITOR</h2>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 w-full p-4 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset"
        placeholder="Start typing your markdown here..."
        spellCheck="false"
      />
    </div>
  );
};

export default Editor;