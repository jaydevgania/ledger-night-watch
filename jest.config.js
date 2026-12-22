/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { isolatedModules: true }],
  },
  moduleNameMapper: {
    '^@future-agi/(.*)$': '<rootDir>/node_modules/@future-agi/$1/dist/index.js',
  },
  transformIgnorePatterns: [],
  testPathIgnorePatterns: ['/dist/', '/tests/smoke/']
};
