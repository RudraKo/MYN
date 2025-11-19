# Study Notes

A personal notes app for studying, built with Next.js, TypeScript, and Tailwind CSS. This project features a block-based editor with multiple content types, organized note management, and local storage persistence.

## Features

- 📝 **Block-based Editor**: Create and edit different block types including:

  - Paragraphs
  - Headings (H1, H2, H3)
  - Bulleted lists
  - Numbered lists
  - To-do lists with checkboxes
  - Quotes

- 📚 **Note Management**:

  - Create multiple notes for different subjects
  - Add custom icons to notes
  - Rename notes
  - Delete notes
  - Switch between notes

- 💾 **Local Storage**: All your notes and content are automatically saved to your browser's local storage

- 🎨 **Clean UI**: Clean, minimalist interface for focused studying

- ⌨️ **Keyboard Shortcuts**:
  - Type `/` to open the block type menu
  - Press `Enter` to create a new block
  - Press `Backspace` on an empty block to delete it

## Getting Started

### Installation

1. Navigate to the project directory:

```bash
cd notion-clone
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Testing

This project includes comprehensive test coverage with 23 test cases covering:

- Storage operations (localStorage)
- UI components (Sidebar, BlockComponent)
- User interactions and state management

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

### Test Coverage

The test suite includes:

- ✅ 6 storage module tests
- ✅ 7 sidebar component tests
- ✅ 10 block component tests

See [TEST_CASES.md](./TEST_CASES.md) for detailed test documentation.

## Usage

1. **Create a new note**: Click the "New Note" button in the sidebar
2. **Add an icon**: Click "Add icon" at the top of the note to choose an emoji
3. **Edit the title**: Click on the title to rename your note
4. **Add content**:
   - Start typing to add text
   - Type `/` to see all available block types
   - Press `Enter` to create a new block
5. **Navigate**: Use the sidebar to switch between notes
6. **Delete a note**: Hover over a note in the sidebar and click the trash icon

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Beautiful icons
- **UUID**: Unique ID generation for pages and blocks

## Project Structure

```
study-notes/
├── app/
│   ├── page.tsx          # Main application component
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── Sidebar.tsx       # Sidebar navigation
│   ├── Editor.tsx        # Main editor component
│   └── BlockComponent.tsx # Individual block component
├── lib/
│   └── storage.ts        # Local storage utilities
├── types/
│   └── index.ts          # TypeScript type definitions
└── package.json
```

## Future Enhancements

- [ ] Rich text formatting (bold, italic, underline)
- [ ] Drag and drop to reorder blocks
- [ ] Organize notes by subject/category
- [ ] Search functionality
- [ ] Export notes to PDF/Markdown
- [ ] Dark mode for night studying
- [ ] Flashcard mode for quick review
- [ ] Image and diagram support
- [ ] Code blocks with syntax highlighting for programming notes
- [ ] Cloud sync across devices

## License

MIT
