## ESP32 HWOTP Frontend

This is a frontend application for managing secrets and settings for ESP32 HWOTP devices. Built with React and Vite, it provides a modern UI for interacting with device secrets, backup/restore operations, and settings management.

---

### Features

- **Secrets Management**: Add, update, delete, sort, and view secrets securely.
- **Settings Management**: Fetch, update, backup, and restore device settings.
- **Table with Pagination**: Easily browse large lists of secrets/settings.
- **Custom Input Components**: User-friendly forms for secrets and settings.
- **Alert System**: Visual feedback for user actions and errors.

---

### Folder Structure

```
src/
  api/
   secrets/        # API logic for secrets (CRUD, sort)
   settings/       # API logic for settings (fetch, update, backup, restore)
  assets/           # Static assets (e.g., react.svg)
  components/       # UI components (forms, tables, alerts, inputs)
  App.tsx           # Main React app component
  main.tsx          # Entry point
  App.css, index.css, ... # Styles
```

---

### Getting Started

1. **Install dependencies**
  ```pwsh
  npm install
  ```

2. **Run the development server**
  ```pwsh
  npm run dev
  ```

3. **Build for production**
  ```pwsh
  npm run build
  ```

4. **Preview production build**
  ```pwsh
  npm run preview
  ```

---

### Usage

Open the app in your browser (default: http://localhost:5173). Use the UI to manage secrets and settings for your ESP32 HWOTP device. All API logic is in the `src/api` folder, and UI components are in `src/components`.

---

### Main Files

- `src/App.tsx`: Main application logic and routing.
- `src/components/SecretsForm.tsx`, `SettingsForm.tsx`: Forms for secrets/settings.
- `src/components/TableWithPagination.tsx`: Table UI with pagination.
- `src/api/secrets/`, `src/api/settings/`: API functions for backend communication.

---

### Customization

You can extend the UI by adding new components to `src/components` or new API endpoints to `src/api`. Styles can be customized in the CSS files.

---

### License

See LICENSE file for details.
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname,
  },
}
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
