'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Editor from '@/components/Editor';
import { Page } from '@/types';
import { storage } from '@/lib/storage';
import { v4 as uuidv4 } from 'uuid';

export default function Home() {
  const [pages, setPages] = useState<Page[]>([]);
  const [currentPageId, setCurrentPageId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const loadedPages = storage.getPages();
    if (loadedPages.length === 0) {
      // Create a default page
      const defaultPage: Page = {
        id: uuidv4(),
        title: 'My First Note',
        icon: '📚',
        blocks: [
          {
            id: uuidv4(),
            type: 'heading1',
            content: 'Welcome to Your Study Notes!',
          },
          {
            id: uuidv4(),
            type: 'paragraph',
            content: 'Start organizing your study materials here. Create different pages for each subject or topic.',
          },
        ],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      storage.savePage(defaultPage);
      setPages([defaultPage]);
      setCurrentPageId(defaultPage.id);
    } else {
      setPages(loadedPages);
      setCurrentPageId(loadedPages[0].id);
    }
  }, []);

  const currentPage = pages.find(p => p.id === currentPageId);

  const handleCreatePage = () => {
    const newPage: Page = {
      id: uuidv4(),
      title: 'Untitled',
      blocks: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    storage.savePage(newPage);
    setPages([...pages, newPage]);
    setCurrentPageId(newPage.id);
  };

  const handleUpdatePage = (updatedPage: Page) => {
    const updatedPages = pages.map(p => 
      p.id === updatedPage.id ? updatedPage : p
    );
    setPages(updatedPages);
    storage.savePage(updatedPage);
  };

  const handleDeletePage = (pageId: string) => {
    storage.deletePage(pageId);
    const updatedPages = pages.filter(p => p.id !== pageId);
    setPages(updatedPages);
    if (currentPageId === pageId && updatedPages.length > 0) {
      setCurrentPageId(updatedPages[0].id);
    } else if (updatedPages.length === 0) {
      setCurrentPageId(null);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar
        pages={pages}
        currentPageId={currentPageId}
        onSelectPage={setCurrentPageId}
        onCreatePage={handleCreatePage}
        onDeletePage={handleDeletePage}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <main className="flex-1 overflow-hidden">
        {currentPage ? (
          <Editor
            page={currentPage}
            onUpdatePage={handleUpdatePage}
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            sidebarOpen={sidebarOpen}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-notion-text-light">
            <div className="text-center">
              <p className="text-xl mb-4">No notes yet</p>
              <button
                onClick={handleCreatePage}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Create your first note
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
