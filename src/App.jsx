import React, { useState } from 'react';
import Header from './components/Header';
import Editor from './components/Editor';
import Preview from './components/Preview';
import StatsBar from './components/StatsBar';
import MobileTabSwitcher from './components/MobileTabSwitcher';
import { useLocalStorage } from './hooks/useLocalStorage';
import { sampleMarkdown } from './utils/sampleMarkdown';

function App() {
  const [markdown, setMarkdown] = useLocalStorage('markdown-content', '');
  const [activeTab, setActiveTab] = useState('editor');
  const [isEditorFullscreen, setIsEditorFullscreen] = useState(false);
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState(false);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the editor?')) {
      setMarkdown('');
    }
  };

  const handleLoadSample = () => {
    setMarkdown(sampleMarkdown);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      alert('Markdown copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
      alert('Failed to copy to clipboard');
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `markdown-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const toggleEditorFullscreen = () => {
    setIsEditorFullscreen(!isEditorFullscreen);
    setIsPreviewFullscreen(false);
  };

  const togglePreviewFullscreen = () => {
    setIsPreviewFullscreen(!isPreviewFullscreen);
    setIsEditorFullscreen(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Header
        onClear={handleClear}
        onLoadSample={handleLoadSample}
        onCopy={handleCopy}
        onDownload={handleDownload}
        onToggleEditorFullscreen={toggleEditorFullscreen}
        onTogglePreviewFullscreen={togglePreviewFullscreen}
        isEditorFullscreen={isEditorFullscreen}
        isPreviewFullscreen={isPreviewFullscreen}
      />

      <MobileTabSwitcher activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 overflow-hidden">
        <div className="h-full lg:grid lg:grid-cols-2 lg:divide-x lg:divide-gray-300">
          {/* Editor Section */}
          <div
            className={`h-full bg-white ${
              activeTab === 'editor' ? 'block' : 'hidden'
            } lg:block ${
              isEditorFullscreen ? 'lg:col-span-2' : ''
            } ${
              isPreviewFullscreen ? 'lg:hidden' : ''
            }`}
          >
            <Editor value={markdown} onChange={setMarkdown} />
          </div>

          {/* Preview Section */}
          <div
            className={`h-full bg-white ${
              activeTab === 'preview' ? 'block' : 'hidden'
            } lg:block ${
              isPreviewFullscreen ? 'lg:col-span-2' : ''
            } ${
              isEditorFullscreen ? 'lg:hidden' : ''
            }`}
          >
            <Preview markdown={markdown} />
          </div>
        </div>
      </main>

      <StatsBar markdown={markdown} />
    </div>
  );
}

export default App;
