/**
 * Browser App - Safari-like browser with Google iframe
 */

const BrowserApp = (function() {
    let browser = null;
    
    class BrowserInstance {
        constructor(container) {
            this.container = container;
            this.history = ['https://www.google.com'];
            this.historyIndex = 0;
            
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="browser-app">
                    <div class="browser-toolbar">
                        <button class="browser-nav-btn" id="browser-back" title="Back">◀</button>
                        <button class="browser-nav-btn" id="browser-forward" title="Forward">▶</button>
                        <button class="browser-nav-btn" id="browser-reload" title="Reload">↻</button>
                        <input type="text" class="browser-address-input" id="browser-address" value="https://www.google.com" />
                        <button class="browser-theme-toggle" id="theme-toggle" title="Toggle Theme">🌙</button>
                    </div>
                    <div class="browser-frame-container">
                        <iframe 
                            id="browser-iframe" 
                            src="https://www.google.com/webhp?igu=1" 
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            `;
            
            this.bindEvents();
        }
        
        bindEvents() {
            const backBtn = this.container.querySelector('#browser-back');
            const forwardBtn = this.container.querySelector('#browser-forward');
            const reloadBtn = this.container.querySelector('#browser-reload');
            const addressBar = this.container.querySelector('#browser-address');
            const themeToggle = this.container.querySelector('#theme-toggle');
            const iframe = this.container.querySelector('#browser-iframe');
            
            backBtn.addEventListener('click', () => this.goBack());
            forwardBtn.addEventListener('click', () => this.goForward());
            reloadBtn.addEventListener('click', () => this.reload());
            
            addressBar.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.navigate(addressBar.value);
                }
            });
            
            themeToggle.addEventListener('click', () => {
                toggleTheme();
                themeToggle.textContent = document.body.classList.contains('light-mode') ? '☀️' : '🌙';
            });
        }
        
        navigate(url) {
            if (!url.startsWith('http')) {
                url = 'https://' + url;
            }
            
            const iframe = this.container.querySelector('#browser-iframe');
            const addressBar = this.container.querySelector('#browser-address');
            
            // For security, only allow certain sites
            const allowedSites = [
                'google.com',
                'wikipedia.org',
                'github.com',
                'stackoverflow.com',
                'developer.mozilla.org'
            ];
            
            const isAllowed = allowedSites.some(site => url.includes(site));
            
            if (isAllowed || url.includes('google.com/webhp')) {
                iframe.src = url;
                addressBar.value = url;
                
                // Add to history
                this.history = this.history.slice(0, this.historyIndex + 1);
                this.history.push(url);
                this.historyIndex++;
            } else {
                // Show message for restricted sites
                iframe.srcdoc = `
                    <html>
                    <head>
                        <style>
                            body {
                                font-family: -apple-system, BlinkMacSystemFont, sans-serif;
                                display: flex;
                                align-items: center;
                                justify-content: center;
                                height: 100vh;
                                margin: 0;
                                background: #1a1a1a;
                                color: #fff;
                                text-align: center;
                            }
                            .message {
                                padding: 40px;
                            }
                            h2 { color: #ff5f57; }
                            p { color: #b0b0b0; }
                            .allowed { color: #30d158; margin-top: 20px; }
                        </style>
                    </head>
                    <body>
                        <div class="message">
                            <h2>⚠️ Site Restricted</h2>
                            <p>For security reasons, only specific sites can be accessed.</p>
                            <p class="allowed">Allowed: Google, Wikipedia, GitHub, Stack Overflow, MDN</p>
                        </div>
                    </body>
                    </html>
                `;
            }
        }
        
        goBack() {
            if (this.historyIndex > 0) {
                this.historyIndex--;
                const url = this.history[this.historyIndex];
                const iframe = this.container.querySelector('#browser-iframe');
                const addressBar = this.container.querySelector('#browser-address');
                iframe.src = url;
                addressBar.value = url;
            }
        }
        
        goForward() {
            if (this.historyIndex < this.history.length - 1) {
                this.historyIndex++;
                const url = this.history[this.historyIndex];
                const iframe = this.container.querySelector('#browser-iframe');
                const addressBar = this.container.querySelector('#browser-address');
                iframe.src = url;
                addressBar.value = url;
            }
        }
        
        reload() {
            const iframe = this.container.querySelector('#browser-iframe');
            iframe.src = iframe.src;
        }
    }
    
    function open() {
        WindowManager.open('browser', (contentEl) => {
            browser = new BrowserInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
