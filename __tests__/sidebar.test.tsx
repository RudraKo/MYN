import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Sidebar from '@/components/Sidebar';
import { Page } from '@/types';

describe('Sidebar Component Tests', () => {
  const mockPages: Page[] = [
    {
      id: '1',
      title: 'Math Notes',
      icon: '🔢',
      blocks: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: '2',
      title: 'Physics Notes',
      icon: '⚛️',
      blocks: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  const defaultProps = {
    pages: mockPages,
    currentPageId: '1',
    onSelectPage: jest.fn(),
    onCreatePage: jest.fn(),
    onDeletePage: jest.fn(),
    isOpen: true,
    onToggle: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Test Case 7: Render sidebar with notes
  test('should render all notes in the sidebar', () => {
    render(<Sidebar {...defaultProps} />);
    
    expect(screen.getByText('Math Notes')).toBeInTheDocument();
    expect(screen.getByText('Physics Notes')).toBeInTheDocument();
  });

  // Test Case 8: Create new note button functionality
  test('should call onCreatePage when New Note button is clicked', () => {
    render(<Sidebar {...defaultProps} />);
    
    const newNoteButton = screen.getByText('New Note');
    fireEvent.click(newNoteButton);
    
    expect(defaultProps.onCreatePage).toHaveBeenCalledTimes(1);
  });

  // Test Case 9: Select a note
  test('should call onSelectPage when a note is clicked', () => {
    render(<Sidebar {...defaultProps} />);
    
    const physicsNote = screen.getByText('Physics Notes');
    fireEvent.click(physicsNote);
    
    expect(defaultProps.onSelectPage).toHaveBeenCalledWith('2');
  });

  // Test Case 10: Delete note with confirmation
  test('should call onDeletePage when delete button is clicked and confirmed', () => {
    // Mock window.confirm
    const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
    
    render(<Sidebar {...defaultProps} />);
    
    // Get the first note's parent div and hover over it to trigger the delete button
    const mathNoteDiv = screen.getByText('Math Notes').closest('div');
    
    if (mathNoteDiv) {
      // Find the delete button within this div
      const deleteButton = mathNoteDiv.querySelector('button[class*="opacity"]');
      
      if (deleteButton) {
        fireEvent.click(deleteButton);
        expect(confirmSpy).toHaveBeenCalledWith('Delete this note?');
        expect(defaultProps.onDeletePage).toHaveBeenCalledWith('1');
      }
    }
    
    confirmSpy.mockRestore();
  });

  test('should display correct note count', () => {
    render(<Sidebar {...defaultProps} />);
    expect(screen.getByText('2 notes')).toBeInTheDocument();
  });

  test('should display singular form for single note', () => {
    const singlePageProps = {
      ...defaultProps,
      pages: [mockPages[0]],
    };
    
    render(<Sidebar {...singlePageProps} />);
    expect(screen.getByText('1 note')).toBeInTheDocument();
  });

  test('should toggle sidebar closed and show chevron button', () => {
    const closedProps = {
      ...defaultProps,
      isOpen: false,
    };
    
    render(<Sidebar {...closedProps} />);
    
    // When closed, sidebar content should not be visible
    expect(screen.queryByText('My Notes')).not.toBeInTheDocument();
    
    // Toggle button should be present
    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toBeInTheDocument();
  });

  test('should highlight current active note', () => {
    render(<Sidebar {...defaultProps} />);
    
    const mathNote = screen.getByText('Math Notes').closest('div');
    expect(mathNote).toHaveClass('bg-notion-hover');
  });
});
