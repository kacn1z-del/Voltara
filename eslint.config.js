import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist', 'prototipo', 'public'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: { globals: globals.browser },
    rules: {
      // Aviso y no error: hay herramientas terminadas que todavía no tienen botón.
      'no-unused-vars': ['warn', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
]
