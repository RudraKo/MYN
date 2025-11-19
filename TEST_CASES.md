# Study Notes - Test Cases Documentation

This document describes the 10+ comprehensive test cases implemented for the Study Notes application.

## Test Coverage Overview

The test suite covers:
- **Storage Module**: Data persistence and retrieval
- **Sidebar Component**: Navigation and note management UI
- **Block Component**: Content editing blocks

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm test -- --coverage
```

## Test Cases

### Storage Module Tests (`__tests__/storage.test.ts`)

#### Test Case 1: Save and Retrieve Pages
**Purpose**: Verify that pages can be saved to and retrieved from localStorage  
**What it tests**: 
- Storage.savePages() correctly serializes data
- localStorage.setItem is called with correct parameters
- Data integrity is maintained

#### Test Case 2: Empty State Handling
**Purpose**: Ensure the app handles the case when no pages exist  
**What it tests**:
- storage.getPages() returns an empty array when localStorage is empty
- No errors occur when storage is empty
- Proper initialization state

#### Test Case 3: Add New Page
**Purpose**: Verify that new pages are correctly added to existing pages  
**What it tests**:
- storage.savePage() adds a new page to the array
- Existing pages are preserved
- New page is appended to the list

#### Test Case 4: Update Existing Page
**Purpose**: Ensure existing pages can be modified and saved  
**What it tests**:
- storage.savePage() updates an existing page when ID matches
- Only the target page is updated
- Other pages remain unchanged

#### Test Case 5: Delete Page
**Purpose**: Verify that pages can be removed from storage  
**What it tests**:
- storage.deletePage() removes the correct page by ID
- Other pages are preserved
- Array is properly updated

#### Test Case 6: Error Handling
**Purpose**: Ensure graceful handling of localStorage errors  
**What it tests**:
- Catches and handles localStorage exceptions
- Returns empty array on error
- Logs errors to console for debugging

---

### Sidebar Component Tests (`__tests__/sidebar.test.tsx`)

#### Test Case 7: Render Notes List
**Purpose**: Verify that all notes are displayed in the sidebar  
**What it tests**:
- All note titles are rendered
- Note icons are displayed
- Component renders without errors

#### Test Case 8: Create New Note
**Purpose**: Test the "New Note" button functionality  
**What it tests**:
- Clicking "New Note" triggers onCreatePage callback
- Button is accessible and clickable
- Callback is called exactly once

#### Test Case 9: Note Selection
**Purpose**: Verify that clicking a note switches to that note  
**What it tests**:
- Clicking a note triggers onSelectPage with correct ID
- User can navigate between notes
- Event handlers work correctly

#### Test Case 10: Delete Note with Confirmation
**Purpose**: Test note deletion with user confirmation  
**What it tests**:
- Delete button appears on hover
- Confirmation dialog is shown
- onDeletePage is called when confirmed
- Proper event propagation (stopPropagation)

---

### Additional Sidebar Tests

#### Test Case 11: Note Count Display
**Purpose**: Verify correct singular/plural note count display  
**What it tests**:
- Shows "1 note" for single note
- Shows "X notes" for multiple notes
- Count updates dynamically

#### Test Case 12: Sidebar Toggle
**Purpose**: Test sidebar collapse/expand functionality  
**What it tests**:
- Sidebar content hidden when isOpen is false
- Toggle button visible when collapsed
- onToggle callback works correctly

#### Test Case 13: Active Note Highlighting
**Purpose**: Verify visual indication of current note  
**What it tests**:
- Current note has highlighted background
- Correct CSS class applied
- Only one note is highlighted

---

### Block Component Tests (`__tests__/block.test.tsx`)

#### Test Case 14: Paragraph Block
**Purpose**: Test basic text block rendering  
**What it tests**:
- Paragraph block renders with correct placeholder
- Textarea is editable
- Default styling is applied

#### Test Case 15: Heading Blocks
**Purpose**: Verify heading blocks render with correct styling  
**What it tests**:
- Heading1 has correct CSS class
- Content displays properly
- Hierarchical styling works

#### Test Case 16: Bullet List
**Purpose**: Test bullet list block functionality  
**What it tests**:
- Bullet point indicator (•) is shown
- Content is rendered
- Proper indentation and styling

#### Test Case 17: Todo Block with Checkbox
**Purpose**: Verify todo list functionality  
**What it tests**:
- Checkbox renders unchecked by default
- Checkbox state reflects block.checked property
- Checkbox is interactive

#### Test Case 18: Todo Toggle
**Purpose**: Test checkbox interaction  
**What it tests**:
- Clicking checkbox triggers onUpdate
- onUpdate receives { checked: true }
- State management works correctly

#### Test Case 19: Content Editing
**Purpose**: Verify that typing updates block content  
**What it tests**:
- User can type in textarea
- onUpdate is called with new content
- User interaction works as expected

#### Test Case 20: Block Type Menu
**Purpose**: Test the slash command menu  
**What it tests**:
- Typing "/" shows block type menu
- Menu displays all block types
- Menu labels are correct ("BASIC BLOCKS", "Heading 1", etc.)

#### Test Case 21: Quote Block
**Purpose**: Verify quote block rendering  
**What it tests**:
- Quote block has correct CSS class
- Content displays properly
- Styling is applied

#### Test Case 22: Numbered List
**Purpose**: Test numbered list block  
**What it tests**:
- Number indicator "1." is shown
- Content is rendered
- Proper formatting

## Test Technology Stack

- **Jest**: Testing framework
- **React Testing Library**: Component testing utilities
- **@testing-library/user-event**: User interaction simulation
- **@testing-library/jest-dom**: Custom Jest matchers for DOM

## Best Practices Applied

1. **Isolation**: Each test is independent with proper setup/teardown
2. **Mocking**: localStorage and browser APIs are mocked
3. **User-Centric**: Tests focus on user behavior, not implementation details
4. **Coverage**: Tests cover happy paths and edge cases
5. **Descriptive**: Clear test names that describe what is being tested
6. **Maintainable**: Tests are easy to understand and update

## Adding New Tests

When adding features, follow this pattern:

```typescript
test('should [expected behavior]', () => {
  // Arrange: Set up test data and mocks
  const mockData = { ... };
  
  // Act: Perform the action
  render(<Component {...props} />);
  fireEvent.click(screen.getByText('Button'));
  
  // Assert: Verify the result
  expect(mockCallback).toHaveBeenCalled();
});
```

## Continuous Integration

These tests can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Run Tests
  run: npm test -- --ci --coverage
```

## Coverage Goals

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 80%
- **Lines**: > 80%
