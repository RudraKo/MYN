'use client';

import { Page } from '@/types';
import { Plus, FileText, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';

interface SidebarProps {
  pages: Page[];
  currentPageId: string | null;
  onSelectPage: (pageId: string) => void;
  onCreatePage: () => void;
  onDeletePage: (pageId: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({
  pages,
  currentPageId,
  onSelectPage,
  onCreatePage,
  onDeletePage,
  isOpen,
  onToggle,
}: SidebarProps) {
  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-10 p-2 hover:bg-notion-hover rounded"
      >
        <ChevronRight size={20} />
      </button>
    );
  }

  return (
    <aside className="w-64 bg-notion-sidebar border-r border-gray-200 flex flex-col h-screen">
      <div className="p-4 flex items-center justify-between border-b border-gray-200">
        <h1 className="font-semibold text-lg text-notion-text">My Notes</h1>
        <button
          onClick={onToggle}
          className="p-1 hover:bg-notion-hover rounded"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="p-3">
        <button
          onClick={onCreatePage}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-notion-text hover:bg-notion-hover rounded transition-colors"
        >
          <Plus size={16} />
          <span>New Note</span>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-2">
        <div className="space-y-1">
          {pages.map(page => (
            <div
              key={page.id}
              className={`group flex items-center gap-2 px-3 py-2 rounded cursor-pointer transition-colors ${
                currentPageId === page.id
                  ? 'bg-notion-hover'
                  : 'hover:bg-notion-hover'
              }`}
              onClick={() => onSelectPage(page.id)}
            >
              <span className="text-lg">{page.icon || '📄'}</span>
              <span className="flex-1 text-sm text-notion-text truncate">
                {page.title || 'Untitled'}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Delete this note?')) {
                    onDeletePage(page.id);
                  }
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white rounded transition-opacity"
              >
                <Trash2 size={14} className="text-notion-text-light" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-gray-200 text-xs text-notion-text-light">
        {pages.length} {pages.length === 1 ? 'note' : 'notes'}
      </div>
    </aside>
  );
}
