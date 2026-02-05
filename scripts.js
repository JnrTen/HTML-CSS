// Sample data for the application
const sampleResults = [
    { subject: "Mathematics", score: 92, grade: "A", remarks: "Excellent" },
    { subject: "Physics", score: 87, grade: "A", remarks: "Very Good" },
    { subject: "Chemistry", score: 78, grade: "B+", remarks: "Good" },
    { subject: "Biology", score: 89, grade: "A", remarks: "Excellent" },
    { subject: "English", score: 85, grade: "A", remarks: "Very Good" },
    { subject: "History", score: 82, grade: "B+", remarks: "Good" },
    { subject: "Computer Science", score: 94, grade: "A+", remarks: "Outstanding" },
    { subject: "Geography", score: 79, grade: "B+", remarks: "Good" }
];

// Sample admin data
const adminStudents = [
    { id: "S001", name: "John Doe", email: "john.doe@example.com", class: "Grade 12A" },
    { id: "S002", name: "Jane Smith", email: "jane.smith@example.com", class: "Grade 12A" },
    { id: "S003", name: "Robert Johnson", email: "robert.j@example.com", class: "Grade 12B" },
    { id: "S004", name: "Emily Davis", email: "emily.davis@example.com", class: "Grade 12A" }
];

// Current user state
let currentUser = {
    name: "John Doe",
    email: "john.doe@example.com",
    role: "student", // student or admin
    isLoggedIn: false
};

// Initialize the application
function initApp() {
    // Set current date
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
    
    // Populate results table
    populateResultsTable();
    
    // Set up event listeners
    setupEventListeners();
    
    // Check if user is already logged in (for demo purposes, we'll start with login screen)
    showLoginScreen();
}

// Set up all event listeners
function setupEventListeners() {
    // Login/Signup tab switching
    document.getElementById('loginTab').addEventListener('click', () => {
        switchTab('loginTab', 'studentLoginForm');
    });
    
    document.getElementById('signupTab').addEventListener('click', () => {
        switchTab('signupTab', 'signupForm');
    });
    
    // Role selection (student/admin)
    document.querySelectorAll('.role-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.role-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            const role = this.getAttribute('data-role');
            updateRoleDisplay(role);
        });
    });
    
    // Show login/signup from header buttons
    document.getElementById('showLogin').addEventListener('click', showLoginScreen);
    document.getElementById('showSignup').addEventListener('click', () => {
        showLoginScreen();
        document.getElementById('signupTab').click();
    });
    
    // Form submissions
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleSignup);
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Menu navigation
    document.querySelectorAll('.menu a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Update active menu item
            document.querySelectorAll('.menu a').forEach(item => item.classList.remove('active'));
            this.classList.add('active');
            
            // Show the selected page
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
        });
    });
    
    // Save marks button (admin only)
    const saveMarksBtn = document.getElementById('saveMarksBtn');
    if (saveMarksBtn) {
        saveMarksBtn.addEventListener('click', saveStudentMarks);
    }
    
    // Update profile button
    const updateProfileBtn = document.getElementById('updateProfileBtn');
    if (updateProfileBtn) {
        updateProfileBtn.addEventListener('click', updateProfile);
    }
    
    // Add student button (admin only)
    const addStudentBtn = document.getElementById('addStudentBtn');
    if (addStudentBtn) {
        addStudentBtn.addEventListener('click', addNewStudent);
    }
    
    // Edit and delete student buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-edit')) {
            editStudent(e.target);
        }
        
        if (e.target.classList.contains('btn-delete')) {
            deleteStudent(e.target);
        }
    });
}

// Switch between login and signup tabs
function switchTab(tabId, formId) {
    // Update tabs
    document.getElementById('loginTab').classList.remove('active');
    document.getElementById('signupTab').classList.remove('active');
    document.getElementById(tabId).classList.add('active');
    
    // Update forms
    document.getElementById('studentLoginForm').classList.remove('active');
    document.getElementById('signupForm').classList.remove('active');
    document.getElementById(formId).classList.add('active');
}

// Update display based on selected role
function updateRoleDisplay(role) {
    if (role === 'admin') {
        document.querySelector('#studentLoginForm h2').textContent = 'Admin Login';
        document.querySelector('#signupForm h2').textContent = 'Create Admin Account';
    } else {
        document.querySelector('#studentLoginForm h2').textContent = 'Student Login';
        document.querySelector('#signupForm h2').textContent = 'Create Student Account';
    }
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.querySelector('#studentLoginForm .role-option.selected').getAttribute('data-role');
    
    // Simple validation
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    // For demo purposes, accept any login
    currentUser = {
        name: role === 'admin' ? 'Admin User' : 'John Doe',
        email: email,
        role: role,
        isLoggedIn: true
    };
    
    // Show dashboard
    showDashboard();
}

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('regConfirmPassword').value;
    const role = document.querySelector('#signupForm .role-option.selected').getAttribute('data-role');
    
    // Simple validation
    if (!name || !email || !password || !confirmPassword) {
        alert('Please fill in all fields');
        return;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    // For demo purposes, accept any signup
    currentUser = {
        name: name,
        email: email,
        role: role,
        isLoggedIn: true
    };
    
    // Show dashboard
    showDashboard();
}

// Handle logout
function handleLogout() {
    currentUser.isLoggedIn = false;
    showLoginScreen();
}

// Show login screen
function showLoginScreen() {
    document.getElementById('loginContainer').style.display = 'flex';
    document.getElementById('dashboard').classList.remove('active');
    
    // Reset forms
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
    
    // Set default role to student
    document.querySelectorAll('.role-option').forEach(opt => {
        if (opt.getAttribute('data-role') === 'student') {
            opt.classList.add('selected');
        } else {
            opt.classList.remove('selected');
        }
    });
    
    // Reset to login tab
    switchTab('loginTab', 'studentLoginForm');
}

// Show dashboard
function showDashboard() {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('dashboard').classList.add('active');
    
    // Update user info
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userRole').textContent = currentUser.role === 'admin' ? 'Administrator' : 'Student';
    
    // Show/hide admin menu items
    const adminMenuItems = document.querySelectorAll('#adminMenu, #adminMenu2');
    if (currentUser.role === 'admin') {
        adminMenuItems.forEach(item => item.style.display = 'block');
        
        // Populate admin data
        populateAdminData();
    } else {
        adminMenuItems.forEach(item => item.style.display = 'none');
    }
    
    // Show overview page by default
    showPage('overview');
    
    // Update dashboard stats based on role
    updateDashboardStats();
}

// Show specific page
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // If showing results page, populate it
    if (pageId === 'results') {
        populateResultsTable();
    }
}

// Populate results table with sample data
function populateResultsTable() {
    const resultsTable = document.getElementById('resultsTable');
    if (!resultsTable) return;
    
    resultsTable.innerHTML = '';
    
    sampleResults.forEach(result => {
        const row = document.createElement('tr');
        
        // Determine badge class based on grade
        let badgeClass = 'badge-success';
        if (result.score < 80) badgeClass = 'badge-warning';
        if (result.score < 70) badgeClass = 'badge-danger';
        
        row.innerHTML = `
            <td>${result.subject}</td>
            <td>${result.score}%</td>
            <td><span class="badge ${badgeClass}">${result.grade}</span></td>
            <td>${result.remarks}</td>
        `;
        
        resultsTable.appendChild(row);
    });
}

// Update dashboard statistics
function updateDashboardStats() {
    if (currentUser.role === 'student') {
        // Calculate average score
        const avgScore = sampleResults.reduce((sum, result) => sum + result.score, 0) / sampleResults.length;
        document.getElementById('avgScore').textContent = `${avgScore.toFixed(1)}%`;
        document.getElementById('subjectCount').textContent = `${sampleResults.length} Subjects`;
        document.getElementById('rankPosition').textContent = `12/150`;
        document.getElementById('attendanceRate').textContent = `94.7%`;
    } else {
        // Admin stats
        document.getElementById('avgScore').textContent = `87.2%`;
        document.getElementById('subjectCount').textContent = `6 Classes`;
        document.getElementById('rankPosition').textContent = `School Average`;
        document.getElementById('attendanceRate').textContent = `92.1%`;
    }
}

// Save student marks (admin function)
function saveStudentMarks() {
    const student = document.getElementById('studentSelect').value;
    const subject = document.getElementById('subjectSelect').value;
    const marks = document.getElementById('marksInput').value;
    const term = document.getElementById('termInput').value;
    
    if (!marks || marks < 0 || marks > 100) {
        alert('Please enter valid marks between 0 and 100');
        return;
    }
    
    // In a real application, this would send data to the server
    alert(`Marks saved for ${student} in ${subject}: ${marks}/100`);
    
    // Clear the form
    document.getElementById('marksInput').value = '';
    
    // Add to recent marks table
    const table = document.getElementById('recentMarksTable');
    const newRow = document.createElement('tr');
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    
    newRow.innerHTML = `
        <td>${student.split(' ')[0]} ${student.split(' ')[1]}</td>
        <td>${subject}</td>
        <td>${marks}</td>
        <td>${term}</td>
        <td>${dateStr}</td>
    `;
    
    table.prepend(newRow);
}

// Update user profile
function updateProfile() {
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    const userClass = document.getElementById('profileClass').value;
    const phone = document.getElementById('profilePhone').value;
    
    // Update current user
    currentUser.name = name;
    currentUser.email = email;
    
    // Update display
    document.getElementById('userName').textContent = name;
    
    alert('Profile updated successfully!');
}

// Populate admin data
function populateAdminData() {
    const studentsTable = document.getElementById('studentsTable');
    if (!studentsTable) return;
    
    studentsTable.innerHTML = '';
    
    adminStudents.forEach(student => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.class}</td>
            <td>
                <button class="btn btn-edit">Edit</button>
                <button class="btn btn-delete">Delete</button>
            </td>
        `;
        
        studentsTable.appendChild(row);
    });
}

// Add new student (admin function)
function addNewStudent() {
    const name = prompt("Enter student's full name:");
    if (!name) return;
    
    const email = prompt("Enter student's email:");
    if (!email) return;
    
    const studentClass = prompt("Enter student's class:");
    if (!studentClass) return;
    
    // Generate student ID
    const newId = `S${(adminStudents.length + 1).toString().padStart(3, '0')}`;
    
    // Add to array
    adminStudents.push({
        id: newId,
        name: name,
        email: email,
        class: studentClass
    });
    
    // Refresh table
    populateAdminData();
    
    alert(`Student ${name} added successfully with ID: ${newId}`);
}

// Edit student (admin function)
function editStudent(button) {
    const row = button.closest('tr');
    const cells = row.querySelectorAll('td');
    
    const id = cells[0].textContent;
    const name = cells[1].textContent;
    const email = cells[2].textContent;
    const studentClass = cells[3].textContent;
    
    const newName = prompt("Edit student name:", name);
    if (!newName) return;
    
    const newEmail = prompt("Edit student email:", email);
    if (!newEmail) return;
    
    const newClass = prompt("Edit student class:", studentClass);
    if (!newClass) return;
    
    // Update in array
    const studentIndex = adminStudents.findIndex(s => s.id === id);
    if (studentIndex !== -1) {
        adminStudents[studentIndex] = {
            id: id,
            name: newName,
            email: newEmail,
            class: newClass
        };
    }
    
    // Update table
    cells[1].textContent = newName;
    cells[2].textContent = newEmail;
    cells[3].textContent = newClass;
    
    alert('Student information updated!');
}

// Delete student (admin function)
function deleteStudent(button) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    const row = button.closest('tr');
    const id = row.querySelector('td').textContent;
    
    // Remove from array
    const studentIndex = adminStudents.findIndex(s => s.id === id);
    if (studentIndex !== -1) {
        adminStudents.splice(studentIndex, 1);
    }
    
    // Remove from table
    row.remove();
    
    alert('Student deleted successfully!');
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);