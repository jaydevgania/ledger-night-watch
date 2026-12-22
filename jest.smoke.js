/** @type {import('jest').Config} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/smoke/**/*.test.ts'],
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { isolatedModules: true }],
  },
  moduleNameMapper: {
    '^@future-agi/(.*)$': '<rootDir>/node_modules/@future-agi/$1/dist/index.js',
  },
  // Ensure the SDK is processed by ts-jest even if it's in node_modules
  transformIgnorePatterns: ['node_modules/(?!@future-agi)'],
};
