/**
 * Contact App - Simple contact window with clickable links
 */

const ContactApp = (function() {
    let contact = null;
    
    class ContactInstance {
        constructor(container) {
            this.container = container;
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="contact-app">
                    <div class="contact-header">
                        <h2>Get In Touch</h2>
                        <p>Feel free to reach out for collaborations or just a friendly chat.</p>
                    </div>
                    <div class="contact-links">
                        <div class="contact-item">
                            <div class="contact-icon">📧</div>
                            <div class="contact-info">
                                <h4>Email</h4>
                                <a href="mailto:armantariq246@gmail.com">armantariq246@gmail.com</a>
                            </div>
                            <button class="contact-copy-btn" onclick="copyToClipboard('armantariq246@gmail.com', this)">Copy</button>
                        </div>
                        
                        <div class="contact-item">
                            <div class="contact-icon">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                </svg>
                            </div>
                            <div class="contact-info">
                                <h4>GitHub</h4>
                                <a href="https://github.com/armankhan229" target="_blank" rel="noopener">github.com/armankhan229</a>
                            </div>
                            <button class="contact-copy-btn" onclick="copyToClipboard('https://github.com/armankhan229', this)">Copy</button>
                        </div>
                        
                        <div class="contact-item">
                            <div class="contact-icon">💼</div>
                            <div class="contact-info">
                                <h4>Role</h4>
                                <span>Frontend Developer</span>
                            </div>
                        </div>
                        
                        <div class="contact-item">
                            <div class="contact-icon">📍</div>
                            <div class="contact-info">
                                <h4>Location</h4>
                                <span>Available Worldwide (Remote)</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    function open() {
        WindowManager.open('contact', (contentEl) => {
            contact = new ContactInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
