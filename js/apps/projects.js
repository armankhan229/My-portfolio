/**
 * Projects Folder App - Finder-style folder with project files
 */

const ProjectsApp = (function() {
    let projects = null;
    
    class ProjectsInstance {
        constructor(container) {
            this.container = container;
            this.init();
        }
        
        init() {
            this.container.innerHTML = `
                <div class="folder-app">
                    <div class="folder-toolbar">
                        <button class="folder-nav-btn" id="folder-back">◀</button>
                        <button class="folder-nav-btn" id="folder-forward">▶</button>
                        <div class="folder-path">Projects</div>
                    </div>
                    <div class="folder-content">
                        <div class="folder-item" data-project="ecommerce">
                            <div class="folder-item-icon">📦</div>
                            <div class="folder-item-name">E-Commerce Dashboard</div>
                        </div>
                        <div class="folder-item" data-project="taskmanager">
                            <div class="folder-item-icon">✅</div>
                            <div class="folder-item-name">Task Manager</div>
                        </div>
                        <div class="folder-item" data-project="portfolio">
                            <div class="folder-item-icon">🎨</div>
                            <div class="folder-item-name">Portfolio Generator</div>
                        </div>
                        <div class="folder-item" data-project="weather">
                            <div class="folder-item-icon">🌤️</div>
                            <div class="folder-item-name">Weather Analytics</div>
                        </div>
                    </div>
                </div>
            `;
            
            this.bindEvents();
        }
        
        bindEvents() {
            const items = this.container.querySelectorAll('.folder-item');
            items.forEach(item => {
                item.addEventListener('dblclick', () => {
                    const project = item.dataset.project;
                    this.openProject(project);
                });
                
                // Single click selection
                item.addEventListener('click', () => {
                    items.forEach(i => i.style.background = '');
                    item.style.background = 'rgba(10, 132, 255, 0.3)';
                });
            });
            
            // Navigation buttons (visual only)
            this.container.querySelector('#folder-back').addEventListener('click', () => {
                // Already at root
            });
            
            this.container.querySelector('#folder-forward').addEventListener('click', () => {
                // No forward history
            });
            
            // Deselect on background click
            this.container.querySelector('.folder-content').addEventListener('click', (e) => {
                if (e.target === e.currentTarget) {
                    items.forEach(i => i.style.background = '');
                }
            });
        }
        
        openProject(project) {
            // Open browser app at projects page
            BrowserApp.open('projects');
        }
    }
    
    function open() {
        WindowManager.open('projects', (contentEl) => {
            projects = new ProjectsInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
