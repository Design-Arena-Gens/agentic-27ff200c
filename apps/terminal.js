export function createTerminal(windowBody) {
    windowBody.innerHTML = `
        <div class="terminal">
            <div class="terminal-output"></div>
            <div class="terminal-input-line">
                <span class="prompt">user@macos-web ~ %</span>
                <input type="text" class="terminal-input" autofocus />
            </div>
        </div>
    `;

    const output = windowBody.querySelector('.terminal-output');
    const input = windowBody.querySelector('.terminal-input');

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value;
            const commandOutput = document.createElement('div');
            commandOutput.innerHTML = `<span class="prompt">user@macos-web ~ %</span> ${command}`;
            output.appendChild(commandOutput);
            
            executeCommand(command, output);

            input.value = '';
            windowBody.scrollTop = windowBody.scrollHeight;
        }
    });

    function executeCommand(command, output) {
        const result = document.createElement('div');
        let response = '';

        switch (command.toLowerCase()) {
            case 'help':
                response = 'Available commands: help, clear, date, echo [text]';
                break;
            case 'clear':
                output.innerHTML = '';
                return;
            case 'date':
                response = new Date().toString();
                break;
            default:
                if (command.startsWith('echo ')) {
                    response = command.substring(5);
                } else {
                    response = `command not found: ${command}`;
                }
                break;
        }
        result.textContent = response;
        output.appendChild(result);
    }
}
