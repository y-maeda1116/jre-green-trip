// security-base の共通設定（configs/eslint.config.base.mjs）に、このリポジトリの実行環境を足したもの。
import securityBase from './configs/eslint.config.base.mjs';
import globals from 'globals';

export default [
  ...securityBase,
  {
    ignores: ['test-results/', 'playwright-report/'],
  },
  {
    // サイト本体は <script> で順に読み込む素の JS（ビルドなし）。
    // ファイルをまたいで関数・定数を共有するため、未定義・未使用の検査は対象外にする。
    files: ['docs/**/*.js'],
    languageOptions: {
      sourceType: 'script',
      globals: { ...globals.browser, module: 'readonly' },
    },
    rules: {
      'no-undef': 'off',
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['tests/**/*.js', 'scripts/**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
  },
];
