document.addEventListener('DOMContentLoaded', function() {
    const optimizeBtn = document.getElementById('optimize-btn');
    const clearBtn = document.getElementById('clear-btn');
    const resumeInput = document.getElementById('resume-input');
    const roleInput = document.getElementById('role-input');
    const optimizedOutput = document.getElementById('optimized-output');
    const copyBtn = document.getElementById('copy-btn');

    optimizeBtn.addEventListener('click', function() {
        const resume = resumeInput.value.trim();
        const role = roleInput.value.trim();

        if (!resume) {
            alert('Please paste your resume content first.');
            return;
        }

        // Show loading state
        optimizeBtn.disabled = true;
        optimizeBtn.textContent = 'Optimizing...';
        optimizedOutput.innerHTML = '<em>Optimizing your resume...</em>';

        // Simulate processing delay
        setTimeout(() => {
            const optimized = generateOptimizedResume(resume, role);
            optimizedOutput.innerHTML = optimized;

            // Reset button
            optimizeBtn.disabled = false;
            optimizeBtn.textContent = 'Optimize Resume';
        }, 1200); // Simulate AI processing time
    });

    clearBtn.addEventListener('click', function() {
        resumeInput.value = '';
        roleInput.value = '';
        optimizedOutput.innerHTML = '';
    });

    copyBtn.addEventListener('click', function() {
        const textToCopy = optimizedOutput.innerText || optimizedOutput.textContent;
        if (textToCopy && textToCopy.trim() !== '') {
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy to Clipboard';
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
                alert('Failed to copy text. Please try again.');
            });
        } else {
            alert('No optimized resume to copy yet.');
        }
    });

    // Role-based configuration
    const roleConfig = {
        'marketing assistant': {
            summary: 'Dynamic marketing professional with experience supporting campaign execution, social media management, and customer engagement initiatives.',
            skills: ['Social Media Management', 'Content Creation', 'Campaign Support', 'Market Research', 'Customer Communication', 'Email Marketing', 'Analytics Reporting'],
            keywords: ['social media', 'content marketing', 'campaign coordination', 'customer engagement', 'market research', 'brand awareness', 'email campaigns'],
            experiencePrefix: 'Supported',
            experienceVerbs: ['Coordinated', 'Executed', 'Managed', 'Created', 'Analyzed', 'Engaged', 'Boosted']
        },
        'data analyst': {
            summary: 'Detail-oriented data analyst skilled in transforming complex datasets into actionable insights through statistical analysis and visualization.',
            skills: ['Data Analysis', 'SQL', 'Python/R', 'Tableau/Power BI', 'Statistical Modeling', 'Data Visualization', 'ETL Processes'],
            keywords: ['data analysis', 'SQL', 'data visualization', 'statistical modeling', 'business intelligence', 'dashboard creation', 'ETL'],
            experiencePrefix: 'Analyzed',
            experienceVerbs: ['Analyzed', 'Modeled', 'Visualized', 'Queried', 'Interpreted', 'Reported', 'Optimized']
        },
        'software intern': {
            summary: 'Enthusiastic software development intern with foundational programming skills and passion for building efficient, scalable applications.',
            skills: ['Java/Python/JavaScript', 'Git/GitHub', 'Agile Methodologies', 'Debugging', 'Testing', 'API Integration', 'Frontend/Backend Development'],
            keywords: ['software development', 'programming', 'debugging', 'testing', 'agile', 'git', 'api', 'full-stack'],
            experiencePrefix: 'Developed',
            experienceVerbs: ['Developed', 'Implemented', 'Tested', 'Debugged', 'Integrated', 'Collaborated', 'Optimized']
        },
        'default': {
            summary: 'Dedicated professional with strong organizational and communication skills seeking to contribute value in a dynamic work environment.',
            skills: ['Communication', 'Problem Solving', 'Time Management', 'Team Collaboration', 'Adaptability', 'Attention to Detail', 'Customer Service'],
            keywords: ['communication', 'teamwork', 'problem solving', 'time management', 'adaptability', 'customer service', 'detail-oriented'],
            experiencePrefix: 'Contributed',
            experienceVerbs: ['Contributed', 'Assisted', 'Supported', 'Helped', 'Participated', 'Facilitated', 'Improved']
        }
    };

    function getRoleConfig(role) {
        if (!role) return roleConfig.default;
        const roleLower = role.toLowerCase();
        // Find exact or partial match
        for (const [key, config] of Object.entries(roleConfig)) {
            if (key !== 'default' && roleLower.includes(key)) {
                return config;
            }
        }
        return roleConfig.default;
    }

    function generateOptimizedResume(resume, role) {
        const config = getRoleConfig(role);
        const targetRoleDisplay = role || 'target position';

        // Extract some basic info from resume (mock)
        const lines = resume.split('\n').filter(l => l.trim() !== '');
        const experienceLines = lines.slice(0, Math.min(3, lines.length)); // Just take first few lines as experience

        // Build improved experience bullets
        const experienceBullets = experienceLines.map((line, index) => {
            // Clean up line
            const cleanLine = line.trim().replace(/^[-•*\s]+/, '');
            // Replace weak verbs with stronger ones based on config
            let improved = cleanLine
                .replace(/\b(responsible for|duty|was responsible for)\b/g, config.experiencePrefix)
                .replace(/\b(helped with|assisted in)\b/g, 'contributed to')
                .replace(/\b(made|got)\b/g, 'achieved')
                .replace(/\b(good at|experienced in)\b/g, 'skilled in');

            // If still generic, prepend an action verb
            const firstWord = improved.split(' ')[0];
            if (!config.experienceVerbs.includes(firstWord)) {
                improved = `${config.experienceVerbs[index % config.experienceVerbs.length]} ${improved.charAt(0).toLowerCase() + improved.slice(1)}`;
            }
            return `• ${improved}`;
        }).join('\n');

        // Ensure we have at least 3 bullets
        if (experienceLines.length < 3) {
            const genericBullets = [
                `• ${config.experienceVerbs[0]} key projects that supported organizational objectives`,
                `• ${config.experienceVerbs[1]} cross-functional collaboration to improve process efficiency`,
                `• ${config.experienceVerbs[2]} deliverables that enhanced stakeholder satisfaction`
            ];
            experienceBullets = genericBullets.join('\n');
        }

        // Format skills as comma-separated
        const skillsString = config.skills.join(', ');

        // Format keywords as bullet list
        const keywordsBullets = config.keywords.map(k => `• ${k}`).join('\n');

        // Final tips
        const finalTips = [
            `• Quantify achievements with numbers, percentages, or metrics where possible`,
            `• Use strong action verbs at the beginning of each bullet point`,
            `• Tailor your resume for each application by adjusting keywords`,
            `• Keep formatting clean and ATS-friendly (avoid tables, graphics)`,
            `• Proofread carefully for spelling and grammar errors`
        ].join('\n');

        // Build HTML output
        return `
            <div class="section">
                <h3>Professional Summary</h3>
                <p>${config.summary}</p>
            </div>

            <div class="section">
                <h3>Improved Experience Bullets</h3>
                <pre>${experienceBullets}</pre>
            </div>

            <div class="section">
                <h3>Key Skills</h3>
                <p>${skillsString}</p>
            </div>

            <div class="section">
                <h3>Suggested Keywords for Target Role (${targetRoleDisplay})</h3>
                <pre>${keywordsBullets}</pre>
            </div>

            <div class="section">
                <h3>Final Tips</h3>
                <pre>${finalTips}</pre>
            </div>
        `;
    }
});