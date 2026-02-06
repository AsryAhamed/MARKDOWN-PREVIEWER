import React from 'react';
import { 
  FiTrash2, 
  FiCopy, 
  FiDownload, 
  FiMaximize2,
  FiFile 
} from 'react-icons/fi';

const Header = ({ 
  onClear, 
  onLoadSample, 
  onCopy, 
  onDownload,
  onToggleEditorFullscreen,
  onTogglePreviewFullscreen,
  isEditorFullscreen,
  isPreviewFullscreen
}) => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo/Title */}
          <div className="flex items-center gap-2">
            <FiFile className="text-2xl" />
            <h1 className="text-2xl font-bold">Markdown Previewer</h1>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onLoadSample}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium"
              title="Load Sample"
            >
              <FiFile />
              <span className="hidden sm:inline">Sample</span>
            </button>

            <button
              onClick={onCopy}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium"
              title="Copy to Clipboard"
            >
              <FiCopy />
              <span className="hidden sm:inline">Copy</span>
            </button>

            <button
              onClick={onDownload}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors text-sm font-medium"
              title="Download as .md"
            >
              <FiDownload />
              <span className="hidden sm:inline">Download</span>
            </button>

            <div className="hidden lg:flex gap-2">
              <button
                onClick={onToggleEditorFullscreen}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                  isEditorFullscreen 
                    ? 'bg-white text-indigo-600' 
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                title="Toggle Editor Fullscreen"
              >
                <FiMaximize2 />
                <span className="hidden sm:inline">Editor</span>
              </button>

              <button
                onClick={onTogglePreviewFullscreen}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                  isPreviewFullscreen 
                    ? 'bg-white text-indigo-600' 
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                title="Toggle Preview Fullscreen"
              >
                <FiMaximize2 />
                <span className="hidden sm:inline">Preview</span>
              </button>
            </div>

            <button
              onClick={onClear}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/80 hover:bg-red-500 rounded-lg transition-colors text-sm font-medium"
              title="Clear Editor"
            >
              <FiTrash2 />
              <span className="hidden sm:inline">Clear</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;