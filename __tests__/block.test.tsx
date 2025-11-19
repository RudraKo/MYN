import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BlockComponent from '@/components/BlockComponent';
import { Block } from '@/types';

describe('BlockComponent Tests', () => {
  const defaultProps = {
    onUpdate: jest.fn(),
    onDelete: jest.fn(),
    onKeyDown: jest.fn(),
    autoFocus: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should render paragraph block with placeholder', () => {
    const block: Block = {
      id: '1',
      type: 'paragraph',
      content: '',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const textarea = screen.getByPlaceholderText("Type '/' for commands");
    expect(textarea).toBeInTheDocument();
  });

  test('should render heading1 block with correct styling', () => {
    const block: Block = {
      id: '1',
      type: 'heading1',
      content: 'Chapter 1',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const textarea = screen.getByDisplayValue('Chapter 1');
    expect(textarea).toHaveClass('heading1');
  });

  test('should render bullet list with bullet point indicator', () => {
    const block: Block = {
      id: '1',
      type: 'bulletList',
      content: 'Item 1',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    expect(screen.getByText('•')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Item 1')).toBeInTheDocument();
  });

  test('should render todo block with checkbox', () => {
    const block: Block = {
      id: '1',
      type: 'todo',
      content: 'Study for exam',
      checked: false,
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  test('should toggle todo checkbox when clicked', () => {
    const block: Block = {
      id: '1',
      type: 'todo',
      content: 'Study for exam',
      checked: false,
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(defaultProps.onUpdate).toHaveBeenCalledWith({ checked: true });
  });

  test('should call onUpdate when content changes', async () => {
    const user = userEvent.setup();
    const block: Block = {
      id: '1',
      type: 'paragraph',
      content: '',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const textarea = screen.getByPlaceholderText("Type '/' for commands");
    await user.type(textarea, 'Hello World');
    
    expect(defaultProps.onUpdate).toHaveBeenCalled();
  });

  test('should show block type menu when "/" is typed', async () => {
    const user = userEvent.setup();
    const block: Block = {
      id: '1',
      type: 'paragraph',
      content: '',
    };

    const { container } = render(<BlockComponent block={block} {...defaultProps} />);
    
    const textarea = screen.getByPlaceholderText("Type '/' for commands");
    
    // Type '/' and wait for menu to appear
    await user.clear(textarea);
    await user.type(textarea, '/');
    
    // Menu should appear with block type options
    expect(await screen.findByText('BASIC BLOCKS')).toBeInTheDocument();
    expect(screen.getByText('Heading 1')).toBeInTheDocument();
    expect(screen.getByText('To-do list')).toBeInTheDocument();
  });

  test('should render quote block with correct styling', () => {
    const block: Block = {
      id: '1',
      type: 'quote',
      content: 'Knowledge is power',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    const textarea = screen.getByDisplayValue('Knowledge is power');
    expect(textarea).toHaveClass('quote');
  });

  test('should render numbered list with number indicator', () => {
    const block: Block = {
      id: '1',
      type: 'numberedList',
      content: 'First step',
    };

    render(<BlockComponent block={block} {...defaultProps} />);
    
    expect(screen.getByText('1.')).toBeInTheDocument();
    expect(screen.getByDisplayValue('First step')).toBeInTheDocument();
  });
});
