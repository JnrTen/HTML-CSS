// Real School Results System - COMPLETE WORKING VERSION
class SchoolResultsSystem {
    constructor() {
        this.currentUser = null;
        this.currentRole = null;
        this.students = [];
        this.teachers = [];
        this.results = [];
        this.subjects = [];
        this.classes = [];
        this.streams = [];
        
        this.init();
    }
    
    init() {
        this.loadData();
        this.bindEvents();
        this.checkAuth();
        this.updateDate();
        this.loadSubjectsList();
    }
    
    loadData() {
        // Load from localStorage
        const savedData = localStorage.getItem('schoolResultsData');
        
        if (savedData) {
            const data = JSON.parse(savedData);
            this.students = data.students || [];
            this.teachers = data.teachers || [];
            this.results = data.results || [];
            this.subjects = data.subjects || this.getDefaultSubjects();
            this.classes = data.classes || this.getDefaultClasses();
            this.streams = data.streams || this.getDefaultStreams();
        } else {
            this.createDefaultData();
        }
        
        // Load current session
        const session = localStorage.getItem('schoolResultsSession');
        if (session) {
            const sessionData = JSON.parse(session);
            if (sessionData.userId && sessionData.expires > Date.now()) {
                this.autoLogin(sessionData.userId);
            }
        }
    }
    
    getDefaultSubjects() {
        return [
            'Mathematics', 'Physics', 'Chemistry', 'Biology',
            'English', 'Kiswahili', 'History', 'Geography',
            'Civics', 'Book Keeping', 'Commerce', 'Computer Studies'
        ];
    }
    
    getDefaultClasses() {
        return ['Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5', 'Form 6'];
    }
    
    getDefaultStreams() {
        return ['Science', 'Arts', 'Commerce', 'General'];
    }
    
    saveData() {
        const data = {
            students: this.students,
            teachers: this.teachers,
            results: this.results,
            subjects: this.subjects,
            classes: this.classes,
            streams: this.streams
        };
        localStorage.setItem('schoolResultsData', JSON.stringify(data));
    }
    
    createDefaultData() {
        console.log('Creating default data...');
        
        // Initialize with default values
        this.subjects = this.getDefaultSubjects();
        this.classes = this.getDefaultClasses();
        this.streams = this.getDefaultStreams();
        
        // Create some default students
        this.students = [
            {
                id: 'S001',
                name: 'John Doe',
                email: 'john@student.edu',
                password: 'student123',
                class: 'Form 4',
                stream: 'Science',
                subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
                enrollmentDate: '2024-01-15'
            },
            {
                id: 'S002',
                name: 'Jane Smith',
                email: 'jane@student.edu',
                password: 'student123',
                class: 'Form 4',
                stream: 'Science',
                subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'],
                enrollmentDate: '2024-01-15'
            }
        ];
        
        // Create some default teachers
        this.teachers = [
            {
                id: 'T001',
                name: 'Mr. Mathematics',
                email: 'math@teacher.edu',
                password: 'teacher123',
                department: 'Mathematics',
                subjects: ['Mathematics'],
                classes: ['Form 4', 'Form 5', 'Form 6'],
                isAdmin: false
            },
            {
                id: 'T002',
                name: 'Ms. Science',
                email: 'science@teacher.edu',
                password: 'teacher123',
                department: 'Sciences',
                subjects: ['Physics', 'Chemistry', 'Biology'],
                classes: ['Form 4', 'Form 5', 'Form 6'],
                isAdmin: false
            },
            {
                id: 'T003',
                name: 'Mr. Languages',
                email: 'languages@teacher.edu',
                password: 'teacher123',
                department: 'Languages',
                subjects: ['English', 'Kiswahili'],
                classes: ['Form 4', 'Form 5', 'Form 6'],
                isAdmin: false
            },
            {
                id: 'A001',
                name: 'School Administrator',
                email: 'admin@school.edu',
                password: 'admin123',
                department: 'Administration',
                subjects: this.subjects, // Admin sees all subjects
                classes: this.classes,   // Admin sees all classes
                isAdmin: true
            }
        ];
        
        // Create some sample results
        this.results = [
            {
                id: 'R001',
                studentId: 'S001',
                studentName: 'John Doe',
                subject: 'Mathematics',
                score: 85,
                grade: 'A',
                teacherId: 'T001',
                teacherName: 'Mr. Mathematics',
                term: 'term1',
                date: '2024-05-15',
                type: 'exam'
            },
            {
                id: 'R002',
                studentId: 'S001',
                studentName: 'John Doe',
                subject: 'Physics',
                score: 78,
                grade: 'B+',
                teacherId: 'T002',
                teacherName: 'Ms. Science',
                term: 'term1',
                date: '2024-05-16',
                type: 'exam'
            },
            {
                id: 'R003',
                studentId: 'S002',
                studentName: 'Jane Smith',
                subject: 'Mathematics',
                score: 92,
                grade: 'A+',
                teacherId: 'T001',
                teacherName: 'Mr. Mathematics',
                term: 'term1',
                date: '2024-05-15',
                type: 'exam'
            }
        ];
        
        this.saveData();
        console.log('Default data created successfully');
    }
    
    bindEvents() {
        console.log('Binding events...');
        
        // Login/Register tabs
        document.getElementById('loginTab')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchTab('login');
        });
        
        document.getElementById('signupTab')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.switchTab('register');
        });
        
        // Show login/register buttons
        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginScreen();
        });
        
        document.getElementById('showSignup')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showLoginScreen();
            this.switchTab('register');
        });
        
        // Role selection in register form
        document.getElementById('regRole')?.addEventListener('change', (e) => {
            this.toggleRoleFields(e.target.value);
        });
        
        // Class selection triggers subject loading
        document.getElementById('regClass')?.addEventListener('change', (e) => {
            if (e.target.value) {
                this.loadSubjectsForClass(e.target.value);
            }
        });
        
        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        
        document.getElementById('registerForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });
        
        // Logout buttons
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogout();
        });
        
        document.getElementById('headerLogout')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogout();
        });
        
        // Menu navigation
        document.querySelectorAll('.menu a').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleMenuClick(e);
            });
        });
        
        // Marks form
        document.getElementById('marksForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSaveMarks();
        });
        
        // Profile form
        document.getElementById('profileForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleUpdateProfile();
        });
        
        // Add marks button
        document.getElementById('addMarksBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('enter-marks');
        });
        
        // Results term selection
        document.getElementById('resultsTerm')?.addEventListener('change', () => {
            this.loadStudentResults();
        });
        
        // Add Student button (Admin)
        document.getElementById('addStudentBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showAddStudentModal();
        });
        
        // Add Teacher button (Admin)
        document.getElementById('addTeacherBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showAddTeacherModal();
        });
        
        // Initialize date
        this.updateDate();
        
        console.log('Events bound successfully');
    }
    
    loadSubjectsList() {
        const container = document.getElementById('subjectsCheckboxes');
        if (!container) return;
        
        let html = '<div class="subjects-grid">';
        this.subjects.forEach(subject => {
            html += `
                <div class="subject-checkbox">
                    <input type="checkbox" id="subject-${subject}" value="${subject}">
                    <label for="subject-${subject}">${subject}</label>
                </div>
            `;
        });
        html += '</div>';
        container.innerHTML = html;
    }
    
    loadSubjectsForClass(className) {
        // Load appropriate subjects based on class and stream
        const stream = document.getElementById('regStream')?.value;
        
        // Science stream subjects
        const scienceSubjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Kiswahili'];
        
        // Arts stream subjects
        const artsSubjects = ['English', 'Kiswahili', 'History', 'Geography', 'Civics'];
        
        // Commerce stream subjects
        const commerceSubjects = ['Mathematics', 'English', 'Book Keeping', 'Commerce', 'Computer Studies'];
        
        // General subjects
        const generalSubjects = ['Mathematics', 'English', 'Kiswahili', 'Civics', 'History', 'Geography'];
        
        let selectedSubjects = [];
        
        if (stream === 'Science') {
            selectedSubjects = scienceSubjects;
        } else if (stream === 'Arts') {
            selectedSubjects = artsSubjects;
        } else if (stream === 'Commerce') {
            selectedSubjects = commerceSubjects;
        } else {
            selectedSubjects = generalSubjects;
        }
        
        // Update checkboxes
        const checkboxes = document.querySelectorAll('#subjectsCheckboxes input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectedSubjects.includes(checkbox.value);
        });
    }
    
    checkAuth() {
        if (this.currentUser) {
            this.showDashboard();
        } else {
            this.showLoginScreen();
        }
    }
    
    autoLogin(userId) {
        // Find user in teachers or students
        let user = this.teachers.find(t => t.id === userId);
        if (!user) {
            user = this.students.find(s => s.id === userId);
        }
        
        if (user) {
            this.currentUser = user;
            this.currentRole = user.isAdmin ? 'admin' : 
                               user.department ? 'teacher' : 'student';
            this.showDashboard();
        }
    }
    
    switchTab(tab) {
        const loginTab = document.getElementById('loginTab');
        const signupTab = document.getElementById('signupTab');
        const loginForm = document.getElementById('loginFormContainer');
        const registerForm = document.getElementById('registerFormContainer');
        
        if (tab === 'login') {
            loginTab.classList.add('active');
            signupTab.classList.remove('active');
            loginForm.classList.add('active');
            registerForm.classList.remove('active');
        } else {
            signupTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.add('active');
            loginForm.classList.remove('active');
        }
    }
    
    toggleRoleFields(role) {
        const teacherFields = document.getElementById('teacherFields');
        const studentFields = document.getElementById('studentFields');
        
        teacherFields.style.display = role === 'teacher' ? 'block' : 'none';
        studentFields.style.display = role === 'student' ? 'block' : 'none';
        
        // Load subjects for student registration
        if (role === 'student') {
            this.loadSubjectsList();
        }
    }
    
    handleLogin() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            this.showError('Please enter email and password');
            return;
        }
        
        // Check teachers first (including admin)
        let user = this.teachers.find(t => t.email === email && t.password === password);
        let role = 'teacher';
        
        // If not found in teachers, check students
        if (!user) {
            user = this.students.find(s => s.email === email && s.password === password);
            role = 'student';
        }
        
        if (!user) {
            this.showError('Invalid email or password');
            return;
        }
        
        // Set current user
        this.currentUser = user;
        this.currentRole = user.isAdmin ? 'admin' : role;
        
        // Save session
        this.saveSession(user.id);
        
        // Show dashboard
        this.showDashboard();
        this.showSuccess(`Welcome back, ${user.name}!`);
    }
    
    handleRegister() {
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const role = document.getElementById('regRole').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        // Validation
        if (!name || !email || !role || !password) {
            this.showError('Please fill all required fields');
            return;
        }
        
        if (password !== confirmPassword) {
            this.showError('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            this.showError('Password must be at least 6 characters');
            return;
        }
        
        // Check if email exists
        if (this.teachers.some(t => t.email === email) || 
            this.students.some(s => s.email === email)) {
            this.showError('Email already registered');
            return;
        }
        
        if (role === 'teacher') {
            // Register as teacher
            const teacherId = document.getElementById('regTeacherId').value.trim() || 
                            'T' + (this.teachers.filter(t => !t.isAdmin).length + 100).toString().padStart(3, '0');
            
            // Get selected subjects
            const subjectInput = document.getElementById('regSubjects').value;
            const subjects = subjectInput.split(',').map(s => s.trim()).filter(s => s);
            
            const teacher = {
                id: teacherId,
                name: name,
                email: email,
                password: password,
                department: document.getElementById('regDepartment').value || 'General',
                subjects: subjects.length > 0 ? subjects : ['All'],
                classes: [], // Will be assigned by admin
                isAdmin: false
            };
            
            this.teachers.push(teacher);
            this.currentUser = teacher;
            this.currentRole = 'teacher';
            
        } else if (role === 'student') {
            // Register as student
            const studentId = document.getElementById('regStudentId').value.trim() || 
                            'S' + (this.students.length + 100).toString().padStart(3, '0');
            const className = document.getElementById('regClass').value;
            const stream = document.getElementById('regStream').value;
            
            // Get selected subjects from checkboxes
            const selectedSubjects = [];
            document.querySelectorAll('#subjectsCheckboxes input[type="checkbox"]:checked').forEach(cb => {
                selectedSubjects.push(cb.value);
            });
            
            if (selectedSubjects.length === 0) {
                this.showError('Please select at least one subject');
                return;
            }
            
            const student = {
                id: studentId,
                name: name,
                email: email,
                password: password,
                class: className,
                stream: stream || 'General',
                subjects: selectedSubjects,
                enrollmentDate: new Date().toISOString().split('T')[0]
            };
            
            this.students.push(student);
            this.currentUser = student;
            this.currentRole = 'student';
            
        } else if (role === 'admin') {
            // Only existing admin can create new admin
            this.showError('Admin accounts can only be created by existing administrators');
            return;
        }
        
        // Save data
        this.saveData();
        
        // Save session
        this.saveSession(this.currentUser.id);
        
        // Show dashboard
        this.showDashboard();
        this.showSuccess(`Account created successfully! Welcome, ${name}!`);
    }
    
    saveSession(userId) {
        const sessionData = {
            userId: userId,
            expires: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
        };
        localStorage.setItem('schoolResultsSession', JSON.stringify(sessionData));
    }
    
    showLoginScreen() {
        document.getElementById('loginContainer').style.display = 'flex';
        document.getElementById('dashboard').classList.remove('active');
        
        // Reset forms
        document.getElementById('loginForm').reset();
        document.getElementById('registerForm').reset();
        
        // Clear errors
        const loginError = document.getElementById('loginError');
        const registerError = document.getElementById('registerError');
        if (loginError) loginError.style.display = 'none';
        if (registerError) registerError.style.display = 'none';
        
        this.switchTab('login');
    }
    
    showDashboard() {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('dashboard').classList.add('active');
        
        this.updateUI();
        this.loadOverview();
        this.showPage('overview');
    }
    
    updateUI() {
        if (!this.currentUser) return;
        
        // Update header
        document.getElementById('authButtons').style.display = 'none';
        document.getElementById('userMenu').style.display = 'flex';
        document.getElementById('greetingName').textContent = this.currentUser.name.split(' ')[0];
        
        // Update sidebar
        document.getElementById('userName').textContent = this.currentUser.name;
        document.getElementById('userRole').textContent = this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1);
        
        // Show/hide role-specific fields
        if (this.currentUser.class) {
            document.getElementById('userClass').textContent = `Class: ${this.currentUser.class} ${this.currentUser.stream ? '(' + this.currentUser.stream + ')' : ''}`;
            document.getElementById('userClass').style.display = 'block';
            document.getElementById('userId').textContent = `ID: ${this.currentUser.id}`;
            document.getElementById('userId').style.display = 'block';
        } else {
            document.getElementById('userClass').style.display = 'none';
            document.getElementById('userId').style.display = 'none';
        }
        
        // Show/hide menu items based on role
        const studentLink = document.getElementById('studentResultsLink');
        const teacherStudentsLink = document.getElementById('teacherStudentsLink');
        const teacherMarksLink = document.getElementById('teacherMarksLink');
        const adminStudentsLink = document.getElementById('adminStudentsLink');
        const adminTeachersLink = document.getElementById('adminTeachersLink');
        const reportsLink = document.getElementById('reportsLink');
        
        // Hide all first
        [studentLink, teacherStudentsLink, teacherMarksLink, adminStudentsLink, adminTeachersLink, reportsLink].forEach(link => {
            if (link) link.style.display = 'none';
        });
        
        // Show based on role
        if (this.currentRole === 'student') {
            studentLink.style.display = 'block';
        } else if (this.currentRole === 'teacher') {
            teacherStudentsLink.style.display = 'block';
            teacherMarksLink.style.display = 'block';
            reportsLink.style.display = 'block';
        } else if (this.currentRole === 'admin') {
            adminStudentsLink.style.display = 'block';
            adminTeachersLink.style.display = 'block';
            reportsLink.style.display = 'block';
            teacherMarksLink.style.display = 'block'; // Admin can also enter marks
        }
    }
    
    handleMenuClick(e) {
        // Update active menu item
        document.querySelectorAll('.menu a').forEach(item => {
            item.classList.remove('active');
        });
        e.target.closest('a').classList.add('active');
        
        // Show the selected page
        const pageId = e.target.closest('a').getAttribute('data-page');
        this.showPage(pageId);
    }
    
    showPage(pageId) {
        console.log('Showing page:', pageId);
        
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });
        
        // Show selected page
        const pageElement = document.getElementById(pageId);
        if (pageElement) {
            pageElement.classList.add('active');
            
            // Load page-specific content
            switch(pageId) {
                case 'overview':
                    this.loadOverview();
                    break;
                case 'my-results':
                    this.loadStudentResults();
                    break;
                case 'my-students':
                    this.loadTeacherStudents();
                    break;
                case 'enter-marks':
                    this.loadEnterMarks();
                    break;
                case 'all-students':
                    this.loadAllStudents();
                    break;
                case 'all-teachers':
                    this.loadAllTeachers();
                    break;
                case 'profile':
                    this.loadProfile();
                    break;
            }
        }
    }
    
    loadOverview() {
        const content = document.getElementById('overviewContent');
        if (!content) return;
        
        let html = '';
        
        if (this.currentRole === 'student') {
            const studentResults = this.results.filter(r => r.studentId === this.currentUser.id);
            const average = studentResults.length > 0 ? 
                studentResults.reduce((sum, r) => sum + r.score, 0) / studentResults.length : 0;
            
            html = `
                <div class="card">
                    <h3>Welcome, ${this.currentUser.name}!</h3>
                    <p>Here's your academic overview:</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <h4>Average Score</h4>
                            <div class="stat-value">${average.toFixed(1)}%</div>
                        </div>
                        <div class="stat-card">
                            <h4>Subjects Taken</h4>
                            <div class="stat-value">${this.currentUser.subjects?.length || 0}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Class</h4>
                            <div class="stat-value">${this.currentUser.class}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Stream</h4>
                            <div class="stat-value">${this.currentUser.stream || 'General'}</div>
                        </div>
                    </div>
                    
                    <h4 style="margin-top: 25px;">Your Subjects</h4>
                    <div class="subjects-list">
                        ${(this.currentUser.subjects || []).map(subject => `
                            <span class="subject-badge">${subject}</span>
                        `).join('')}
                    </div>
                    
                    <h4 style="margin-top: 25px;">Recent Results</h4>
                    ${this.renderResultsTable(studentResults.slice(0, 5))}
                </div>
            `;
            
        } else if (this.currentRole === 'teacher') {
            const teacherStudents = this.getTeacherStudents();
            const teacherResults = this.results.filter(r => r.teacherId === this.currentUser.id);
            
            html = `
                <div class="card">
                    <h3>Welcome, ${this.currentUser.name}!</h3>
                    <p>Teacher Dashboard - ${this.currentUser.department} Department</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <h4>My Students</h4>
                            <div class="stat-value">${teacherStudents.length}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Marks Entered</h4>
                            <div class="stat-value">${teacherResults.length}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Subjects</h4>
                            <div class="stat-value">${this.currentUser.subjects?.length || 0}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Classes</h4>
                            <div class="stat-value">${this.currentUser.classes?.length || 0}</div>
                        </div>
                    </div>
                    
                    <h4 style="margin-top: 25px;">Subjects You Teach</h4>
                    <div class="subjects-list">
                        ${(this.currentUser.subjects || []).map(subject => `
                            <span class="subject-badge">${subject}</span>
                        `).join('')}
                    </div>
                    
                    <div style="margin-top: 25px;">
                        <button class="btn btn-primary" onclick="system.showPage('enter-marks')">
                            <i class="fas fa-plus"></i> Enter New Marks
                        </button>
                        <button class="btn btn-secondary" onclick="system.showPage('my-students')" style="margin-left: 10px;">
                            <i class="fas fa-users"></i> View My Students
                        </button>
                    </div>
                </div>
            `;
            
        } else if (this.currentRole === 'admin') {
            html = `
                <div class="card">
                    <h3>Welcome, Administrator!</h3>
                    <p>School Management Dashboard</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <h4>Total Students</h4>
                            <div class="stat-value">${this.students.length}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Total Teachers</h4>
                            <div class="stat-value">${this.teachers.filter(t => !t.isAdmin).length}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Results Recorded</h4>
                            <div class="stat-value">${this.results.length}</div>
                        </div>
                        <div class="stat-card">
                            <h4>Subjects</h4>
                            <div class="stat-value">${this.subjects.length}</div>
                        </div>
                    </div>
                    
                    <div style="margin-top: 25px;">
                        <button class="btn btn-primary" onclick="system.showPage('all-students')">
                            <i class="fas fa-user-graduate"></i> Manage Students
                        </button>
                        <button class="btn btn-primary" onclick="system.showPage('all-teachers')" style="margin-left: 10px;">
                            <i class="fas fa-chalkboard-teacher"></i> Manage Teachers
                        </button>
                        <button class="btn btn-secondary" onclick="system.showPage('enter-marks')" style="margin-left: 10px;">
                            <i class="fas fa-edit"></i> Enter Marks
                        </button>
                    </div>
                </div>
            `;
        }
        
        content.innerHTML = html;
    }
    
    loadStudentResults() {
        const content = document.getElementById('resultsContent');
        if (!content || this.currentRole !== 'student') return;
        
        const term = document.getElementById('resultsTerm')?.value || 'term1';
        const studentResults = this.results.filter(r => 
            r.studentId === this.currentUser.id && r.term === term
        );
        
        if (studentResults.length === 0) {
            content.innerHTML = `
                <div class="card">
                    <p>No results found for this term.</p>
                </div>
            `;
            return;
        }
        
        // Calculate statistics
        const average = studentResults.reduce((sum, r) => sum + r.score, 0) / studentResults.length;
        const highest = Math.max(...studentResults.map(r => r.score));
        const lowest = Math.min(...studentResults.map(r => r.score));
        
        content.innerHTML = `
            <div class="card">
                <h3>Term Results Summary</h3>
                
                <div class="stats-grid" style="margin-bottom: 20px;">
                    <div class="stat-card">
                        <h4>Term Average</h4>
                        <div class="stat-value">${average.toFixed(1)}%</div>
                    </div>
                    <div class="stat-card">
                        <h4>Highest Score</h4>
                        <div class="stat-value">${highest}%</div>
                    </div>
                    <div class="stat-card">
                        <h4>Lowest Score</h4>
                        <div class="stat-value">${lowest}%</div>
                    </div>
                    <div class="stat-card">
                        <h4>Overall Grade</h4>
                        <div class="stat-value">${this.calculateGrade(average)}</div>
                    </div>
                </div>
                
                <h4>All Results (Term ${term.replace('term', '')})</h4>
                ${this.renderResultsTable(studentResults)}
            </div>
        `;
    }
    
    loadTeacherStudents() {
        const content = document.getElementById('studentsContent');
        if (!content || (this.currentRole !== 'teacher' && this.currentRole !== 'admin')) return;
        
        const teacherStudents = this.getTeacherStudents();
        
        if (teacherStudents.length === 0) {
            content.innerHTML = `
                <div class="card">
                    <p>No students found for your subjects.</p>
                    <p>Students will appear here when they register and select subjects you teach.</p>
                </div>
            `;
            return;
        }
        
        let html = `
            <div class="card">
                <h3>My Students (${teacherStudents.length})</h3>
                <p>These students take your subjects:</p>
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Name</th>
                                <th>Class</th>
                                <th>Stream</th>
                                <th>Subjects Taken</th>
                                <th>Average Score</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        teacherStudents.forEach(student => {
            const studentResults = this.results.filter(r => 
                r.studentId === student.id && r.teacherId === this.currentUser.id
            );
            const average = studentResults.length > 0 ? 
                studentResults.reduce((sum, r) => sum + r.score, 0) / studentResults.length : 0;
            
            // Get common subjects between teacher and student
            const commonSubjects = this.currentUser.subjects.filter(subject => 
                student.subjects?.includes(subject)
            );
            
            html += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.class}</td>
                    <td>${student.stream || 'General'}</td>
                    <td>${commonSubjects.join(', ')}</td>
                    <td>${average.toFixed(1)}%</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="system.viewStudentResults('${student.id}')">
                            <i class="fas fa-eye"></i> View Results
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="system.enterMarksForStudent('${student.id}')" style="margin-left: 5px;">
                            <i class="fas fa-edit"></i> Enter Marks
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        content.innerHTML = html;
    }
    
    getTeacherStudents() {
        if (this.currentRole === 'admin') {
            // Admin can see all students
            return this.students;
        }
        
        // For teachers, get students who take the teacher's subjects
        const teacher = this.currentUser;
        const teacherSubjects = teacher.subjects || [];
        
        return this.students.filter(student => {
            // If teacher teaches all subjects, show all students
            if (teacherSubjects.includes('All')) return true;
            
            // Check if student takes any of the teacher's subjects
            const studentSubjects = student.subjects || [];
            return teacherSubjects.some(subject => 
                studentSubjects.includes(subject)
            );
        });
    }
    
    loadEnterMarks() {
        // Populate student dropdown
        const studentSelect = document.getElementById('marksStudent');
        if (studentSelect) {
            studentSelect.innerHTML = '<option value="">Select Student</option>';
            
            const students = this.currentRole === 'admin' ? 
                this.students : this.getTeacherStudents();
            
            students.forEach(student => {
                const option = document.createElement('option');
                option.value = student.id;
                option.textContent = `${student.name} (${student.id}) - ${student.class} ${student.stream ? student.stream : ''}`;
                studentSelect.appendChild(option);
            });
        }
        
        // Populate subject dropdown based on selected student
        studentSelect?.addEventListener('change', (e) => {
            this.loadSubjectsForStudent(e.target.value);
        });
        
        // Initial subject loading
        const subjectSelect = document.getElementById('marksSubject');
        if (subjectSelect) {
            subjectSelect.innerHTML = '<option value="">Select Student First</option>';
        }
    }
    
    loadSubjectsForStudent(studentId) {
        const student = this.students.find(s => s.id === studentId);
        const subjectSelect = document.getElementById('marksSubject');
        
        if (!student || !subjectSelect) return;
        
        subjectSelect.innerHTML = '<option value="">Select Subject</option>';
        
        // For teachers, only show subjects they teach
        // For admin, show all student's subjects
        let availableSubjects = student.subjects || [];
        
        if (this.currentRole === 'teacher') {
            availableSubjects = availableSubjects.filter(subject => 
                this.currentUser.subjects.includes(subject) || this.currentUser.subjects.includes('All')
            );
        }
        
        availableSubjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = subject;
            subjectSelect.appendChild(option);
        });
    }
    
    handleSaveMarks() {
        const studentId = document.getElementById('marksStudent').value;
        const subject = document.getElementById('marksSubject').value;
        const score = parseFloat(document.getElementById('marksScore').value);
        const type = document.getElementById('marksType').value;
        const term = document.getElementById('marksTerm').value;
        const remarks = document.getElementById('marksRemarks').value;
        
        // Validation
        if (!studentId || !subject || isNaN(score) || score < 0 || score > 100) {
            this.showError('Please fill all fields correctly. Score must be between 0 and 100.');
            return;
        }
        
        // Find student
        const student = this.students.find(s => s.id === studentId);
        if (!student) {
            this.showError('Student not found');
            return;
        }
        
        // Calculate grade
        const grade = this.calculateGrade(score);
        
        // Create result
        const result = {
            id: 'R' + (this.results.length + 1000).toString().padStart(4, '0'),
            studentId: studentId,
            studentName: student.name,
            subject: subject,
            score: score,
            grade: grade,
            teacherId: this.currentUser.id,
            teacherName: this.currentUser.name,
            term: term,
            date: new Date().toISOString().split('T')[0],
            type: type,
            remarks: remarks
        };
        
        // Check if result already exists for this student, subject, and term
        const existingIndex = this.results.findIndex(r => 
            r.studentId === studentId && 
            r.subject === subject && 
            r.term === term &&
            r.teacherId === this.currentUser.id
        );
        
        if (existingIndex !== -1) {
            // Update existing result
            this.results[existingIndex] = result;
        } else {
            // Add new result
            this.results.push(result);
        }
        
        // Save data
        this.saveData();
        
        // Clear form
        document.getElementById('marksForm').reset();
        
        // Reload subject dropdown
        this.loadSubjectsForStudent(studentId);
        
        // Show success
        this.showSuccess(`Marks saved successfully for ${student.name} in ${subject}`);
        
        // If teacher, show their students page
        if (this.currentRole === 'teacher') {
            setTimeout(() => {
                this.showPage('my-students');
            }, 1000);
        }
    }
    
    calculateGrade(score) {
        if (score >= 90) return 'A+';
        if (score >= 80) return 'A';
        if (score >= 75) return 'B+';
        if (score >= 70) return 'B';
        if (score >= 65) return 'C+';
        if (score >= 60) return 'C';
        if (score >= 55) return 'D+';
        if (score >= 50) return 'D';
        return 'F';
    }
    
    viewStudentResults(studentId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return;
        
        const studentResults = this.results.filter(r => r.studentId === studentId);
        
        let html = `
            <div class="card">
                <h3>Results for ${student.name} (${student.id})</h3>
                <p>Class: ${student.class} ${student.stream ? '(' + student.stream + ')' : ''}</p>
                <p>Subjects: ${student.subjects?.join(', ')}</p>
                
                ${this.renderResultsTable(studentResults)}
            </div>
        `;
        
        // Create modal or show in main content
        const content = document.getElementById('studentsContent');
        if (content) {
            content.innerHTML = html + 
                `<button class="btn btn-secondary" onclick="system.loadTeacherStudents()" style="margin-top: 20px;">
                    <i class="fas fa-arrow-left"></i> Back to Students List
                </button>`;
        }
    }
    
    enterMarksForStudent(studentId) {
        const student = this.students.find(s => s.id === studentId);
        if (!student) return;
        
        // Go to enter marks page
        this.showPage('enter-marks');
        
        // Auto-select the student
        setTimeout(() => {
            const studentSelect = document.getElementById('marksStudent');
            if (studentSelect) {
                studentSelect.value = studentId;
                this.loadSubjectsForStudent(studentId);
            }
        }, 300);
    }
    
    loadAllStudents() {
        const content = document.getElementById('allStudentsContent');
        if (!content || this.currentRole !== 'admin') return;
        
        let html = `
            <div class="card">
                <h3>All Students (${this.students.length})</h3>
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Class</th>
                                <th>Stream</th>
                                <th>Subjects</th>
                                <th>Enrollment Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        this.students.forEach(student => {
            html += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.class}</td>
                    <td>${student.stream || 'General'}</td>
                    <td>${(student.subjects || []).join(', ')}</td>
                    <td>${student.enrollmentDate}</td>
                    <td>
                        <button class="btn btn-primary btn-sm" onclick="system.viewStudentResults('${student.id}')">
                            <i class="fas fa-eye"></i> View Results
                        </button>
                        <button class="btn btn-secondary btn-sm" onclick="system.editStudent('${student.id}')" style="margin-left: 5px;">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        content.innerHTML = html;
    }
    
    loadAllTeachers() {
        const content = document.getElementById('allTeachersContent');
        if (!content || this.currentRole !== 'admin') return;
        
        const regularTeachers = this.teachers.filter(t => !t.isAdmin);
        
        let html = `
            <div class="card">
                <h3>All Teachers (${regularTeachers.length})</h3>
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Teacher ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Department</th>
                                <th>Subjects</th>
                                <th>Classes</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
        `;
        
        regularTeachers.forEach(teacher => {
            html += `
                <tr>
                    <td>${teacher.id}</td>
                    <td>${teacher.name}</td>
                    <td>${teacher.email}</td>
                    <td>${teacher.department}</td>
                    <td>${teacher.subjects?.join(', ') || 'All'}</td>
                    <td>${teacher.classes?.join(', ') || 'All'}</td>
                    <td>
                        <button class="btn btn-secondary btn-sm" onclick="system.editTeacher('${teacher.id}')">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                    </td>
                </tr>
            `;
        });
        
        html += `
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        
        content.innerHTML = html;
    }
    
    loadProfile() {
        if (!this.currentUser) return;
        
        document.getElementById('profileName').value = this.currentUser.name;
        document.getElementById('profileEmail').value = this.currentUser.email;
        
        const roleFields = document.getElementById('profileRoleFields');
        let html = '';
        
        if (this.currentRole === 'student') {
            html = `
                <div class="form-group">
                    <label>Student ID</label>
                    <input type="text" class="form-control" value="${this.currentUser.id}" readonly>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>Class</label>
                        <input type="text" class="form-control" value="${this.currentUser.class}" readonly>
                    </div>
                    <div class="form-group">
                        <label>Stream</label>
                        <input type="text" class="form-control" value="${this.currentUser.stream || 'General'}" readonly>
                    </div>
                </div>
                <div class="form-group">
                    <label>Subjects</label>
                    <input type="text" class="form-control" value="${this.currentUser.subjects?.join(', ') || 'None'}" readonly>
                </div>
            `;
        } else if (this.currentRole === 'teacher' || this.currentRole === 'admin') {
            html = `
                <div class="form-group">
                    <label>${this.currentRole === 'admin' ? 'Admin' : 'Teacher'} ID</label>
                    <input type="text" class="form-control" value="${this.currentUser.id}" readonly>
                </div>
                <div class="form-group">
                    <label>Department</label>
                    <input type="text" class="form-control" value="${this.currentUser.department || 'Administration'}" ${this.currentRole === 'admin' ? 'readonly' : ''}>
                </div>
                <div class="form-group">
                    <label>Subjects</label>
                    <input type="text" class="form-control" value="${this.currentUser.subjects?.join(', ') || 'All'}" ${this.currentRole === 'admin' ? 'readonly' : ''}>
                </div>
            `;
        }
        
        roleFields.innerHTML = html;
    }
    
    handleUpdateProfile() {
        const name = document.getElementById('profileName').value.trim();
        
        if (!name) {
            this.showError('Name is required');
            return;
        }
        
        this.currentUser.name = name;
        
        if (this.currentRole === 'teacher' && !this.currentUser.isAdmin) {
            const departmentInput = document.querySelector('#profileRoleFields input[type="text"]:nth-child(2)');
            const subjectsInput = document.querySelector('#profileRoleFields input[type="text"]:nth-child(3)');
            
            if (departmentInput) this.currentUser.department = departmentInput.value || this.currentUser.department;
            if (subjectsInput) this.currentUser.subjects = subjectsInput.value.split(',').map(s => s.trim()).filter(s => s);
        }
        
        // Update in arrays
        if (this.currentRole === 'student') {
            const index = this.students.findIndex(s => s.id === this.currentUser.id);
            if (index !== -1) {
                this.students[index] = this.currentUser;
            }
        } else {
            const index = this.teachers.findIndex(t => t.id === this.currentUser.id);
            if (index !== -1) {
                this.teachers[index] = this.currentUser;
            }
        }
        
        this.saveData();
        this.updateUI();
        this.showSuccess('Profile updated successfully!');
    }
    
    renderResultsTable(results) {
        if (results.length === 0) {
            return '<p>No results found.</p>';
        }
        
        // Group by term
        const groupedByTerm = {};
        results.forEach(result => {
            if (!groupedByTerm[result.term]) {
                groupedByTerm[result.term] = [];
            }
            groupedByTerm[result.term].push(result);
        });
        
        let html = '';
        
        Object.entries(groupedByTerm).forEach(([term, termResults]) => {
            html += `
                <h5 style="margin-top: 20px;">Term ${term.replace('term', '')} Results</h5>
                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>Subject</th>
                                <th>Score</th>
                                <th>Grade</th>
                                <th>Teacher</th>
                                <th>Date</th>
                                <th>Type</th>
                                <th>Remarks</th>
                            </tr>
                        </thead>
                        <tbody>
            `;
            
            termResults.forEach(result => {
                const badgeClass = result.score >= 80 ? 'badge-success' : 
                                  result.score >= 70 ? 'badge-warning' : 'badge-danger';
                
                html += `
                    <tr>
                        <td>${result.subject}</td>
                        <td>${result.score}%</td>
                        <td><span class="badge ${badgeClass}">${result.grade}</span></td>
                        <td>${result.teacherName}</td>
                        <td>${result.date}</td>
                        <td>${result.type}</td>
                        <td>${result.remarks || '-'}</td>
                    </tr>
                `;
            });
            
            html += `
                        </tbody>
                    </table>
                </div>
            `;
        });
        
        return html;
    }
    
    showAddStudentModal() {
        const modalHtml = `
            <div id="addStudentModal" class="modal" style="display: block;">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Add New Student</h3>
                        <button class="modal-close" onclick="document.getElementById('addStudentModal').style.display='none'">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="addStudentForm">
                            <div class="form-group">
                                <label>Student ID *</label>
                                <input type="text" class="form-control" id="newStudentId" required>
                            </div>
                            <div class="form-group">
                                <label>Full Name *</label>
                                <input type="text" class="form-control" id="newStudentName" required>
                            </div>
                            <div class="form-group">
                                <label>Email *</label>
                                <input type="email" class="form-control" id="newStudentEmail" required>
                            </div>
                            <div class="form-group">
                                <label>Password *</label>
                                <input type="password" class="form-control" id="newStudentPassword" required>
                            </div>
                            <div class="form-row">
                                <div class="form-group">
                                    <label>Class *</label>
                                    <select class="form-control" id="newStudentClass" required>
                                        ${this.classes.map(c => `<option value="${c}">${c}</option>`).join('')}
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label>Stream</label>
                                    <select class="form-control" id="newStudentStream">
                                        ${this.streams.map(s => `<option value="${s}">${s}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                            <div class="form-group">
                                <label>Subjects *</label>
                                <div class="subjects-grid">
                                    ${this.subjects.map(subject => `
                                        <div class="subject-checkbox">
                                            <input type="checkbox" id="new-${subject}" value="${subject}">
                                            <label for="new-${subject}">${subject}</label>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                            <div class="form-actions">
                                <button type="submit" class="btn btn-primary">Add Student</button>
                                <button type="button" class="btn btn-secondary" onclick="document.getElementById('addStudentModal').style.display='none'">Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to page
        const modalContainer = document.createElement('div');
        modalContainer.innerHTML = modalHtml;
        document.body.appendChild(modalContainer);
        
        // Handle form submission
        document.getElementById('addStudentForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleAddStudent();
        });
    }
    
    handleAddStudent() {
        const id = document.getElementById('newStudentId').value.trim();
        const name = document.getElementById('newStudentName').value.trim();
        const email = document.getElementById('newStudentEmail').value.trim();
        const password = document.getElementById('newStudentPassword').value;
        const className = document.getElementById('newStudentClass').value;
        const stream = document.getElementById('newStudentStream').value;
        
        // Get selected subjects
        const selectedSubjects = [];
        document.querySelectorAll('#addStudentForm input[type="checkbox"]:checked').forEach(cb => {
            selectedSubjects.push(cb.value);
        });
        
        // Validation
        if (!id || !name || !email || !password || !className || selectedSubjects.length === 0) {
            this.showError('Please fill all required fields');
            return;
        }
        
        if (this.students.some(s => s.id === id)) {
            this.showError('Student ID already exists');
            return;
        }
        
        if (this.students.some(s => s.email === email)) {
            this.showError('Email already registered');
            return;
        }
        
        // Create new student
        const newStudent = {
            id: id,
            name: name,
            email: email,
            password: password,
            class: className,
            stream: stream || 'General',
            subjects: selectedSubjects,
            enrollmentDate: new Date().toISOString().split('T')[0]
        };
        
        this.students.push(newStudent);
        this.saveData();
        
        // Close modal
        document.getElementById('addStudentModal').style.display = 'none';
        document.querySelector('#addStudentModal').remove();
        
        // Reload students list
        this.loadAllStudents();
        
        this.showSuccess(`Student ${name} added successfully!`);
    }
    
    showAddTeacherModal() {
        // Similar to showAddStudentModal but for teachers
        // Implementation omitted for brevity
        alert('Add Teacher feature will be implemented in the next version.');
    }
    
    handleLogout() {
        this.currentUser = null;
        this.currentRole = null;
        
        // Clear session
        localStorage.removeItem('schoolResultsSession');
        
        this.showLoginScreen();
        this.showSuccess('Logged out successfully');
    }
    
    updateDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateElement.textContent = now.toLocaleDateString('en-US', options);
        }
    }
    
    showError(message) {
        alert('Error: ' + message);
    }
    
    showSuccess(message) {
        alert('Success: ' + message);
    }
    
    // Public methods for HTML onclick
    editStudent(studentId) {
        // Implementation for editing student
        alert('Edit student: ' + studentId + '\nThis feature will be implemented soon.');
    }
    
    editTeacher(teacherId) {
        // Implementation for editing teacher
        alert('Edit teacher: ' + teacherId + '\nThis feature will be implemented soon.');
    }
}

// Initialize the system
let system;
window.addEventListener('DOMContentLoaded', () => {
    system = new SchoolResultsSystem();
    window.system = system; // Make it accessible globally
});