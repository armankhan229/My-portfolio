/**
 * Desktop Manager - Handles boot sequence, menu bar, dock, and desktop interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // ===== Boot Sequence =====
    const bootScreen = document.getElementById('boot-screen');
    
    setTimeout(() => {
        SoundManager.playBoot();
    }, 500);
    
    setTimeout(() => {
        bootScreen.classList.add('hidden');
        initDesktop();
    }, 3000);
    
    function initDesktop() {
        initMenuBar();
        initDock();
        initDesktopIcons();
        initKeyboardShortcuts();
    }
    
    // ===== Menu Bar =====
    function initMenuBar() {
        updateTime();
        setInterval(updateTime, 1000);
        
        // Mute toggle
        const muteBtn = document.getElementById('mute-toggle');
        muteBtn.addEventListener('click', () => {
            const isMuted = SoundManager.toggleMute();
            muteBtn.textContent = isMuted ? '🔇' : '🔊';
            muteBtn.classList.toggle('muted', isMuted);
        });
        
        // Apple menu (simple alert for now)
        const appleMenu = document.querySelector('.menu-apple');
        appleMenu.addEventListener('click', () => {
            showAppleMenu();
        });
    }
    
    function updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
        const dateString = now.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
        });
        
        document.getElementById('menu-time').textContent = `${dateString} ${timeString}`;
    }
    
    function showAppleMenu() {
        // Simple system menu
        const menuItems = [
            'About This Mac',
            'System Preferences...',
            'App Store...',
            'Recent Items',
            'Force Quit...',
            'Sleep',
            'Restart...',
            'Shut Down...'
        ];
        
        // For simplicity, just show an alert with the portfolio info
        alert('MacOS Portfolio\n\nCreated by Syed Arman Tariq\nFrontend Developer\n\n"Minimal. Interactive. Clean."');
    }
    
    // ===== Dock =====
    function initDock() {
        const dockItems = document.querySelectorAll('.dock-item');
        
        dockItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const appType = item.dataset.app;
                
                if (appType === 'trash') {
                    animateTrash(item);
                    return;
                }
                
                if (appType === 'games') {
                    // Games submenu handles this
                    return;
                }
                
                openApp(appType);
            });
        });
        
        // Submenu items
        const submenuItems = document.querySelectorAll('.submenu-item');
        submenuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                const appType = item.dataset.app;
                openApp(appType);
            });
        });
    }
    
    function animateTrash(trashItem) {
        trashItem.classList.add('bouncing');
        setTimeout(() => {
            trashItem.classList.remove('bouncing');
            alert('Trash is empty!');
        }, 500);
    }
    
    // ===== Desktop Icons =====
    function initDesktopIcons() {
        const icons = document.querySelectorAll('.desktop-icon');
        
        icons.forEach(icon => {
            icon.addEventListener('click', (e) => {
                // Remove selection from other icons
                icons.forEach(i => i.classList.remove('selected'));
                
                // Select this icon
                icon.classList.add('selected');
            });
            
            icon.addEventListener('dblclick', () => {
                const appType = icon.dataset.app;
                openApp(appType);
                icon.classList.remove('selected');
            });
        });
        
        // Deselect icons when clicking on desktop
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.desktop-icon')) {
                icons.forEach(i => i.classList.remove('selected'));
            }
        });
    }
    
    // ===== App Launcher =====
    function openApp(appType) {
        switch (appType) {
            case 'calculator':
                CalculatorApp.open();
                break;
            case 'snake':
                SnakeGame.open();
                break;
            case 'tictactoe':
                TicTacToeGame.open();
                break;
            case 'browser':
                BrowserApp.open();
                break;
            case 'terminal':
                TerminalApp.open();
                break;
            case 'about':
                AboutFolderApp.open();
                break;
            case 'skills':
                SkillsFolderApp.open();
                break;
            case 'projects':
                ProjectsFolderApp.open();
                break;
            case 'contact':
                ContactApp.open();
                break;
            case 'settings':
                SettingsApp.open();
                break;
            default:
                console.log(`Opening ${appType}...`);
        }
    }
    
    // ===== Keyboard Shortcuts =====
    function initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Cmd/Ctrl + W to close active window
            if ((e.metaKey || e.ctrlKey) && e.key === 'w') {
                e.preventDefault();
                const activeWindow = WindowManager.getActive();
                if (activeWindow) {
                    WindowManager.close(activeWindow);
                }
            }
            
            // Cmd/Ctrl + M to minimize active window
            if ((e.metaKey || e.ctrlKey) && e.key === 'm') {
                e.preventDefault();
                const activeWindow = WindowManager.getActive();
                if (activeWindow) {
                    WindowManager.minimize(activeWindow);
                }
            }
            
            // Cmd/Ctrl + T to open Terminal
            if ((e.metaKey || e.ctrlKey) && e.key === 't') {
                e.preventDefault();
                TerminalApp.open();
            }
            
            // Cmd/Ctrl + comma to open Settings
            if ((e.metaKey || e.ctrlKey) && e.key === ',') {
                e.preventDefault();
                SettingsApp.open();
            }
            
            // Escape to close active window
            if (e.key === 'Escape') {
                const activeWindow = WindowManager.getActive();
                if (activeWindow) {
                    const appType = activeWindow.dataset.app;
                    // Don't close games with escape (they use it for gameplay)
                    if (appType !== 'snake' && appType !== 'tictactoe' && appType !== 'terminal') {
                        WindowManager.close(activeWindow);
                    }
                }
            }
        });
    }
    
    // ===== Wallpaper Context Menu =====
    const wallpaper = document.getElementById('wallpaper');
    wallpaper.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        showWallpaperContextMenu(e.clientX, e.clientY);
    });
    
    function showWallpaperContextMenu(x, y) {
        // Simple context menu
        const menu = document.createElement('div');
        menu.className = 'context-menu';
        menu.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            border: 1px solid var(--glass-border);
            border-radius: 8px;
            padding: 8px 0;
            z-index: 10000;
            min-width: 180px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.3);
        `;
        
        menu.innerHTML = `
            <div class="context-item" style="padding: 6px 16px; cursor: pointer; font-size: 13px; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">New Folder</div>
            <div class="context-item" style="padding: 6px 16px; cursor: pointer; font-size: 13px; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Get Info</div>
            <div class="context-divider" style="height: 1px; background: var(--glass-border); margin: 8px 0;"></div>
            <div class="context-item" style="padding: 6px 16px; cursor: pointer; font-size: 13px; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Change Desktop Background...</div>
            <div class="context-item" style="padding: 6px 16px; cursor: pointer; font-size: 13px; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Use Stacks</div>
            <div class="context-divider" style="height: 1px; background: var(--glass-border); margin: 8px 0;"></div>
            <div class="context-item" style="padding: 6px 16px; cursor: pointer; font-size: 13px; transition: background 0.15s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'" onmouseout="this.style.background='transparent'">Show View Options</div>
        `;
        
        document.body.appendChild(menu);
        
        // Remove menu on click elsewhere
        const removeMenu = () => {
            menu.remove();
            document.removeEventListener('click', removeMenu);
        };
        
        setTimeout(() => {
            document.addEventListener('click', removeMenu);
        }, 10);
    }
});

// ===== Global Helper Functions =====

// Copy to clipboard
function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    });
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const wallpaper = document.getElementById('wallpaper');
    wallpaper.classList.toggle('dark');
    wallpaper.classList.toggle('light');
}
