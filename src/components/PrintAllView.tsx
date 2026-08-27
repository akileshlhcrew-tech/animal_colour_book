import React from 'react';
import { BOOK_PAGES } from '../data/pages';
import { PageRenderer } from './PageRenderer';

interface PrintAllViewProps {
  childName?: string;
  childAge?: string;
}

export const PrintAllView: React.FC<PrintAllViewProps> = ({
  childName = '',
  childAge = '',
}) => {
  return (
    <div
      id="print-all-book-container"
      className="print-only hidden print:block bg-white text-black"
    >
      {BOOK_PAGES.map((page) => (
        <div
          key={page.pageNumber}
          id={`print-page-${page.pageNumber}`}
          className="print-page w-[210mm] h-[297mm] p-[12mm] box-border bg-white flex flex-col justify-between"
          style={{ pageBreakAfter: 'always', breakAfter: 'page' }}
        >
          <PageRenderer
            page={page}
            isPrintMode={true}
            childName={childName}
            childAge={childAge}
          />
        </div>
      ))}
    </div>
  );
};
