export function createNotepad(windowBody) {
    windowBody.innerHTML = `
        <div class="notepad">
            <div class="notepad-header">
                <button>File</button>
                <button>Edit</button>
                <button>Format</button>
            </div>
            <textarea class="notepad-body"></textarea>
        </div>
    `;
}
