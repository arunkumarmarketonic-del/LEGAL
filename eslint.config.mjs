import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'wordpress-theme/**/*'],
  },
  firebaseRulesPlugin.configs['flat/recommended'],
];
