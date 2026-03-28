// State Management
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let subjects = JSON.parse(localStorage.getItem('subjects')) || [
    { id: 'math', name: 'Mathematics', color: '#6366f1' },
    { id: 'sci', name: 'Science', color: '#10b981' },
    { id: 'hist', name: 'History', color: '#f59e0b' }
];
let currentFilter = 'all'; 
let searchTerm = '';

// DOM Elements
const sidebar = document.getElementById('sidebar');
const tasksContainer = document.getElementById('tasks-container');
const subjectsList = document.getElementById('subjects-list');
const taskForm = document.getElementById('task-form');
const subjectForm = document.getElementById('subject-form');
const taskModal = document.getElementById('task-modal');
const subjectModal = document.getElementById('subject-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const emptyAddBtn = document.getElementById('empty-add-btn');
const addSubjectBtn = document.getElementById('add-subject-btn');
const taskSearch = document.getElementById('task-search');
const currentCategoryEl = document.getElementById('current-category');

const lightModeBtn = document.getElementById('light-mode-btn');
const darkModeBtn = document.getElementById('dark-mode-btn');

const totalTasksEl = document.getElementById('total-tasks-count');
const completedTasksEl = document.getElementById('completed-tasks-count');
const subjectsCountEl = document.getElementById('subjects-count');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    initWallpaper(); // Initialize wallpaper
    renderSubjects();
    renderTasks();
    updateStats();
    
    // Theme setup
    const savedTheme = localStorage.getItem('theme') || 'light-theme';
    setTheme(savedTheme === 'dark-theme');
    
    // Event Listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Theme Listeners
    lightModeBtn.addEventListener('click', () => setTheme(false));
    darkModeBtn.addEventListener('click', () => setTheme(true));

    // Wallpaper Picker
    document.querySelector('.wallpaper-picker').addEventListener('click', (e) => {
        const option = e.target.closest('.wp-option:not(.upload)');
        if (option) {
            const imageUrl = option.dataset.image;
            setWallpaper(imageUrl);
            
            document.querySelectorAll('.wp-option').forEach(el => el.classList.remove('active'));
            option.classList.add('active');
        }
    });

    const wallpaperUpload = document.getElementById('wallpaper-upload');
    wallpaperUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Image = event.target.result;
                setWallpaper(base64Image);
                localStorage.setItem('custom-wallpaper', base64Image);
                document.querySelectorAll('.wp-option').forEach(el => el.classList.remove('active'));
                document.querySelector('.wp-option.upload').classList.add('active');
            };
            reader.readAsDataURL(file);
        }
    });

    // Modals
    openModalBtn.addEventListener('click', () => openModal(taskModal));
    emptyAddBtn.addEventListener('click', () => openModal(taskModal));
    addSubjectBtn.addEventListener('click', () => openModal(subjectModal));
    
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal'));
        });
    });

    window.onclick = (event) => {
        if (event.target.classList.contains('modal')) {
            closeModal(event.target);
        }
    };

    // Forms
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask();
    });

    subjectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        addSubject();
    });

    // Search
    taskSearch.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        renderTasks();
    });

    // Navigation/Filter clicks
    document.querySelector('.nav-menu').addEventListener('click', (e) => {
        const navLink = e.target.closest('.nav-link');
        const subjectItem = e.target.closest('.subject-item');

        if (navLink) {
            e.preventDefault();
            document.querySelectorAll('.nav-link, .subject-item').forEach(el => el.classList.remove('active'));
            navLink.classList.add('active');
            currentFilter = navLink.dataset.filter;
            currentCategoryEl.textContent = navLink.querySelector('span').textContent;
            renderTasks();
        } else if (subjectItem) {
            document.querySelectorAll('.nav-link, .subject-item').forEach(el => el.classList.remove('active'));
            subjectItem.classList.add('active');
            currentFilter = subjectItem.dataset.id;
            currentCategoryEl.textContent = subjectItem.dataset.name;
            renderTasks();
        }
    });

    // Task interactions
    tasksContainer.addEventListener('click', (e) => {
        const checkBtn = e.target.closest('.check-btn');
        const deleteBtn = e.target.closest('.delete-btn');

        if (checkBtn) {
            const taskId = checkBtn.dataset.id;
            toggleTaskComplete(taskId);
        } else if (deleteBtn) {
            const taskId = deleteBtn.dataset.id;
            deleteTask(taskId);
        }
    });
}

// Wallpaper Logic
function setWallpaper(url) {
    document.body.style.backgroundImage = `url('${url}')`;
    localStorage.setItem('selected-wallpaper', url);
}

function initWallpaper() {
    const savedWallpaper = localStorage.getItem('selected-wallpaper') || 'wallpaper.png';
    const customWallpaper = localStorage.getItem('custom-wallpaper');
    
    if (savedWallpaper.startsWith('data:image')) {
        setWallpaper(customWallpaper);
    } else {
        setWallpaper(savedWallpaper);
    }

    // Update active state in UI
    document.querySelectorAll('.wp-option').forEach(opt => {
        if (opt.dataset.image === savedWallpaper) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
}

// Theme Logic
function setTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    document.body.classList.toggle('light-theme', !isDark);
    localStorage.setItem('theme', isDark ? 'dark-theme' : 'light-theme');
    updateThemeUI(isDark);
}

function updateThemeUI(isDark) {
    if (isDark) {
        darkModeBtn.classList.add('active');
        lightModeBtn.classList.remove('active');
    } else {
        lightModeBtn.classList.add('active');
        darkModeBtn.classList.remove('active');
    }
}

// UI Functions
function openModal(modal) {
    modal.style.display = 'flex';
    if (modal === taskModal) {
        populateSubjectDropdown();
    }
}

function closeModal(modal) {
    modal.style.display = 'none';
    taskForm.reset();
    subjectForm.reset();
}

function populateSubjectDropdown() {
    const select = document.getElementById('task-subject');
    select.innerHTML = subjects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
}

function renderSubjects() {
    subjectsList.innerHTML = subjects.map(s => `
        <div class="subject-item" data-id="${s.id}" data-name="${s.name}">
            <div class="subject-info">
                <div class="color-dot" style="background-color: ${s.color}"></div>
                <span class="subject-name">${s.name}</span>
            </div>
            <span class="subject-count">${tasks.filter(t => t.subjectId === s.id).length}</span>
        </div>
    `).join('');
    updateStats();
}

function renderTasks() {
    let filteredTasks = tasks;

    if (currentFilter === 'upcoming') {
        const today = new Date().toISOString().split('T')[0];
        filteredTasks = tasks.filter(t => t.deadline >= today && !t.completed);
    } else if (currentFilter !== 'all') {
        filteredTasks = tasks.filter(t => t.subjectId === currentFilter);
    }

    if (searchTerm) {
        filteredTasks = filteredTasks.filter(t => 
            t.title.toLowerCase().includes(searchTerm) || 
            t.desc.toLowerCase().includes(searchTerm)
        );
    }

    filteredTasks.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        return new Date(a.deadline) - new Date(b.deadline);
    });

    if (filteredTasks.length === 0) {
        tasksContainer.innerHTML = `
            <div class="empty-state">
                <img src="https://illustrations.popsy.co/purple/studying.svg" alt="No tasks" class="empty-img">
                <h3>No tasks found</h3>
                <p>${searchTerm ? 'Try a different search term.' : 'Get started by creating your first task!'}</p>
                ${!searchTerm ? '<button class="primary-btn" onclick="openModal(taskModal)">Create Task</button>' : ''}
            </div>
        `;
    } else {
        tasksContainer.innerHTML = filteredTasks.map(task => {
            const subject = subjects.find(s => s.id === task.subjectId) || { name: 'Unknown', color: '#ccc' };
            const deadlineDate = new Date(task.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
            
            return `
                <div class="task-card">
                    <div class="task-main">
                        <div class="check-btn ${task.completed ? 'checked' : ''}" data-id="${task.id}">
                            <i class="fas fa-check"></i>
                        </div>
                        <div class="task-details">
                            <h4 class="${task.completed ? 'completed' : ''}">${escapeHtml(task.title)}</h4>
                            <div class="task-meta">
                                <span class="task-badge" style="background-color: ${subject.color}20; color: ${subject.color}">
                                    ${subject.name}
                                </span>
                                <span><i class="far fa-calendar"></i> ${deadlineDate}</span>
                            </div>
                        </div>
                    </div>
                    <div class="task-actions">
                        <button class="delete-btn" data-id="${task.id}">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

function addTask() {
    const title = document.getElementById('task-title').value;
    const subjectId = document.getElementById('task-subject').value;
    const deadline = document.getElementById('task-deadline').value;
    const desc = document.getElementById('task-desc').value;

    const newTask = {
        id: Date.now().toString(),
        title,
        subjectId,
        deadline,
        desc,
        completed: false,
        createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveData();
    renderTasks();
    renderSubjects();
    closeModal(taskModal);
}

function addSubject() {
    const name = document.getElementById('subject-name').value;
    const color = document.querySelector('input[name="subject-color"]:checked').value;

    const newSubject = {
        id: name.toLowerCase().replace(/\s+/g, '-'),
        name,
        color
    };

    if (subjects.find(s => s.id === newSubject.id)) {
        alert('Subject already exists!');
        return;
    }

    subjects.push(newSubject);
    saveData();
    renderSubjects();
    closeModal(subjectModal);
}

function toggleTaskComplete(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveData();
        renderTasks();
        updateStats();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveData();
    renderTasks();
    renderSubjects();
}

function saveData() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('subjects', JSON.stringify(subjects));
}

function updateStats() {
    totalTasksEl.textContent = tasks.length;
    completedTasksEl.textContent = tasks.filter(t => t.completed).length;
    subjectsCountEl.textContent = subjects.length;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
