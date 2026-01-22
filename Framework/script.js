document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('navMenu');
    const topicSearch = document.getElementById('topicSearch');
    const initialView = document.getElementById('initialView');
    const topicDetail = document.getElementById('topicDetail');
    const topicTitle = document.getElementById('topicTitle');
    const topicDesc = document.getElementById('topicDesc');
    const codeDisplay = document.getElementById('codeDisplay');
    const copyCodeBtn = document.getElementById('copyCode');
    const themeToggle = document.getElementById('themeToggle');
    const runCodeBtn = document.getElementById('runCode');
    const toggleSidebarBtn = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');
    const sidebarBreadcrumb = document.getElementById('sidebarBreadcrumb');

    // Playground Elements
    const openPlayground = document.getElementById('openPlayground');
    const playgroundView = document.getElementById('playgroundView');
    const customEditor = document.getElementById('customEditor');
    const runPlaygroundBtn = document.getElementById('runPlayground');
    const clearPlaygroundBtn = document.getElementById('clearPlayground');
    const sideTerminalOutput = document.getElementById('sideTerminalOutput');
    const clearSideConsoleBtn = document.getElementById('clearSideConsole');

    // Terminal Modal Elements
    const modalOverlay = document.getElementById('modalOverlay');
    const terminalOutput = document.getElementById('terminalOutput');
    const closeModalBtn = document.getElementById('closeModal');
    const clearOutputBtn = document.getElementById('clearOutput');

    let pyodide = null;
    let pyodideLoading = false;

    // Initialize Pyodide
    async function initPyodide(targetTerminal) {
        if (pyodide || pyodideLoading) return;
        pyodideLoading = true;

        targetTerminal.innerHTML = '<span style="color: #60a5fa">Initializing Python Interpreter...</span>\n';

        try {
            pyodide = await loadPyodide();
            targetTerminal.innerHTML += '<span style="color: #4ade80">Python 3.11 Ready!</span>\n';
        } catch (err) {
            targetTerminal.innerHTML += `<span class="output-error">Error loading interpreter: ${err.message}</span>\n`;
        } finally {
            pyodideLoading = false;
        }
    }

    // Render Navigation with Dropdowns
    function renderNav(data) {
        navMenu.innerHTML = '';
        data.forEach(category => {
            const categoryDiv = document.createElement('div');
            categoryDiv.className = 'nav-category';

            const header = document.createElement('div');
            header.className = 'category-header';
            header.innerHTML = `
                <div class="category-title-container">
                    <i data-lucide="folder" size="16" class="folder-icon"></i>
                    <span class="category-title">${category.name}</span>
                </div>
                <i data-lucide="chevron-down" size="14" class="category-icon"></i>
            `;

            const itemsContainer = document.createElement('div');
            itemsContainer.className = 'category-items';

            category.items.forEach(item => {
                const link = document.createElement('a');
                link.href = '#';
                link.className = 'nav-link';
                link.innerHTML = `
                    <i data-lucide="file-text" size="14" style="margin-right: 8px"></i>
                    <span>${item.title}</span>
                `;
                link.onclick = (e) => {
                    e.preventDefault();
                    showTopic(category, item, link);
                };
                itemsContainer.appendChild(link);
            });

            header.onclick = () => {
                categoryDiv.classList.toggle('active');
            };

            categoryDiv.appendChild(header);
            categoryDiv.appendChild(itemsContainer);
            navMenu.appendChild(categoryDiv);
        });
        lucide.createIcons();
    }

    // Show Topic Detail
    function showTopic(category, item, element) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        if (element) element.classList.add('active');

        initialView.style.display = 'none';
        playgroundView.style.display = 'none';
        topicDetail.style.display = 'block';

        topicTitle.innerText = item.title;
        topicDesc.innerText = item.description;

        codeDisplay.textContent = item.code;
        Prism.highlightElement(codeDisplay);

        // Sidebar Breadcrumb logic
        sidebarBreadcrumb.style.display = 'block';
        sidebarBreadcrumb.innerHTML = `
            <div style="font-weight: 500; margin-bottom: 4px; color: var(--text-primary)">Currently Viewing:</div>
            <div style="font-weight: 700; color: var(--accent-primary); font-size: 0.8rem">${category.name}</div>
            <div style="font-weight: 500; color: var(--text-secondary)">${item.title}</div>
        `;

        lucide.createIcons();
        document.querySelector('.content-area').scrollTop = 0;
    }

    // Switch to Playground
    openPlayground.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        openPlayground.classList.add('active');

        initialView.style.display = 'none';
        topicDetail.style.display = 'none';
        playgroundView.style.display = 'block';

        // Hide sidebar breadcrumb for playground
        sidebarBreadcrumb.style.display = 'none';
    });

    // Run Code Logic
    async function executePython(code, targetTerminal, useModal = true) {
        if (!pyodide) {
            await initPyodide(targetTerminal);
        }

        if (useModal) {
            modalOverlay.classList.add('active');
        }

        targetTerminal.innerHTML = '<span style="color: #94a3b8">Running code...</span>\n';

        pyodide.setStdout({
            batched: (text) => {
                targetTerminal.innerText += text + '\n';
                targetTerminal.scrollTop = targetTerminal.scrollHeight;
            }
        });

        try {
            const packages = [];
            if (code.includes('import numpy')) packages.push('numpy');
            if (code.includes('import pandas')) packages.push('pandas');
            if (code.includes('import matplotlib')) packages.push('matplotlib');

            if (packages.length > 0) {
                targetTerminal.innerHTML += `<span style="color: #60a5fa">Loading packages: ${packages.join(', ')}...</span>\n`;
                await pyodide.loadPackage(packages);
            }

            await pyodide.runPythonAsync(code);
            targetTerminal.innerHTML += '\n<span style="color: #4ade80">Process finished with exit code 0</span>\n';
        } catch (err) {
            const errorSpan = document.createElement('span');
            errorSpan.className = 'output-error';
            errorSpan.innerText = '\n' + err.message;
            targetTerminal.appendChild(errorSpan);
        }

        targetTerminal.scrollTop = targetTerminal.scrollHeight;
    }

    runCodeBtn.addEventListener('click', () => executePython(codeDisplay.textContent, terminalOutput, true));
    runPlaygroundBtn.addEventListener('click', () => executePython(customEditor.value, sideTerminalOutput, false));

    // Clear Playground
    clearPlaygroundBtn.addEventListener('click', () => {
        customEditor.value = '';
    });

    clearSideConsoleBtn.addEventListener('click', () => {
        sideTerminalOutput.innerHTML = '<div class="console-placeholder">Terminal cleared. Ready.</div>';
    });

    // Close Modal
    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('active');
    });

    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });

    // Clear Output
    clearOutputBtn.addEventListener('click', () => {
        terminalOutput.innerHTML = '<span style="color: #94a3b8">Terminal cleared. Ready.</span>\n';
    });

    // Search Functionality
    topicSearch.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filteredData = pythonData.map(category => ({
            ...category,
            items: category.items.filter(item =>
                item.title.toLowerCase().includes(query) ||
                category.name.toLowerCase().includes(query)
            )
        })).filter(category => category.items.length > 0);

        renderNav(filteredData);
        if (query.length > 0) {
            document.querySelectorAll('.nav-category').forEach(cat => cat.classList.add('active'));
        }
    });

    // Copy Code
    copyCodeBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeDisplay.textContent).then(() => {
            const originalHTML = copyCodeBtn.innerHTML;
            copyCodeBtn.innerHTML = '<i data-lucide="check" size="18"></i>';
            lucide.createIcons();
            setTimeout(() => {
                copyCodeBtn.innerHTML = originalHTML;
                lucide.createIcons();
            }, 2000);
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        themeToggle.innerHTML = `<i data-lucide="${isDark ? 'sun' : 'moon'}" size="18"></i>`;
        lucide.createIcons();
    });

    // Sidebar Toggle
    toggleSidebarBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        const icon = toggleSidebarBtn.querySelector('i');
        const isCollapsed = sidebar.classList.contains('collapsed');
        icon.setAttribute('data-lucide', isCollapsed ? 'menu' : 'x');
        lucide.createIcons();
    });

    // Download Code
    const downloadCodeBtn = document.getElementById('downloadCode');
    downloadCodeBtn.addEventListener('click', () => {
        const code = codeDisplay.textContent;
        const filename = (topicTitle.innerText || 'code').replace(/\s+/g, '_').toLowerCase() + '.py';
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // Initial Render
    renderNav(pythonData);
});
