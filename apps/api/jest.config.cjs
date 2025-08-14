module.exports = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', { tsconfig: '<rootDir>/../../tsconfig.base.json' }],
  },
  testMatch: ['**/?(*.)+(spec).ts']
};
