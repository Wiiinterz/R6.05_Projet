const sections = {
    login: document.getElementById('login-section'),
    users: document.getElementById('users-section'),
    movies: document.getElementById('movies-section'),
    mails: document.getElementById('mails-section'),
    export: document.getElementById('export-section')
};
const navLogin = document.getElementById('nav-login');
const navUsers = document.getElementById('nav-users');
const navMovies = document.getElementById('nav-movies');
const navMails = document.getElementById('nav-mails');
const navExport = document.getElementById('nav-export');

function showSection(name) {
    Object.keys(sections).forEach(key => {
        sections[key].classList.remove('active');
    });
    sections[name].classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (name === 'login') navLogin.classList.add('active');
    if (name === 'users') navUsers.classList.add('active');
    if (name === 'movies') navMovies.classList.add('active');
    if (name === 'mails') navMails.classList.add('active');
    if (name === 'export') navExport.classList.add('active');
}

const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
function getToken() {
    return localStorage.getItem('jwt') || '';
}
function setToken(token) {
    localStorage.setItem('jwt', token);
}
navLogin.onclick = () => showSection('login');

loginForm.onsubmit = async (e) => {
    e.preventDefault();
    const mail = document.getElementById('login-mail').value;
    const password = document.getElementById('login-password').value;
    try {
        const res = await fetch('http://localhost:3000/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mail, password })
        });
        if (!res.ok) {
            loginError.textContent = 'Identifiants invalides.';
            return;
        }
        const data = await res.json();
        setToken(data.token);
        loginError.textContent = '';
        const logoutBtn = document.getElementById('nav-logout');
        if (logoutBtn) {
            logoutBtn.style.display = '';
            logoutBtn.classList.add('show');
        }
        updateVisibility();
        showSection('movies');
        loadMovies();
    } catch (err) {
        loginError.textContent = 'Erreur réseau.';
    }
};

navUsers.onclick = () => {
    showSection('users');
    loadUsers();
};
async function loadUsers() {
    const usersList = document.getElementById('users-list');
    usersList.innerHTML = 'Chargement...';
    const token = getToken();
    try {
        const res = await fetch('http://localhost:3000/users', {
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                'accept': 'application/json'
            }
        });
        if (!res.ok) {
            usersList.innerHTML = 'Erreur lors du chargement.';
            return;
        }
        const users = await res.json();
        usersList.innerHTML = users.map(u => `
            <div class="user-card">
                <strong>${u.username}</strong>
                <span>${u.mail}</span>
                <span>Rôle: ${u.role}</span>
            </div>
        `).join('');
    } catch (e) {
        usersList.innerHTML = 'Erreur réseau.';
    }
}

navMovies.onclick = () => {
    showSection('movies');
    loadMovies();
};
async function loadMovies() {
    const moviesList = document.getElementById('movies-list');
    moviesList.innerHTML = 'Chargement...';
    const token = getToken();
    try {
        const res = await fetch('http://localhost:3000/movies', {
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                'accept': 'application/json'
            }
        });
        if (!res.ok) {
            moviesList.innerHTML = 'Erreur lors du chargement.';
            console.error('Erreur HTTP:', res.status, await res.text());
            return;
        }
        const movies = await res.json();
        console.log('Movies API response:', movies);
        const list = Array.isArray(movies) ? movies : movies.data || [];
        moviesList.innerHTML = list.map(m => {
            let dateStr = '';
            if (m.releaseDate) {
                if (typeof m.releaseDate === 'number') {
                    const d = new Date(m.releaseDate);
                    dateStr = d.toLocaleDateString('fr-FR');
                } else if (typeof m.releaseDate === 'string') {
                    dateStr = m.releaseDate.split('T')[0];
                }
            }
            return `
                <div class="movie-card">
                    <strong>${m.title}</strong>
                    <span class="movie-date">${dateStr}</span>
                    <span class="movie-desc">${m.description || ''}</span>
                </div>
            `;
        }).join('');
    } catch (e) {
        moviesList.innerHTML = 'Erreur réseau.';
        console.error('Erreur réseau:', e);
    }
}

navMails.onclick = () => {
    showSection('mails');
    loadMails();
};
async function loadMails() {
    const mailsList = document.getElementById('mails-list');
    mailsList.innerHTML = 'Chargement...';
    const token = getToken();
    try {
        const res = await fetch('http://localhost:3000/mails', {
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                'accept': 'application/json'
            }
        });
        if (!res.ok) {
            mailsList.innerHTML = 'Erreur lors du chargement.';
            return;
        }
        const mails = await res.json();
        mailsList.innerHTML = mails.map(mail => {
            let downloadBtn = '';
            if (mail.downloadUrl) {
                downloadBtn = `<a href="${mail.downloadUrl}" download="movies.csv" class="download-btn">Télécharger l'export CSV</a>`;
            }
            return `
                <div class="mail-card">
                    <strong>${mail.subject}</strong>
                    <span>${mail.to}</span>
                    <span>${mail.text}</span>
                    ${downloadBtn}
                </div>
            `;
        }).join('');
    } catch (e) {
        mailsList.innerHTML = 'Erreur réseau.';
    }
}

navExport.onclick = () => {
    showSection('export');
};
const exportBtn = document.getElementById('export-csv-btn');
const exportStatus = document.getElementById('export-status');
if (exportBtn) {
    exportBtn.onclick = async () => {
        exportBtn.disabled = true;
        exportStatus.textContent = 'Export en cours...';
        const token = getToken();
        try {
            const res = await fetch('http://localhost:3000/movies/export', {
                method: 'POST',
                headers: {
                    'Authorization': token ? `Bearer ${token}` : '',
                    'accept': 'application/json'
                }
            });
            if (!res.ok) {
                exportStatus.textContent = 'Erreur export.';
                exportBtn.disabled = false;
                return;
            }
            const data = await res.json();
            let msg = 'Export CSV envoyé par mail.';
            if (data.etherealUrl) {
                msg += `<br><a href="${data.etherealUrl}" target="_blank" style="color:#4fc3f7;text-decoration:underline;">Voir le mail Ethereal</a>`;
            }
            exportStatus.innerHTML = msg;
        } catch (e) {
            exportStatus.textContent = 'Erreur réseau.';
        }
        setTimeout(() => {
            exportStatus.textContent = '';
            exportBtn.disabled = false;
        }, 3000);
    };
}

localStorage.removeItem('jwt');
function isAuthenticated() {
    return !!getToken();
}
function updateVisibility() {
    if (!isAuthenticated()) {
        showSection('login');
        navUsers.style.display = 'none';
        navMovies.style.display = 'none';
        navMails.style.display = 'none';
        navExport.style.display = 'none';
    } else {
        navUsers.style.display = '';
        navMovies.style.display = '';
        navMails.style.display = '';
        navExport.style.display = '';
    }
    const logoutBtn = document.getElementById('nav-logout');
    if (isAuthenticated()) {
        logoutBtn.classList.add('show');
    } else {
        logoutBtn.classList.remove('show');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('nav-logout');
    if (logoutBtn) {
        logoutBtn.classList.remove('show');
        logoutBtn.style.display = 'none';
    }
    updateVisibility();
    showSection('login');
});

const navLogout = document.getElementById('nav-logout');
if (navLogout) {
    navLogout.onclick = () => {
        localStorage.removeItem('jwt');
        navLogout.classList.remove('show');
        navLogout.style.display = 'none';
        updateVisibility();
        showSection('login');
    };
}

const registerForm = document.getElementById('register-form');
const registerError = document.getElementById('register-error');
if (registerForm) {
    registerForm.onsubmit = async (e) => {
        e.preventDefault();
        const username = document.getElementById('register-username').value;
        const mail = document.getElementById('register-mail').value;
        const password = document.getElementById('register-password').value;
        const firstName = document.getElementById('register-firstname').value;
        const lastName = document.getElementById('register-lastname').value;
        try {
            const res = await fetch('http://localhost:3000/user', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, mail, password, firstName, lastName })
            });
            if (!res.ok) {
                registerError.textContent = 'Erreur lors de la création.';
                return;
            }
            registerError.textContent = 'Compte créé ! Vous pouvez vous connecter.';
            registerForm.reset();
        } catch (err) {
            registerError.textContent = 'Erreur réseau.';
        }
    };
}

const createMovieForm = document.getElementById('create-movie-form');
const movieCreateError = document.getElementById('movie-create-error');
if (createMovieForm) {
    createMovieForm.onsubmit = async (e) => {
        e.preventDefault();
        const title = document.getElementById('movie-title').value;
        const description = document.getElementById('movie-description').value;
        const release = document.getElementById('movie-release').value;
        const director = document.getElementById('movie-director').value;
        const token = getToken();
        const releaseDate = new Date(release).toISOString();
        try {
            const res = await fetch('http://localhost:3000/movies', {
                method: 'POST',
                headers: {
                    'Authorization': token ? `Bearer ${token}` : '',
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title, description, releaseDate, director })
            });
            if (!res.ok) {
                movieCreateError.textContent = 'Erreur lors de la création.';
                return;
            }
            movieCreateError.textContent = 'Film ajouté !';
            createMovieForm.reset();
            loadMovies();
        } catch (err) {
            movieCreateError.textContent = 'Erreur réseau.';
        }
    };
}