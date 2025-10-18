import { createCalculator } from '../apps/calculator.js';
import { createNotepad } from '../apps/notepad.js';
import { createTerminal } from '../apps/terminal.js';
import { createFinder } from '../apps/finder.js';

export default class WindowManager {
    constructor() {
        this.windows = {};
        this.activeWindow = null;
        this.zIndexCounter = 1000;
    }

    createWindow(app) {
        const windowId = `window-${app}-${Date.now()}`;
        const windowElement = document.createElement('div');
        windowElement.className = 'window';
        windowElement.id = windowId;
        
        let width = '400px';
        let height = '300px';
        if (app === 'calculator') {
            width = '250px';
            height = '400px';
        } else if (app === 'notepad') {
            width = '500px';
            height = '400px';
        } else if (app === 'terminal') {
            width = '600px';
            height = '400px';
        } else if (app === 'finder') {
            width = '700px';
            height = '500px';
        }

        windowElement.style.width = width;
        windowElement.style.height = height;
        windowElement.style.top = `${Math.random() * (window.innerHeight - parseInt(height))}px`;
        windowElement.style.left = `${Math.random() * (window.innerWidth - parseInt(width))}px`;
        windowElement.style.zIndex = this.zIndexCounter++;

        const header = this.createWindowHeader(app);
        const body = document.createElement('div');
        body.className = 'window-body';
        
        if (app === 'calculator') {
            this.loadCSS('calculator');
            createCalculator(body);
        } else if (app === 'notepad') {
            this.loadCSS('notepad');
            createNotepad(body);
        } else if (app === 'terminal') {
            this.loadCSS('terminal');
            createTerminal(body);
        } else if (app === 'finder') {
            this.loadCSS('finder');
            createFinder(body);
        } else {
            body.innerHTML = `Content for ${app}`;
        }

        windowElement.appendChild(header);
        windowElement.appendChild(body);

        document.getElementById('desktop').appendChild(windowElement);

        this.windows[windowId] = {
            element: windowElement,
            app: app
        };

        this.setActive(windowId);
        this.makeDraggable(windowId);
    }

    createWindowHeader(app) {
        const header = document.createElement('div');
        header.className = 'window-header';

        const trafficLights = document.createElement('div');
        trafficLights.className = 'traffic-lights';
        const close = document.createElement('div');
        close.className = 'traffic-light close';
        const minimize = document.createElement('div');
        minimize.className = 'traffic-light minimize';
        const maximize = document.createElement('div');
        maximize.className = 'traffic-light maximize';
        trafficLights.appendChild(close);
        trafficLights.appendChild(minimize);
        trafficLights.appendChild(maximize);

        const title = document.createElement('div');
        title.className = 'window-title';
        title.textContent = app.charAt(0).toUpperCase() + app.slice(1);

        header.appendChild(trafficLights);
        header.appendChild(title);

        close.addEventListener('click', (e) => {
            e.stopPropagation();
            this.closeWindow(header.parentElement.id);
        });

        return header;
    }

    closeWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            const app = this.windows[windowId].app;
            this.unloadCSS(app);
            windowElement.remove();
            delete this.windows[windowId];
        }
    }

    setActive(windowId) {
        if (this.activeWindow && this.windows[this.activeWindow]) {
            this.windows[this.activeWindow].element.style.zIndex = this.zIndexCounter - 2;
        }
        this.activeWindow = windowId;
        this.windows[windowId].element.style.zIndex = this.zIndexCounter++;
    }

    makeDraggable(windowId) {
        const windowElement = document.getElementById(windowId);
        const header = windowElement.querySelector('.window-header');
        let isDragging = false;
        let offsetX, offsetY;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            offsetX = e.clientX - windowElement.offsetLeft;
            offsetY = e.clientY - windowElement.offsetTop;
            this.setActive(windowId);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                windowElement.style.left = `${e.clientX - offsetX}px`;
                windowElement.style.top = `${e.clientY - offsetY}px`;
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    loadCSS(app) {
        const link = document.createElement('link');
        link.id = `css-${app}`;
        link.rel = 'stylesheet';
        link.href = `css/${app}.css`;
        document.head.appendChild(link);
    }

    unloadCSS(app) {
        const link = document.getElementById(`css-${app}`);
        if (link) {
            link.remove();
        }
    }
}
