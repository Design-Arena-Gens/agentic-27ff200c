import WindowManager from './WindowManager.js';

const dockItems = document.querySelectorAll('.dock-item');
const dateTimeElement = document.getElementById('date-time');
const windowManager = new WindowManager();

function updateDateTime() {
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
}

function initDock() {
    dockItems.forEach(item => {
        item.addEventListener('mousemove', e => {
            const itemRect = item.getBoundingClientRect();
            const offset = (e.clientX - itemRect.left) / itemRect.width;
            
            let scale = 1.5 - 0.5 * Math.abs(offset - 0.5) * 2;

            item.style.transform = `scale(${scale})`;
            item.style.marginBottom = `${(scale - 1) * 30}px`;

            const prev = item.previousElementSibling;
            if (prev && prev.classList.contains('dock-item')) {
                let prevScale = 1 + (scale - 1) * 0.5;
                prev.style.transform = `scale(${prevScale})`;
                prev.style.marginBottom = `${(prevScale - 1) * 30}px`;
            }

            const next = item.nextElementSibling;
            if (next && next.classList.contains('dock-item')) {
                let nextScale = 1 + (scale - 1) * 0.5;
                next.style.transform = `scale(${nextScale})`;
                next.style.marginBottom = `${(nextScale - 1) * 30}px`;
            }
        });

        item.addEventListener('mouseleave', () => {
            dockItems.forEach(i => {
                i.style.transform = 'scale(1)';
                i.style.marginBottom = '0px';
            });
        });

        item.addEventListener('click', () => {
            const app = item.dataset.app;
            if (app) {
                windowManager.createWindow(app);
            }
        });
    });
}

// Initialize
updateDateTime();
setInterval(updateDateTime, 1000);
initDock();
