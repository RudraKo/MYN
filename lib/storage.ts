import { Page } from '@/types';

const STORAGE_KEY = 'study-notes-pages';

export const storage = {
  getPages: (): Page[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading pages:', error);
      return [];
    }
  },

  savePages: (pages: Page[]): void => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
    } catch (error) {
      console.error('Error saving pages:', error);
    }
  },

  savePage: (page: Page): void => {
    const pages = storage.getPages();
    const index = pages.findIndex(p => p.id === page.id);
    if (index >= 0) {
      pages[index] = page;
    } else {
      pages.push(page);
    }
    storage.savePages(pages);
  },

  deletePage: (pageId: string): void => {
    const pages = storage.getPages().filter(p => p.id !== pageId);
    storage.savePages(pages);
  },
};
