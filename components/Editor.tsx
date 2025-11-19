'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Page, Block } from '@/types';
import { v4 as uuidv4 } from 'uuid';
import BlockComponent from '@/components/BlockComponent';
import { Menu, Smile } from 'lucide-react';

interface EditorProps {
  page: Page;
  onUpdatePage: (page: Page) => void;
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Editor({ page, onUpdatePage, onToggleSidebar, sidebarOpen }: EditorProps) {
  const [title, setTitle] = useState(page.title);
  const [icon, setIcon] = useState(page.icon || '');
  const [showIconPicker, setShowIconPicker] = useState(false);
  const titleRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setTitle(page.title);
    setIcon(page.icon || '');
  }, [page.id, page.title, page.icon]);

  const handleTitleChange = (newTitle: string) => {
    setTitle(newTitle);
    onUpdatePage({
      ...page,
      title: newTitle,
      updatedAt: Date.now(),
    });
  };

  const handleIconChange = (newIcon: string) => {
    setIcon(newIcon);
    onUpdatePage({
      ...page,
      icon: newIcon,
      updatedAt: Date.now(),
    });
    setShowIconPicker(false);
  };

  const handleBlockUpdate = (blockId: string, updates: Partial<Block>) => {
    const updatedBlocks = page.blocks.map(block =>
      block.id === blockId ? { ...block, ...updates } : block
    );
    onUpdatePage({
      ...page,
      blocks: updatedBlocks,
      updatedAt: Date.now(),
    });
  };

  const handleBlockDelete = (blockId: string) => {
    const updatedBlocks = page.blocks.filter(block => block.id !== blockId);
    onUpdatePage({
      ...page,
      blocks: updatedBlocks,
      updatedAt: Date.now(),
    });
  };

  const handleAddBlock = (afterBlockId?: string, type: Block['type'] = 'paragraph') => {
    const newBlock: Block = {
      id: uuidv4(),
      type,
      content: '',
    };

    let updatedBlocks: Block[];
    if (afterBlockId) {
      const index = page.blocks.findIndex(b => b.id === afterBlockId);
      updatedBlocks = [
        ...page.blocks.slice(0, index + 1),
        newBlock,
        ...page.blocks.slice(index + 1),
      ];
    } else {
      updatedBlocks = [...page.blocks, newBlock];
    }

    onUpdatePage({
      ...page,
      blocks: updatedBlocks,
      updatedAt: Date.now(),
    });

    return newBlock.id;
  };

  const handleKeyDown = (e: React.KeyboardEvent, blockId: string, blockIndex: number) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddBlock(blockId);
    } else if (e.key === 'Backspace') {
      const block = page.blocks.find(b => b.id === blockId);
      if (block && block.content === '') {
        e.preventDefault();
        handleBlockDelete(blockId);
      }
    }
  };

  const commonEmojis = ['📄', '📝', '✨', '🎯', '💡', '📚', '🚀', '💼', '🎨', '🔥', '⚡', '🌟', '👋', '📌', '✅', '🎉'];

  return (
    <div className="h-full flex flex-col bg-white">
      <div className="border-b border-gray-200 px-6 py-3 flex items-center gap-3">
        {!sidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-notion-hover rounded"
          >
            <Menu size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-16 py-12">
          {/* Icon and Icon Picker */}
          <div className="mb-4 relative">
            {icon ? (
              <button
                onClick={() => setShowIconPicker(!showIconPicker)}
                className="text-6xl hover:bg-notion-hover rounded p-2 transition-colors"
              >
                {icon}
              </button>
            ) : (
              <button
                onClick={() => setShowIconPicker(!showIconPicker)}
                className="text-notion-text-light hover:bg-notion-hover rounded p-2 flex items-center gap-2 text-sm"
              >
                <Smile size={20} />
                <span>Add icon</span>
              </button>
            )}

            {showIconPicker && (
              <div className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-10">
                <div className="grid grid-cols-8 gap-2">
                  {commonEmojis.map(emoji => (
                    <button
                      key={emoji}
                      onClick={() => handleIconChange(emoji)}
                      className="text-2xl hover:bg-notion-hover rounded p-2 transition-colors"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => handleIconChange('')}
                  className="mt-2 w-full text-sm text-notion-text-light hover:bg-notion-hover rounded p-2"
                >
                  Remove icon
                </button>
              </div>
            )}
          </div>

          {/* Title */}
          <textarea
            ref={titleRef}
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Untitled"
            className="w-full text-4xl font-bold text-notion-text outline-none resize-none mb-4 bg-transparent"
            rows={1}
            style={{ minHeight: '1.2em' }}
            onInput={(e) => {
              const target = e.target as HTMLTextAreaElement;
              target.style.height = 'auto';
              target.style.height = target.scrollHeight + 'px';
            }}
          />

          {/* Blocks */}
          <div className="space-y-1">
            {page.blocks.length === 0 ? (
              <BlockComponent
                block={{
                  id: 'temp',
                  type: 'paragraph',
                  content: '',
                }}
                onUpdate={(updates: Partial<Block>) => {
                  const newBlock: Block = {
                    id: uuidv4(),
                    type: 'paragraph',
                    content: updates.content || '',
                  };
                  onUpdatePage({
                    ...page,
                    blocks: [newBlock],
                    updatedAt: Date.now(),
                  });
                }}
                onDelete={() => {}}
                onKeyDown={() => {}}
                autoFocus={false}
              />
            ) : (
              page.blocks.map((block, index) => (
                <BlockComponent
                  key={block.id}
                  block={block}
                  onUpdate={(updates: Partial<Block>) => handleBlockUpdate(block.id, updates)}
                  onDelete={() => handleBlockDelete(block.id)}
                  onKeyDown={(e: React.KeyboardEvent) => handleKeyDown(e, block.id, index)}
                  autoFocus={false}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
