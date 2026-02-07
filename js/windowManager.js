/**
 * Window Manager - Handles all window operations (create, drag, focus, close)
 */

const WindowManager = (function() {
    let windowCounter = 0;
    let activeWindow = null;
    let highestZIndex = 1000;
    const windows = new Map();
    const windowContainer = document.getElementById('window-container');
    
    // Window configurations
    const windowConfigs = {
        calculator: {
            title: 'Calculator',
            width: 280,
            height: 480,
            minWidth: 280,
            minHeight: 400,
            resizable: false
        },
        snake: {
            title: 'Snake Game',
            width: 420,
            height: 520,
            minWidth: 400,
            minHeight: 500,
            resizable: false
        },
        tictactoe: {
            title: 'Tic Tac Toe',
            width: 340,
            height: 480,
            minWidth: 320,
            minHeight: 450,
            resizable: false
        },
        browser: {
            title: 'Safari',
            width: 900,
            height: 650,
            minWidth: 600,
            minHeight: 400,
            resizable: true
        },
        about: {
            title: 'About Me',
            width: 550,
            height: 550,
            minWidth: 450,
            minHeight: 450,
            resizable: true
        },
        skills: {
            title: 'Skills',
            width: 600,
            height: 500,
            minWidth: 500,
            minHeight: 400,
            resizable: true
        },
        projects: {
            title: 'Projects',
            width: 650,
            height: 500,
            minWidth: 550,
            minHeight: 400,
            resizable: true
        },
        contact: {
            title: 'Contact',
            width: 420,
            height: 400,
            minWidth: 380,
            minHeight: 350,
            resizable: true
        },
        terminal: {
            title: 'Terminal',
            width: 700,
            height: 450,
            minWidth: 500,
            minHeight: 300,
            resizable: true
        },
        settings: {
            title: 'System Settings',
            width: 700,
            height: 500,
            minWidth: 600,
            minHeight: 400,
            resizable: true
        }
    };
    
    // Calculate cascade position
    function getCascadePosition() {
        const offset = (windowCounter % 8) * 30;
        return {
            x: 100 + offset,
            y: 60 + offset
        };
    }
    
    // Create window HTML structure
    function createWindowElement(appType, config) {
        const pos = getCascadePosition();
        const windowId = `window-${appType}-${Date.now()}`;
        
        const windowEl = document.createElement('div');
        windowEl.className = 'window';
        windowEl.id = windowId;
        windowEl.dataset.app = appType;
        windowEl.style.width = `${config.width}px`;
        windowEl.style.height = `${config.height}px`;
        windowEl.style.left = `${pos.x}px`;
        windowEl.style.top = `${pos.y}px`;
        windowEl.style.zIndex = ++highestZIndex;
        
        windowEl.innerHTML = `
            <div class="window-titlebar">
                <div class="window-controls">
                    <button class="window-btn close" title="Close"></button>
                    <button class="window-btn minimize" title="Minimize"></button>
                    ${config.resizable ? '<button class="window-btn maximize" title="Maximize"></button>' : ''}
                </div>
                <div class="window-title">${config.title}</div>
                <div style="width: 60px;"></div>
            </div>
            <div class="window-content" id="content-${windowId}">
                <!-- App content will be injected here -->
            </div>
            ${config.resizable ? '<div class="window-resize-handle"></div>' : ''}
        `;
        
        return { windowEl, windowId, contentId: `content-${windowId}` };
    }
    
    // Make window draggable
    function makeDraggable(windowEl) {
        const titlebar = windowEl.querySelector('.window-titlebar');
        let isDragging = false;
        let startX, startY, startLeft, startTop;
        
        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.classList.contains('window-btn')) return;
            
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            startLeft = windowEl.offsetLeft;
            startTop = windowEl.offsetTop;
            
            windowEl.style.transition = 'none';
            focusWindow(windowEl);
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            let newLeft = startLeft + dx;
            let newTop = startTop + dy;
            
            // Keep window within viewport
            const maxLeft = window.innerWidth - 100;
            const maxTop = window.innerHeight - 50;
            newLeft = Math.max(-windowEl.offsetWidth + 100, Math.min(newLeft, maxLeft));
            newTop = Math.max(28, Math.min(newTop, maxTop));
            
            windowEl.style.left = `${newLeft}px`;
            windowEl.style.top = `${newTop}px`;
        });
        
        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                windowEl.style.transition = '';
            }
        });
    }
    
    // Make window resizable
    function makeResizable(windowEl, config) {
        const resizeHandle = windowEl.querySelector('.window-resize-handle');
        if (!resizeHandle) return;
        
        let isResizing = false;
        let startX, startY, startWidth, startHeight;
        
        resizeHandle.addEventListener('mousedown', (e) => {
            isResizing = true;
            startX = e.clientX;
            startY = e.clientY;
            startWidth = windowEl.offsetWidth;
            startHeight = windowEl.offsetHeight;
            windowEl.style.transition = 'none';
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isResizing) return;
            
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            
            const newWidth = Math.max(config.minWidth, startWidth + dx);
            const newHeight = Math.max(config.minHeight, startHeight + dy);
            
            windowEl.style.width = `${newWidth}px`;
            windowEl.style.height = `${newHeight}px`;
        });
        
        document.addEventListener('mouseup', () => {
            if (isResizing) {
                isResizing = false;
                windowEl.style.transition = '';
            }
        });
    }
    
    // Focus window (bring to front)
    function focusWindow(windowEl) {
        if (activeWindow) {
            activeWindow.classList.remove('active');
        }
        
        windowEl.style.zIndex = ++highestZIndex;
        windowEl.classList.add('active');
        activeWindow = windowEl;
        
        // Update dock indicator
        const appType = windowEl.dataset.app;
        updateDockIndicator(appType, true);
    }
    
    // Update dock indicator
    function updateDockIndicator(appType, isOpen) {
        const dockItems = document.querySelectorAll('.dock-item');
        dockItems.forEach(item => {
            if (item.dataset.app === appType) {
                item.classList.toggle('open', isOpen);
            }
        });
    }
    
    // Close window
    function closeWindow(windowEl) {
        const appType = windowEl.dataset.app;
        
        windowEl.classList.add('closing');
        SoundManager.playClose();
        
        setTimeout(() => {
            windowEl.remove();
            windows.delete(windowEl.id);
            
            // Check if any windows of this app type are still open
            const hasOpenWindow = Array.from(windows.values()).some(w => w.dataset.app === appType);
            updateDockIndicator(appType, hasOpenWindow);
            
            if (activeWindow === windowEl) {
                activeWindow = null;
                // Focus the next highest window
                const highestWindow = Array.from(document.querySelectorAll('.window'))
                    .sort((a, b) => parseInt(b.style.zIndex) - parseInt(a.style.zIndex))[0];
                if (highestWindow) {
                    focusWindow(highestWindow);
                }
            }
        }, 200);
    }
    
    // Minimize window
    function minimizeWindow(windowEl) {
        windowEl.classList.add('minimized');
        SoundManager.playMinimize();
        
        if (activeWindow === windowEl) {
            activeWindow = null;
            const highestWindow = Array.from(document.querySelectorAll('.window:not(.minimized)'))
                .sort((a, b) => parseInt(b.style.zIndex) - parseInt(a.style.zIndex))[0];
            if (highestWindow) {
                focusWindow(highestWindow);
            }
        }
    }
    
    // Restore minimized window
    function restoreWindow(windowEl) {
        windowEl.classList.remove('minimized');
        focusWindow(windowEl);
    }
    
    // Maximize/restore window
    function toggleMaximize(windowEl) {
        if (windowEl.dataset.maximized === 'true') {
            // Restore
            windowEl.style.width = windowEl.dataset.prevWidth;
            windowEl.style.height = windowEl.dataset.prevHeight;
            windowEl.style.left = windowEl.dataset.prevLeft;
            windowEl.style.top = windowEl.dataset.prevTop;
            windowEl.dataset.maximized = 'false';
        } else {
            // Maximize
            windowEl.dataset.prevWidth = windowEl.style.width;
            windowEl.dataset.prevHeight = windowEl.style.height;
            windowEl.dataset.prevLeft = windowEl.style.left;
            windowEl.dataset.prevTop = windowEl.style.top;
            
            windowEl.style.width = '100%';
            windowEl.style.height = 'calc(100% - 28px)';
            windowEl.style.left = '0';
            windowEl.style.top = '28px';
            windowEl.dataset.maximized = 'true';
        }
    }
    
    // Setup window controls
    function setupControls(windowEl, config) {
        const closeBtn = windowEl.querySelector('.window-btn.close');
        const minimizeBtn = windowEl.querySelector('.window-btn.minimize');
        const maximizeBtn = windowEl.querySelector('.window-btn.maximize');
        
        closeBtn.addEventListener('click', () => closeWindow(windowEl));
        minimizeBtn.addEventListener('click', () => minimizeWindow(windowEl));
        
        if (maximizeBtn) {
            maximizeBtn.addEventListener('click', () => toggleMaximize(windowEl));
        }
        
        // Focus on click
        windowEl.addEventListener('mousedown', () => focusWindow(windowEl));
    }
    
    // Open a new window
    function openWindow(appType, contentCallback) {
        const config = windowConfigs[appType];
        if (!config) {
            console.error(`Unknown app type: ${appType}`);
            return null;
        }
        
        // Check if window already exists for this app (optional: allow multiple)
        const existingWindow = Array.from(windows.values()).find(w => w.dataset.app === appType);
        if (existingWindow) {
            if (existingWindow.classList.contains('minimized')) {
                restoreWindow(existingWindow);
            } else {
                focusWindow(existingWindow);
            }
            return existingWindow;
        }
        
        SoundManager.playAppOpen();
        
        const { windowEl, windowId, contentId } = createWindowElement(appType, config);
        windowContainer.appendChild(windowEl);
        
        // Setup window functionality
        makeDraggable(windowEl);
        makeResizable(windowEl, config);
        setupControls(windowEl, config);
        
        // Inject app content
        const contentEl = document.getElementById(contentId);
        if (contentCallback && contentEl) {
            contentCallback(contentEl);
        }
        
        // Store window reference
        windows.set(windowId, windowEl);
        windowCounter++;
        
        // Focus the new window
        focusWindow(windowEl);
        
        // Add bounce animation to dock item
        const dockItem = document.querySelector(`.dock-item[data-app="${appType}"]`);
        if (dockItem) {
            dockItem.classList.add('bouncing');
            setTimeout(() => dockItem.classList.remove('bouncing'), 500);
        }
        
        return windowEl;
    }
    
    // Get active window
    function getActiveWindow() {
        return activeWindow;
    }
    
    // Check if window is open
    function isWindowOpen(appType) {
        return Array.from(windows.values()).some(w => w.dataset.app === appType);
    }
    
    // Public API
    return {
        open: openWindow,
        close: closeWindow,
        minimize: minimizeWindow,
        restore: restoreWindow,
        focus: focusWindow,
        getActive: getActiveWindow,
        isOpen: isWindowOpen,
        configs: windowConfigs
    };
})();
