/**
 * About Me Folder App - Separate folder for About Me
 */

const AboutFolderApp = (function() {
    let aboutFolder = null;
    
    class AboutFolderInstance {
        constructor(container) {
            this.container = container;
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="folder-app about-folder">
                    <div class="folder-toolbar">
                        <button class="folder-nav-btn" id="folder-back">◀</button>
                        <button class="folder-nav-btn" id="folder-forward">▶</button>
                        <div class="folder-path">About Me</div>
                    </div>
                    <div class="folder-content about-content">
                        <div class="about-folder-header">
                            <div class="about-folder-avatar">👨‍💻</div>
                            <h1>Syed Arman Tariq</h1>
                            <p class="about-folder-role">Frontend Developer</p>
                            <p class="about-folder-vibe">"Minimal. Interactive. Clean."</p>
                        </div>
                        <div class="about-folder-bio">
                            <p>I'm a passionate frontend developer with a keen eye for design and a love for creating 
                            seamless user experiences. I specialize in building modern, responsive web applications 
                            that combine beautiful aesthetics with robust functionality.</p>
                            <br>
                            <p>My approach is simple: write clean code, design intuitive interfaces, and always put the user first.
                            I believe in the power of minimalism and strive to create products that are both beautiful and functional.</p>
                        </div>
                        <div class="about-folder-stats">
                            <div class="stat-item">
                                <span class="stat-number">3+</span>
                                <span class="stat-label">Years Experience</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">20+</span>
                                <span class="stat-label">Projects Completed</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-number">15+</span>
                                <span class="stat-label">Happy Clients</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    function open() {
        WindowManager.open('about', (contentEl) => {
            aboutFolder = new AboutFolderInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
