module.exports = {
  preset: 'jest-expo',
  testMatch: ['**/*.test.ts'],
  moduleNameMapper: {
    '^immer$': '<rootDir>/node_modules/immer/dist/cjs/index.js',
  },
};
