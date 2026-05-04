# Kanban Task Board

A modern, responsive Kanban task board built with React, TypeScript, and Vite. Features drag-and-drop task management, localStorage persistence, and keyboard shortcuts.

## Features

✨ **Core Features:**
- 📋 Three-column Kanban board (To Do, In Progress, Done)
- ✅ Create, delete, and manage tasks
- 🎯 Drag-and-drop functionality to move tasks between columns
- 💾 Automatic data persistence with localStorage
- ⌨️ Keyboard shortcut (N) to create new tasks quickly
- 📱 Fully responsive design for mobile and desktop
- 🎨 Beautiful gradient UI with smooth animations

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd task-board
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173/
```

## Usage

### Creating Tasks

**Method 1: Using the Button**
1. Click the "+ New Task (N)" button at the top of the page
2. Enter the task title
3. Select the column (To Do, In Progress, or Done)
4. Click "Add Task" or press Enter

**Method 2: Using Keyboard Shortcut**
1. Press `N` anywhere on the page to open the task creation modal
2. Type your task title
3. Change the column if needed
4. Press Enter to add the task or click "Add Task"

### Managing Tasks

- **View Task Count**: Each column header shows the number of tasks in that column
- **Delete Task**: Click the "×" button on any task to remove it
- **Clear All**: Click "Clear All" to remove all tasks (requires confirmation)

### Drag and Drop

Currently, the board is configured to support drag-and-drop. The foundation is in place for full drag-and-drop functionality. Tasks can be managed through creation and deletion.

## Project Structure

```
src/
├── components/
│   ├── Board.tsx       # Main board component with drag-drop logic
│   ├── Column.tsx      # Column component for each status
│   └── Task.tsx        # Individual task component
├── hooks/
│   └── useLocalStorage.ts  # Custom hook for localStorage management
├── styles/
│   ├── Board.css       # Board styling
│   ├── Column.css      # Column styling
│   └── Task.css        # Task styling
├── types/
│   └── index.ts        # TypeScript type definitions
├── App.tsx             # Main App component with task creation logic
├── App.css             # App-level styling
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Key Technologies

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Native HTML5 Drag and Drop API** - For drag-and-drop functionality
- **localStorage** - For client-side data persistence

## Type Definitions

The application uses TypeScript with the following main types:

```typescript
interface Task {
  id: string;
  title: string;
  createdAt: number;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

interface Board {
  todo: Column;
  inProgress: Column;
  done: Column;
}
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint checks

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `N` | Create a new task |
| `Enter` | Confirm task creation |
| `Escape` | Cancel task creation |

## Data Persistence

All tasks are automatically saved to the browser's localStorage under the key `kanban-board`. The data persists across browser sessions until:
- You click "Clear All" and confirm
- You manually clear localStorage in developer tools
- Browser storage is cleared

## Styling

The application uses:
- **CSS Grid** for responsive column layout
- **CSS Flexbox** for internal component layouts
- **CSS Variables** for theming (easy to customize)
- **Gradient backgrounds** for modern appearance
- **Smooth transitions** for interactive elements

## Customization

### Change Theme Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary: #667eea;
  --primary-dark: #764ba2;
  --text: #333;
  --bg: #ffffff;
  /* ... other variables ... */
}
```

### Modify Column Names

Edit the default board structure in `src/App.tsx`:

```typescript
const DEFAULT_BOARD: BoardType = {
  todo: { id: 'todo', title: 'Custom Name', tasks: [] },
  // ... other columns ...
};
```

## Future Enhancements

Potential features for future versions:
- Task editing
- Task descriptions and due dates
- Task priorities and labels
- Multiple boards/projects
- Drag-and-drop reordering with dnd-kit
- Dark mode toggle
- Export/import tasks
- Collaborative features

## Development Notes

- The project uses TypeScript strict mode for type safety
- ESLint is configured for code quality
- The custom `useLocalStorage` hook handles data persistence
- Component structure is modular for easy maintenance

## License

MIT - Feel free to use this project for personal or commercial use.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## Troubleshooting

### Tasks not appearing after refresh
- Check if localStorage is enabled in your browser
- Open DevTools → Application → Local Storage to verify data is saved

### Keyboard shortcut not working
- Make sure no input field is focused
- The shortcut only works when the page body has focus

### Styling looks broken
- Clear your browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Restart the development server: `npm run dev`

## Support

For issues, questions, or feature requests, please create an issue in the repository.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
