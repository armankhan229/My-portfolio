/**
 * Settings App - MacOS-style System Preferences
 */

const SettingsApp = (function() {
    let settings = null;
    
    class SettingsInstance {
        constructor(container) {
            this.container = container;
            this.activeSection = 'general';
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="settings-app">
                    <div class="settings-sidebar">
                        <div class="settings-search">
                            <input type="text" placeholder="Search" id="settings-search" />
                        </div>
                        <div class="settings-menu">
                            <div class="settings-menu-item active" data-section="general">
                                <span class="settings-icon">⚙️</span>
                                <span>General</span>
                            </div>
                            <div class="settings-menu-item" data-section="appearance">
                                <span class="settings-icon">🎨</span>
                                <span>Appearance</span>
                            </div>
                            <div class="settings-menu-item" data-section="sound">
                                <span class="settings-icon">🔊</span>
                                <span>Sound</span>
                            </div>
                            <div class="settings-menu-item" data-section="desktop">
                                <span class="settings-icon">🖥️</span>
                                <span>Desktop & Screen Saver</span>
                            </div>
                            <div class="settings-menu-item" data-section="dock">
                                <span class="settings-icon">📝</span>
                                <span>Dock & Menu Bar</span>
                            </div>
                            <div class="settings-menu-item" data-section="users">
                                <span class="settings-icon">👤</span>
                                <span>Users & Groups</span>
                            </div>
                            <div class="settings-menu-item" data-section="about">
                                <span class="settings-icon">ℹ️</span>
                                <span>About</span>
                            </div>
                        </div>
                    </div>
                    <div class="settings-content" id="settings-content">
                        ${this.getGeneralSection()}
                    </div>
                </div>
            `;
            
            this.bindEvents();
        }
        
        bindEvents() {
            const menuItems = this.container.querySelectorAll('.settings-menu-item');
            menuItems.forEach(item => {
                item.addEventListener('click', () => {
                    menuItems.forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                    this.activeSection = item.dataset.section;
                    this.loadSection(this.activeSection);
                });
            });
            
            // Search functionality
            const searchInput = this.container.querySelector('#settings-search');
            searchInput.addEventListener('input', (e) => {
                this.filterSettings(e.target.value);
            });
        }
        
        loadSection(section) {
            const contentEl = this.container.querySelector('#settings-content');
            switch (section) {
                case 'general':
                    contentEl.innerHTML = this.getGeneralSection();
                    break;
                case 'appearance':
                    contentEl.innerHTML = this.getAppearanceSection();
                    break;
                case 'sound':
                    contentEl.innerHTML = this.getSoundSection();
                    break;
                case 'desktop':
                    contentEl.innerHTML = this.getDesktopSection();
                    break;
                case 'dock':
                    contentEl.innerHTML = this.getDockSection();
                    break;
                case 'users':
                    contentEl.innerHTML = this.getUsersSection();
                    break;
                case 'about':
                    contentEl.innerHTML = this.getAboutSection();
                    break;
            }
            
            // Re-bind toggle events
            this.bindToggleEvents();
        }
        
        bindToggleEvents() {
            const toggles = this.container.querySelectorAll('.settings-toggle input');
            toggles.forEach(toggle => {
                toggle.addEventListener('change', (e) => {
                    const setting = e.target.dataset.setting;
                    const isChecked = e.target.checked;
                    this.handleSettingChange(setting, isChecked);
                });
            });
        }
        
        handleSettingChange(setting, value) {
            switch (setting) {
                case 'darkMode':
                    if (!value) {
                        document.body.classList.add('light-mode');
                        document.getElementById('wallpaper').classList.remove('dark');
                        document.getElementById('wallpaper').classList.add('light');
                    } else {
                        document.body.classList.remove('light-mode');
                        document.getElementById('wallpaper').classList.add('dark');
                        document.getElementById('wallpaper').classList.remove('light');
                    }
                    break;
                case 'mute':
                    SoundManager.toggleMute();
                    const muteBtn = document.getElementById('mute-toggle');
                    if (muteBtn) {
                        muteBtn.textContent = value ? '🔇' : '🔊';
                        muteBtn.classList.toggle('muted', value);
                    }
                    break;
                case 'showDock':
                    const dock = document.getElementById('dock');
                    if (dock) {
                        dock.style.display = value ? 'flex' : 'none';
                    }
                    break;
            }
        }
        
        filterSettings(query) {
            const menuItems = this.container.querySelectorAll('.settings-menu-item');
            menuItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query.toLowerCase()) ? 'flex' : 'none';
            });
        }
        
        // ===== SETTINGS SECTIONS =====
        
        getGeneralSection() {
            return `
                <div class="settings-section">
                    <h2>General</h2>
                    <div class="settings-group">
                        <div class="settings-row">
                            <div class="settings-label">
                                <span>Default Web Browser</span>
                                <small>Safari</small>
                            </div>
                            <button class="settings-btn">Change...</button>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Appearance</h3>
                        <div class="settings-row">
                            <span>Dark Mode</span>
                            <label class="settings-toggle">
                                <input type="checkbox" data-setting="darkMode" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getAppearanceSection() {
            const isDark = !document.body.classList.contains('light-mode');
            return `
                <div class="settings-section">
                    <h2>Appearance</h2>
                    <div class="settings-group">
                        <h3>Appearance</h3>
                        <div class="appearance-options">
                            <div class="appearance-option ${isDark ? 'active' : ''}" data-theme="dark">
                                <div class="appearance-preview dark"></div>
                                <span>Dark</span>
                            </div>
                            <div class="appearance-option ${!isDark ? 'active' : ''}" data-theme="light">
                                <div class="appearance-preview light"></div>
                                <span>Light</span>
                            </div>
                            <div class="appearance-option" data-theme="auto">
                                <div class="appearance-preview auto"></div>
                                <span>Auto</span>
                            </div>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Accent Color</h3>
                        <div class="accent-colors">
                            <div class="accent-color active" style="background: #0a84ff;" data-color="#0a84ff"></div>
                            <div class="accent-color" style="background: #ff453a;" data-color="#ff453a"></div>
                            <div class="accent-color" style="background: #ffd60a;" data-color="#ffd60a"></div>
                            <div class="accent-color" style="background: #30d158;" data-color="#30d158"></div>
                            <div class="accent-color" style="background: #bf5af2;" data-color="#bf5af2"></div>
                            <div class="accent-color" style="background: #ff9f0a;" data-color="#ff9f0a"></div>
                            <div class="accent-color" style="background: #64d2ff;" data-color="#64d2ff"></div>
                            <div class="accent-color" style="background: #ff375f;" data-color="#ff375f"></div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getSoundSection() {
            const isMuted = SoundManager.isMuted();
            return `
                <div class="settings-section">
                    <h2>Sound</h2>
                    <div class="settings-group">
                        <h3>Sound Effects</h3>
                        <div class="settings-row">
                            <span>Play Sound Effects</span>
                            <label class="settings-toggle">
                                <input type="checkbox" data-setting="mute" ${isMuted ? '' : 'checked'}>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="settings-row">
                            <span>Play Boot Sound</span>
                            <label class="settings-toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Alert Volume</h3>
                        <div class="volume-slider">
                            <span>🔈</span>
                            <input type="range" min="0" max="100" value="70">
                            <span>🔊</span>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getDesktopSection() {
            return `
                <div class="settings-section">
                    <h2>Desktop & Screen Saver</h2>
                    <div class="settings-group">
                        <h3>Desktop Picture</h3>
                        <div class="wallpaper-grid">
                            <div class="wallpaper-option active" data-wallpaper="dark">
                                <div class="wallpaper-preview" style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);"></div>
                                <span>Dark Gradient</span>
                            </div>
                            <div class="wallpaper-option" data-wallpaper="light">
                                <div class="wallpaper-preview" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
                                <span>Light Gradient</span>
                            </div>
                            <div class="wallpaper-option" data-wallpaper="blue">
                                <div class="wallpaper-preview" style="background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);"></div>
                                <span>Ocean Blue</span>
                            </div>
                            <div class="wallpaper-option" data-wallpaper="purple">
                                <div class="wallpaper-preview" style="background: linear-gradient(135deg, #1a1a2e, #4a1a6b, #2d1b4e);"></div>
                                <span>Purple Haze</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getDockSection() {
            return `
                <div class="settings-section">
                    <h2>Dock & Menu Bar</h2>
                    <div class="settings-group">
                        <h3>Dock</h3>
                        <div class="settings-row">
                            <span>Show Dock</span>
                            <label class="settings-toggle">
                                <input type="checkbox" data-setting="showDock" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="settings-row">
                            <span>Magnification</span>
                            <label class="settings-toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="settings-row slider-row">
                            <span>Size</span>
                            <input type="range" min="32" max="128" value="52" class="dock-size-slider">
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Menu Bar</h3>
                        <div class="settings-row">
                            <span>Automatically hide and show the menu bar</span>
                            <label class="settings-toggle">
                                <input type="checkbox">
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                        <div class="settings-row">
                            <span>Show clock</span>
                            <label class="settings-toggle">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                        </div>
                    </div>
                </div>
            `;
        }
        
        getUsersSection() {
            return `
                <div class="settings-section">
                    <h2>Users & Groups</h2>
                    <div class="settings-group">
                        <div class="user-card">
                            <div class="user-avatar-large">👨‍💻</div>
                            <div class="user-info">
                                <h3>Syed Arman Tariq</h3>
                                <p>Admin</p>
                                <p class="user-username">armantariq</p>
                            </div>
                        </div>
                    </div>
                    <div class="settings-group">
                        <h3>Login Items</h3>
                        <div class="login-items-list">
                            <div class="login-item">
                                <span>🌐 Safari</span>
                                <button class="settings-btn-small">-</button>
                            </div>
                            <div class="login-item">
                                <span>🧮 Calculator</span>
                                <button class="settings-btn-small">-</button>
                            </div>
                        </div>
                        <button class="settings-btn-add">+ Add Item</button>
                    </div>
                </div>
            `;
        }
        
        getAboutSection() {
            return `
                <div class="settings-section">
                    <h2>About</h2>
                    <div class="about-mac">
                        <div class="mac-logo"></div>
                        <h3>macOS Portfolio</h3>
                        <p class="mac-version">Version 14.0 (Sonoma)</p>
                        <div class="mac-info">
                            <div class="mac-info-row">
                                <span>MacBook Pro</span>
                            </div>
                            <div class="mac-info-row">
                                <span>Chip</span>
                                <span>Apple M3 Pro</span>
                            </div>
                            <div class="mac-info-row">
                                <span>Memory</span>
                                <span>18 GB</span>
                            </div>
                            <div class="mac-info-row">
                                <span>Serial Number</span>
                                <span>C02XYZ123ABC</span>
                            </div>
                        </div>
                        <div class="about-credits">
                            <p>Created by <strong>Syed Arman Tariq</strong></p>
                            <p>Frontend Developer</p>
                            <p class="about-tagline">"Minimal. Interactive. Clean."</p>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    function open() {
        WindowManager.open('settings', (contentEl) => {
            settings = new SettingsInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
