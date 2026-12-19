import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
		nursery: 'warn',
		pedantic: 'warn',
		perf: 'warn',
		restriction: 'warn',
		style: 'warn',
		suspicious: 'warn',
	},
	rules: {
		'default-case': 'off',
		'eslint/no-inline-comments': 'off',
		'eslint/one-var': 'off',
		'eslint/sort-imports': 'off', // Disabled because import sorting is handled by oxfmt
		'func-style': ['error', 'declaration'],
		'no-magic-numbers': 'off',
		'no-undefined': 'off',
		'prefer-named-capture-group': 'off',
		'sort-keys': 'off',
		'unicorn/filename-case': 'off',
		'unicorn/no-array-reduce': 'off',
		'unicorn/no-array-reverse': 'off',
		'unicorn/no-null': 'off',
		'unicorn/prefer-spread': 'off',
		'unicorn/switch-case-braces': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
			},
		},
	],
});
