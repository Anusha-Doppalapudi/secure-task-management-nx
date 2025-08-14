module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: '<rootDir>/../../tsconfig.base.json' }],
  },
  testMatch: ['**/?(*.)+(spec).ts']
};
