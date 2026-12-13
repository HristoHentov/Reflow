import js from '@eslint/js';
import react from 'eslint-plugin-react';
import globals from 'globals';

export default [
	{ ignores: ['dist/**', 'src-tauri/**', 'node_modules/**'] },
	js.configs.recommended,
	react.configs.flat.recommended,
	{
		files: ['**/*.{js,jsx,mjs}'],
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'module',
			globals: { ...globals.browser, ...globals.node },
		},
		settings: { react: { version: 'detect' } },
		rules: {
			indent: ['error', 'tab', { SwitchCase: 0 }],
			quotes: ['error', 'single', { avoidEscape: true }],
			'jsx-quotes': ['error', 'prefer-single'],
			semi: ['error', 'always'],
			'react/no-unknown-property': 'off',
		},
	},
];
