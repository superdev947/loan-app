module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react', '@typescript-eslint'],
  rules: {
    'no-mixed-spaces-and-tabs': 0,
    'prettier/prettier': [
      2,
      {
        trailingComma: 'es5',
        singleQuote: true,
        proseWrap: 'always',
        requireConfig: false,
        useTabs: false,
        bracketSpacing: true,
        jsxBracketSameLine: false,
        semi: true,
        tabWidth: 2,
        endOfLine: 'auto',
        'editor.formatOnSave': true,
      },
    ],
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
