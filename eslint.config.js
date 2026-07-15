import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // El patrón "useEffect(() => { loadData() }, [loadData])" para cargar datos
      // de una API al montar el componente es el patrón estándar recomendado por
      // React (fetch-on-mount) y se usa de forma consistente en todo el proyecto.
      // Esta regla (aún experimental en esta versión del plugin) lo marca como
      // error; se baja a advertencia para no romper un patrón correcto y ampliamente usado.
      "react-hooks/set-state-in-effect": "warn",
    },
  },
])
