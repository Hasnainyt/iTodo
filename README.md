# iTodo 📝

A clean, simple todo list app built with React and Vite. Add, edit, complete, and delete tasks — all saved locally in your browser.

## Features

- ➕ Add new todos
- ✏️ Edit existing todos
- ✅ Mark todos as complete/incomplete
- 🗑️ Delete todos
- 🔍 Filter view: see all todos or only completed ones
- 💾 Persistent storage using `localStorage` — your todos are saved even after refreshing
- 📱 Responsive UI styled with Tailwind CSS

## Tech Stack

- **React** – UI library
- **Vite** – build tool & dev server
- **Tailwind CSS** – styling
- **react-icons** – icons (edit/delete buttons)
- **uuid** – unique IDs for each todo

## Getting Started

### Prerequisites
- Node.js installed on your machine

### Installation

```bash
git clone https://github.com/yourusername/itodo.git
cd itodo
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local URL shown in your terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
```

## Usage

1. Type a task into the input box and click **ADD**
2. Click the checkbox to mark a task complete/incomplete
3. Use the edit (✏️) icon to modify a task, or the delete (🗑️) icon to remove it
4. Use the navbar to toggle between **HOME** (all todos) and **COMPLETED TASKS** view

## License

This project is open source and available under the [MIT License](LICENSE).