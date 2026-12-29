import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['*.config.js'],
    languageOptions: { globals: globals.node },
  },
  {
    rules: {
      // File dài thì tách nhỏ
      'max-lines': ['error', { max: 200 }],
    },
  },
  {
    // Mọi lời gọi HTTP đi qua src/api/
    files: ['**/*.{js,vue}'],
    ignores: ['src/api/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ regex: '^axios($|/)', message: 'Chỉ import axios trong src/api/.' }] },
      ],
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ImportExpression[source.value=/^axios/]',
          message: 'Chỉ import axios trong src/api/.',
        },
      ],
    },
  },
  prettier,
]
