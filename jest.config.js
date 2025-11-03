const config = {
  preset: 'ts-jest', 
  
  testEnvironment: 'jsdom',
  
  transform: {
    '^.+\\.(ts|tsx|js|jsx)$': ['ts-jest', {
        isolatedModules: true, 
    }],
  },
  
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'], 

  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(gif|ttf|eot|svg|png|jpg)$': '<rootDir>/__mocks__/fileMock.js',
  },
  
  transformIgnorePatterns: ['/node_modules/'],
};

export default config;
