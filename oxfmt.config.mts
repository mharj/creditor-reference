import {defineConfig} from 'oxfmt';

export default defineConfig({
	ignorePatterns: ['package.json', 'pnpm-lock.yaml'],
	bracketSpacing: false,
	printWidth: 160,
	singleQuote: true,
	sortImports: {
		groups: [
			['value-builtin', 'value-external'],
			['value-internal', 'value-parent', 'value-sibling', 'value-index'],
			{newlinesBetween: true},
			'type-import',
			'unknown',
		],
		newlinesBetween: false,
	},
	tabWidth: 2,
	useTabs: true,
	overrides: [
		{
			files: ['**/*.json'],
			options: {
				useTabs: false,
				tabWidth: 2,
			},
		},
	],
});
