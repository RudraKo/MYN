import { storage } from '@/lib/storage';
import { Page } from '@/types';

describe('Storage Module Tests', () => {
  let getItemMock: jest.Mock;
  let setItemMock: jest.Mock;

  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
    
    // Create fresh mocks
    getItemMock = jest.fn();
    setItemMock = jest.fn();
    
    // Override localStorage methods
    Object.defineProperty(global, 'localStorage', {
      value: {
        getItem: getItemMock,
        setItem: setItemMock,
        removeItem: jest.fn(),
        clear: jest.fn(),
      },
      writable: true,
    });
  });

  // Test Case 1: Save and retrieve pages
  test('should save and retrieve pages from localStorage', () => {
    const mockPages: Page[] = [
      {
        id: '1',
        title: 'Test Note',
        icon: '📚',
        blocks: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];

    storage.savePages(mockPages);
    expect(setItemMock).toHaveBeenCalledWith(
      'study-notes-pages',
      JSON.stringify(mockPages)
    );
  });

  // Test Case 2: Return empty array when no pages exist
  test('should return empty array when no pages are stored', () => {
    getItemMock.mockReturnValue(null);
    const pages = storage.getPages();
    expect(pages).toEqual([]);
  });

  // Test Case 3: Save a single page (new page)
  test('should add a new page when saving a page that does not exist', () => {
    const existingPages: Page[] = [
      {
        id: '1',
        title: 'Existing Note',
        icon: '📝',
        blocks: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];

    const newPage: Page = {
      id: '2',
      title: 'New Note',
      icon: '✨',
      blocks: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    getItemMock.mockReturnValue(JSON.stringify(existingPages));
    
    storage.savePage(newPage);

    const savedData = JSON.parse(
      setItemMock.mock.calls[0][1]
    );
    expect(savedData).toHaveLength(2);
    expect(savedData[1].id).toBe('2');
  });

  // Test Case 4: Update an existing page
  test('should update an existing page when saving', () => {
    const existingPages: Page[] = [
      {
        id: '1',
        title: 'Original Title',
        icon: '📝',
        blocks: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];

    const updatedPage: Page = {
      ...existingPages[0],
      title: 'Updated Title',
      updatedAt: Date.now(),
    };

    getItemMock.mockReturnValue(JSON.stringify(existingPages));
    
    storage.savePage(updatedPage);

    const savedData = JSON.parse(
      setItemMock.mock.calls[0][1]
    );
    expect(savedData).toHaveLength(1);
    expect(savedData[0].title).toBe('Updated Title');
  });

  // Test Case 5: Delete a page
  test('should delete a page by id', () => {
    const existingPages: Page[] = [
      {
        id: '1',
        title: 'Note 1',
        icon: '📝',
        blocks: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: '2',
        title: 'Note 2',
        icon: '📚',
        blocks: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ];

    getItemMock.mockReturnValue(JSON.stringify(existingPages));
    
    storage.deletePage('1');

    const savedData = JSON.parse(
      setItemMock.mock.calls[0][1]
    );
    expect(savedData).toHaveLength(1);
    expect(savedData[0].id).toBe('2');
  });

  // Test Case 6: Handle localStorage errors gracefully
  test('should handle localStorage errors gracefully when loading pages', () => {
    getItemMock.mockImplementation(() => {
      throw new Error('Storage error');
    });

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
    const pages = storage.getPages();

    expect(pages).toEqual([]);
    expect(consoleSpy).toHaveBeenCalled();
    consoleSpy.mockRestore();
  });
});
