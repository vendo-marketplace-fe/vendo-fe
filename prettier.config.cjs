/** @type {import('prettier').Config} */
module.exports = {
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  trailingComma: 'all',
  endOfLine: 'lf',

  bracketSpacing: true,
  bracketSameLine: false,
  singleAttributePerLine: true,

  plugins: [
    '@ianvs/prettier-plugin-sort-imports',
    'prettier-plugin-tailwindcss',
  ],

  importOrder: [
    '^(react|react-dom|react-router-dom)$',
    '',
    '<THIRD_PARTY_MODULES>',
    '',
    '^src/types(.*)$',
    '^src/config(.*)$',
    '^src/lib(.*)$',
    '^src/hooks(.*)$',
    '^src/providers(.*)$',
    '^src/components/(.*)$',
    '^src/layouts/(.*)$',
    '^src/pages/(.*)$',
    '^src/routes(.*)$',
    '^src/services(.*)$',
    '^src/utils(.*)$',
    '',
    '^[./]',
    '',
    '\\.css$',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  importOrderTypeScriptVersion: '5.0.0',
};