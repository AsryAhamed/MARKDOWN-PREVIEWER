import React, { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';

// Configure marked options
marked.setOptions({
  breaks: true,
  gfm: true,
  headerIds: true,
  mangle: false,
});

const Preview = ({ markdown }) => {
  const htmlContent = useMemo(() => {
    const rawHTML = marked(markdown || '');
    return DOMPurify.sanitize(rawHTML);
  }, [markdown]);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-300">
        <h2 className="text-sm font-semibold text-gray-700">PREVIEW</h2>
      </div>
      <div 
        className="flex-1 overflow-y-auto p-6 prose prose-sm sm:prose lg:prose-lg max-w-none
                   prose-headings:font-bold prose-headings:text-gray-900
                   prose-p:text-gray-700 prose-p:leading-relaxed
                   prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                   prose-strong:text-gray-900 prose-strong:font-bold
                   prose-code:text-pink-600 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                   prose-pre:bg-gray-900 prose-pre:text-gray-100
                   prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50 prose-blockquote:italic
                   prose-ul:list-disc prose-ol:list-decimal
                   prose-table:border-collapse prose-th:border prose-th:border-gray-300 prose-th:bg-gray-100 prose-th:p-2
                   prose-td:border prose-td:border-gray-300 prose-td:p-2
                   prose-img:rounded-lg prose-img:shadow-md"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  );
};

export default Preview;