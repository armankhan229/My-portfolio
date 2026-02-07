/**
 * Projects Folder App - Separate folder for Projects
 */

const ProjectsFolderApp = (function() {
    let projectsFolder = null;
    
    class ProjectsFolderInstance {
        constructor(container) {
            this.container = container;
            this.init();
        }
        
        init() {
            const projects = [
                {
                    id: 'merciado',
                    name: 'Merciado Amusement Park',
                    icon: '🎢',
                    description: 'A comprehensive website for Merciado Amusement Park featuring ticket booking, ride information, event schedules, and interactive park maps.',
                    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
                    features: ['Online Ticket Booking', 'Interactive Map', 'Ride Information', 'Event Calendar']
                },
                {
                    id: 'ebooks',
                    name: 'E-Books',
                    icon: '📚',
                    description: 'A digital library platform for reading and managing e-books with user authentication, bookmarking, and personalized reading lists.',
                    tech: ['HTML', 'CSS', 'JavaScript', 'Laravel', 'MySQL'],
                    features: ['User Authentication', 'Bookmark System', 'Reading Progress', 'Library Management']
                }
            ];
            
            this.container.innerHTML = `
                <div class="folder-app projects-folder">
                    <div class="folder-toolbar">
                        <button class="folder-nav-btn" id="folder-back">◀</button>
                        <button class="folder-nav-btn" id="folder-forward">▶</button>
                        <div class="folder-path">Projects</div>
                    </div>
                    <div class="folder-content projects-content">
                        <h2 class="projects-folder-title">My Projects</h2>
                        <div class="projects-list">
                            ${projects.map(project => `
                                <div class="project-detail-card" data-project="${project.id}">
                                    <div class="project-detail-header">
                                        <div class="project-detail-icon">${project.icon}</div>
                                        <div class="project-detail-info">
                                            <h3>${project.name}</h3>
                                            <div class="project-detail-tech">
                                                ${project.tech.map(t => `<span>${t}</span>`).join('')}
                                            </div>
                                        </div>
                                    </div>
                                    <p class="project-detail-desc">${project.description}</p>
                                    <div class="project-detail-features">
                                        <h4>Key Features:</h4>
                                        <ul>
                                            ${project.features.map(f => `<li>${f}</li>`).join('')}
                                        </ul>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    function open() {
        WindowManager.open('projects', (contentEl) => {
            projectsFolder = new ProjectsFolderInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
