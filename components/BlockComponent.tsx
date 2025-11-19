'use client';

import { useRef, useEffect, useState } from 'react';
import { Block } from '@/types';
import { 
  Type, 
  Heading1, 
  Heading2, 
  Heading3, 
  List, 
  ListOrdered, 
  CheckSquare, 
  Quote,
  ChevronDown 
} from 'lucide-react';

interface BlockComponentProps {
  block: Block;
  onUpdate: (updates: Partial<Block>) => void;
  onDelete: () => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  autoFocus?: boolean;
}

export default function BlockComponent({
  block,
  onUpdate,
  onDelete,
  onKeyDown,
  autoFocus = false,
}: BlockComponentProps) {
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const contentRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoFocus && contentRef.current) {
      contentRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.height = 'auto';
      contentRef.current.style.height = contentRef.current.scrollHeight + 'px';
    }
  }, [block.content]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newContent = e.target.value;
    
    // Check for slash commands
    if (newContent === '/') {
      setShowTypeMenu(true);
      return;
    }
    
    onUpdate({ content: newContent });
  };

  const handleTypeChange = (newType: Block['type']) => {
    onUpdate({ type: newType, content: block.content.replace('/', '') });
    setShowTypeMenu(false);
    setTimeout(() => contentRef.current?.focus(), 0);
  };

  const handleCheckboxChange = () => {
    onUpdate({ checked: !block.checked });
  };

  const getPlaceholder = () => {
    switch (block.type) {
      case 'heading1':
        return 'Heading 1';
      case 'heading2':
        return 'Heading 2';
      case 'heading3':
        return 'Heading 3';
      case 'bulletList':
        return 'List';
      case 'numberedList':
        return 'Numbered list';
      case 'todo':
        return 'To-do';
      case 'quote':
        return 'Quote';
      default:
        return "Type '/' for commands";
    }
  };

  const getClassName = () => {
    const base = 'block-content w-full';
    switch (block.type) {
      case 'heading1':
        return `${base} heading1`;
      case 'heading2':
        return `${base} heading2`;
      case 'heading3':
        return `${base} heading3`;
      case 'quote':
        return `${base} quote`;
      default:
        return base;
    }
  };

  const blockTypes = [
    { type: 'paragraph' as const, icon: Type, label: 'Text', description: 'Plain text' },
    { type: 'heading1' as const, icon: Heading1, label: 'Heading 1', description: 'Big section heading' },
    { type: 'heading2' as const, icon: Heading2, label: 'Heading 2', description: 'Medium section heading' },
    { type: 'heading3' as const, icon: Heading3, label: 'Heading 3', description: 'Small section heading' },
    { type: 'bulletList' as const, icon: List, label: 'Bulleted list', description: 'Create a simple list' },
    { type: 'numberedList' as const, icon: ListOrdered, label: 'Numbered list', description: 'Create a list with numbering' },
    { type: 'todo' as const, icon: CheckSquare, label: 'To-do list', description: 'Track tasks with a checkbox' },
    { type: 'quote' as const, icon: Quote, label: 'Quote', description: 'Capture a quote' },
  ];

  return (
    <div className="group relative flex items-start gap-2 py-1">
      {/* Block Type Indicator */}
      <div className="flex items-center gap-1 pt-1">
        {block.type === 'bulletList' && (
          <span className="text-notion-text-light">•</span>
        )}
        {block.type === 'numberedList' && (
          <span className="text-notion-text-light text-sm">1.</span>
        )}
        {block.type === 'todo' && (
          <input
            type="checkbox"
            checked={block.checked || false}
            onChange={handleCheckboxChange}
            className="w-4 h-4 cursor-pointer"
          />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 relative">
        <textarea
          ref={contentRef}
          value={block.content}
          onChange={handleContentChange}
          onKeyDown={onKeyDown}
          placeholder={getPlaceholder()}
          className={getClassName()}
          rows={1}
        />

        {/* Type Menu */}
        {showTypeMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-20 w-64 max-h-96 overflow-y-auto">
            <div className="p-2">
              <div className="text-xs text-notion-text-light px-2 py-1 font-semibold">
                BASIC BLOCKS
              </div>
              {blockTypes.map(({ type, icon: Icon, label, description }) => (
                <button
                  key={type}
                  onClick={() => handleTypeChange(type)}
                  className="w-full flex items-start gap-3 px-2 py-2 hover:bg-notion-hover rounded text-left"
                >
                  <Icon size={18} className="text-notion-text-light mt-0.5" />
                  <div>
                    <div className="text-sm text-notion-text">{label}</div>
                    <div className="text-xs text-notion-text-light">{description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
