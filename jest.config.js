module.exports = {
    transform: {
        '^.+\.js$': 'babel-jest',
    },
    transformIgnorePatterns: [
        '/node_modules/(?!jsdom|parse5)',
    ],
    testEnvironment: 'jest-environment-jsdom',
    globals: {
        TextEncoder: require('util').TextEncoder,
        TextDecoder: require('util').TextDecoder,
    },
};