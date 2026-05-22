// Jest Configuration for EduTrack2
module.exports = {
    testEnvironment: 'node',
    testMatch: ['**/__tests__/**/*.test.js'],
    coverageDirectory: 'coverage',
    collectCoverageFrom: [
        'controllers/**/*.js',
        'middleware/**/*.js',
        'utils/**/*.js',
        '!**/node_modules/**',
    ],
    setupFiles: ['./__tests__/setup.js'],
    testTimeout: 10000,
    verbose: true,
};
