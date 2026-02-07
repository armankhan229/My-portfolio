/**
 * Terminal App - MacOS-style terminal with working commands
 */

const TerminalApp = (function() {
    let terminal = null;
    
    class TerminalInstance {
        constructor(container) {
            this.container = container;
            this.commandHistory = [];
            this.historyIndex = -1;
            this.currentPath = '~';
            this.fileSystem = {
                '~': ['Documents', 'Downloads', 'Desktop', 'Projects', '.bash_profile'],
                '~/Documents': ['resume.pdf', 'cover_letter.docx'],
                '~/Downloads': ['portfolio.zip'],
                '~/Desktop': ['About Me', 'Skills', 'Projects', 'Contact'],
                '~/Projects': ['Merciado-Amusement-Park', 'E-Books']
            };
            
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="terminal-app">
                    <div class="terminal-output" id="terminal-output"></div>
                    <div class="terminal-input-line">
                        <span class="terminal-prompt">arman@macbook:~$</span>
                        <input type="text" class="terminal-input" id="terminal-input" autocomplete="off" spellcheck="false" />
                    </div>
                </div>
            `;
            
            this.outputEl = this.container.querySelector('#terminal-output');
            this.inputEl = this.container.querySelector('#terminal-input');
            
            this.bindEvents();
            this.printWelcome();
            this.inputEl.focus();
        }
        
        bindEvents() {
            this.inputEl.addEventListener('keydown', (e) => this.handleInput(e));
            
            // Focus input when clicking anywhere in terminal
            this.container.addEventListener('click', () => {
                this.inputEl.focus();
            });
        }
        
        printWelcome() {
            this.printOutput(`
Last login: ${new Date().toDateString()} ${new Date().toLocaleTimeString()}

   ____                              _             _ 
  / ___|_ __ _   _ _ __  _ __   __ _| |_ ___  _ __| |
 | |   | '__| | | | '_ \\| '_ \\ / _\` | __/ _ \\| '__| |
 | |___| |  | |_| | | | | | | | (_| | || (_) | |  |_|
  \\____|_|   \\__,_|_| |_|_| |_|\\__,_|\\__\\___/|_|  (_)
                                                      
Type 'help' to see available commands.
`, 'ascii');
        }
        
        handleInput(e) {
            if (e.key === 'Enter') {
                const command = this.inputEl.value.trim();
                if (command) {
                    this.commandHistory.push(command);
                    this.historyIndex = this.commandHistory.length;
                    this.executeCommand(command);
                }
                this.inputEl.value = '';
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    this.inputEl.value = this.commandHistory[this.historyIndex];
                }
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.historyIndex < this.commandHistory.length - 1) {
                    this.historyIndex++;
                    this.inputEl.value = this.commandHistory[this.historyIndex];
                } else {
                    this.historyIndex = this.commandHistory.length;
                    this.inputEl.value = '';
                }
            } else if (e.key === 'Tab') {
                e.preventDefault();
                this.autoComplete();
            }
        }
        
        executeCommand(commandLine) {
            // Print the command
            this.printOutput(`arman@macbook:${this.currentPath}$ ${commandLine}`, 'command');
            
            const parts = commandLine.split(' ');
            const command = parts[0].toLowerCase();
            const args = parts.slice(1);
            
            switch (command) {
                case 'help':
                    this.cmdHelp();
                    break;
                case 'ls':
                    this.cmdLs(args);
                    break;
                case 'cd':
                    this.cmdCd(args);
                    break;
                case 'pwd':
                    this.cmdPwd();
                    break;
                case 'clear':
                    this.cmdClear();
                    break;
                case 'whoami':
                    this.cmdWhoami();
                    break;
                case 'date':
                    this.cmdDate();
                    break;
                case 'echo':
                    this.cmdEcho(args);
                    break;
                case 'open':
                    this.cmdOpen(args);
                    break;
                case '':
                    break;
                default:
                    this.printOutput(`zsh: command not found: ${command}`, 'error');
                    this.printOutput(`Type 'help' to see available commands.`, 'info');
            }
            
            // Scroll to bottom
            this.outputEl.scrollTop = this.outputEl.scrollHeight;
        }
        
        // ===== 9 WORKING COMMANDS =====
        
        // 1. help - Show available commands
        cmdHelp() {
            const helpText = `
Available Commands:
  help              Show this help message
  ls [path]         List directory contents
  cd [path]         Change directory
  pwd               Print working directory
  clear             Clear the terminal screen
  whoami            Display current user
  date              Display current date and time
  echo [text]       Display a line of text
  open [app]        Open an application

Shortcuts:
  ↑/↓               Navigate command history
  Tab               Auto-complete
`;
            this.printOutput(helpText, 'output');
        }
        
        // 2. ls - List directory contents
        cmdLs(args) {
            let path = args[0] || this.currentPath;
            if (path === '.') path = this.currentPath;
            if (path === '..') {
                if (this.currentPath !== '~') {
                    path = this.currentPath.substring(0, this.currentPath.lastIndexOf('/')) || '~';
                } else {
                    path = '~';
                }
            }
            if (!path.startsWith('~')) {
                path = this.currentPath === '~' ? '~/' + path : this.currentPath + '/' + path;
            }
            
            const contents = this.fileSystem[path];
            if (contents) {
                const formatted = contents.map(item => {
                    if (item.startsWith('.')) return `<span class="term-hidden">${item}</span>`;
                    if (item.includes('.')) return `<span class="term-file">${item}</span>`;
                    return `<span class="term-dir">${item}</span>`;
                }).join('    ');
                this.printOutput(formatted || 'empty directory', 'output');
            } else {
                this.printOutput(`ls: ${args[0]}: No such file or directory`, 'error');
            }
        }
        
        // 3. cd - Change directory
        cmdCd(args) {
            if (!args[0] || args[0] === '~') {
                this.currentPath = '~';
                this.updatePrompt();
                return;
            }
            
            let newPath = args[0];
            if (newPath === '..') {
                if (this.currentPath !== '~') {
                    this.currentPath = this.currentPath.substring(0, this.currentPath.lastIndexOf('/')) || '~';
                }
                this.updatePrompt();
                return;
            }
            
            if (!newPath.startsWith('~')) {
                newPath = this.currentPath === '~' ? '~/' + newPath : this.currentPath + '/' + newPath;
            }
            
            if (this.fileSystem[newPath]) {
                this.currentPath = newPath;
                this.updatePrompt();
            } else {
                this.printOutput(`cd: no such file or directory: ${args[0]}`, 'error');
            }
        }
        
        // 4. pwd - Print working directory
        cmdPwd() {
            this.printOutput('/Users/arman' + this.currentPath.substring(1), 'output');
        }
        
        // 5. clear - Clear terminal screen
        cmdClear() {
            this.outputEl.innerHTML = '';
        }
        
        // 6. whoami - Display current user
        cmdWhoami() {
            this.printOutput('arman', 'output');
        }
        
        // 7. date - Display current date and time
        cmdDate() {
            const now = new Date();
            this.printOutput(now.toString(), 'output');
        }
        
        // 8. echo - Display a line of text
        cmdEcho(args) {
            this.printOutput(args.join(' ') || '', 'output');
        }
        
        // 9. open - Open an application
        cmdOpen(args) {
            if (!args[0]) {
                this.printOutput('Usage: open [app-name]', 'info');
                this.printOutput('Available apps: safari, calculator, terminal, about, skills, projects, contact, snake, tictactoe', 'info');
                return;
            }
            
            const app = args[0].toLowerCase();
            const appMap = {
                'safari': () => BrowserApp.open(),
                'browser': () => BrowserApp.open(),
                'calculator': () => CalculatorApp.open(),
                'terminal': () => TerminalApp.open(),
                'about': () => AboutFolderApp.open(),
                'skills': () => SkillsFolderApp.open(),
                'projects': () => ProjectsFolderApp.open(),
                'contact': () => ContactApp.open(),
                'snake': () => SnakeGame.open(),
                'tictactoe': () => TicTacToeGame.open(),
                'settings': () => SettingsApp.open()
            };
            
            if (appMap[app]) {
                appMap[app]();
                this.printOutput(`Opening ${app}...`, 'success');
            } else {
                this.printOutput(`open: ${args[0]}: Application not found`, 'error');
            }
        }
        
        autoComplete() {
            const input = this.inputEl.value;
            const commands = ['help', 'ls', 'cd', 'pwd', 'clear', 'whoami', 'date', 'echo', 'open'];
            const matches = commands.filter(cmd => cmd.startsWith(input));
            
            if (matches.length === 1) {
                this.inputEl.value = matches[0];
            }
        }
        
        updatePrompt() {
            const promptEl = this.container.querySelector('.terminal-prompt');
            promptEl.textContent = `arman@macbook:${this.currentPath}$`;
        }
        
        printOutput(text, type = 'output') {
            const line = document.createElement('div');
            line.className = `terminal-line terminal-${type}`;
            line.innerHTML = text;
            this.outputEl.appendChild(line);
        }
    }
    
    function open() {
        WindowManager.open('terminal', (contentEl) => {
            terminal = new TerminalInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
