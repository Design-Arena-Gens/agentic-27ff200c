const { JSDOM } = require('jsdom');
const { createCalculator } = require('../apps/calculator');
const { TextEncoder, TextDecoder } = require('util');

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

describe('Calculator', () => {
    let dom;
    let window;
    let document;
    let windowBody;

    beforeEach(() => {
        dom = new JSDOM('<!DOCTYPE html><html><body></body></html>');
        window = dom.window;
        document = window.document;
        windowBody = document.body;
        createCalculator(windowBody);
    });

    test('should add two numbers', () => {
        const seven = windowBody.querySelector('button:nth-child(5)');
        const plus = windowBody.querySelector('button:nth-child(16)');
        const eight = windowBody.querySelector('button:nth-child(6)');
        const equals = windowBody.querySelector('button:nth-child(19)');
        const display = windowBody.querySelector('.display');

        seven.click();
        plus.click();
        eight.click();
        equals.click();

        expect(display.textContent).toBe('15');
    });
});
