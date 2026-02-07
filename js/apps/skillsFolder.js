/**
 * Skills Folder App - Separate folder for Skills
 */

const SkillsFolderApp = (function() {
    let skillsFolder = null;
    
    class SkillsFolderInstance {
        constructor(container) {
            this.container = container;
            this.init();
        }
        
        init() {
            const skills = [
                { name: 'HTML', icon: '🌐', level: 'Expert', color: '#e34c26' },
                { name: 'CSS', icon: '🎨', level: 'Expert', color: '#264de4' },
                { name: 'JavaScript', icon: '⚡', level: 'Advanced', color: '#f7df1e' },
                { name: 'Bootstrap', icon: '🅱️', level: 'Advanced', color: '#7952b3' },
                { name: 'jQuery', icon: '$', level: 'Advanced', color: '#0769ad' },
                { name: 'XML', icon: '📄', level: 'Intermediate', color: '#ff6600' },
                { name: 'JSON', icon: '📋', level: 'Advanced', color: '#000000' },
                { name: 'MySQL', icon: '🐬', level: 'Intermediate', color: '#4479a1' },
                { name: 'PHP', icon: '🐘', level: 'Intermediate', color: '#777bb4' },
                { name: 'CMS', icon: '📝', level: 'Intermediate', color: '#4a4a4a' },
                { name: 'Laravel', icon: '🟥', level: 'Intermediate', color: '#ff2d20' },
                { name: 'SEO', icon: '🔍', level: 'Intermediate', color: '#4ade80' },
                { name: 'Git', icon: '🔀', level: 'Advanced', color: '#f05032' },
                { name: 'GitHub', icon: '🐙', level: 'Advanced', color: '#6e5494' }
            ];
            
            this.container.innerHTML = `
                <div class="folder-app skills-folder">
                    <div class="folder-toolbar">
                        <button class="folder-nav-btn" id="folder-back">◀</button>
                        <button class="folder-nav-btn" id="folder-forward">▶</button>
                        <div class="folder-path">Skills</div>
                    </div>
                    <div class="folder-content skills-content">
                        <h2 class="skills-folder-title">Technical Skills</h2>
                        <div class="skills-grid-folder">
                            ${skills.map(skill => `
                                <div class="skill-card" style="--skill-color: ${skill.color}">
                                    <div class="skill-icon">${skill.icon}</div>
                                    <div class="skill-name">${skill.name}</div>
                                    <div class="skill-level">${skill.level}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    function open() {
        WindowManager.open('skills', (contentEl) => {
            skillsFolder = new SkillsFolderInstance(contentEl);
        });
    }
    
    return {
        open: open
    };
})();
