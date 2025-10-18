const fileSystem = {
    'Desktop': {
        'Welcome.txt': 'Welcome to macOS Web!'
    },
    'Documents': {
        'Project': {
            'README.md': 'This is a project.'
        }
    },
    'Downloads': {}
};

export function createFinder(windowBody) {
    windowBody.innerHTML = `
        <div class="finder">
            <div class="sidebar">
                <div class="sidebar-item">Desktop</div>
                <div class="sidebar-item">Documents</div>
                <div class="sidebar-item">Downloads</div>
            </div>
            <div class="main-content"></div>
        </div>
    `;

    const mainContent = windowBody.querySelector('.main-content');

    function renderFiles(path) {
        mainContent.innerHTML = '';
        const files = getFiles(path);
        for (const file in files) {
            const fileElement = document.createElement('div');
            fileElement.className = 'file-item';
            fileElement.textContent = file;
            mainContent.appendChild(fileElement);
        }
    }

    function getFiles(path) {
        const parts = path.split('/');
        let current = fileSystem;
        for (const part of parts) {
            if (part) {
                current = current[part];
            }
        }
        return current;
    }

    windowBody.querySelector('.sidebar').addEventListener('click', (e) => {
        if (e.target.classList.contains('sidebar-item')) {
            renderFiles(e.target.textContent);
        }
    });

    renderFiles('Desktop');
}
