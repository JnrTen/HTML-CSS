// Chatbot functionality for EduResults Platform
class EduResultsChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        this.userContext = {
            role: 'student',
            name: 'User'
        };
        
        this.initializeElements();
        this.setupEventListeners();
        this.initializeGreeting();
    }
    
    initializeElements() {
        this.widget = document.getElementById('chatbotWidget');
        this.toggleBtn = document.getElementById('chatbotToggle');
        this.closeBtn = document.getElementById('chatbotClose');
        this.messagesContainer = document.getElementById('chatbotMessages');
        this.inputField = document.getElementById('chatbotInput');
        this.sendBtn = document.getElementById('chatbotSend');
        this.micBtn = document.getElementById('chatbotMic');
        this.notificationBadge = document.getElementById('chatbotNotification');
    }
    
    setupEventListeners() {
        // Toggle chatbot
        this.toggleBtn.addEventListener('click', () => this.toggleChatbot());
        this.closeBtn.addEventListener('click', () => this.toggleChatbot());
        
        // Send message on button click
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        
        // Send message on Enter key
        this.inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Quick question buttons
        document.querySelectorAll('.quick-questions li').forEach(item => {
            item.addEventListener('click', (e) => {
                const question = e.target.getAttribute('data-question');
                this.addMessage(question, 'user');
                this.processUserMessage(question);
            });
        });
        
        // Microphone button (for future voice input)
        this.micBtn.addEventListener('click', () => this.toggleVoiceInput());
        
        // Update user context when user logs in/out
        this.setupContextUpdates();
    }
    
    setupContextUpdates() {
        // Listen for user role changes from main.js
        document.addEventListener('userContextUpdated', (e) => {
            if (e.detail && e.detail.role) {
                this.updateUserContext(e.detail);
            }
        });
        
        // Initial context from current user
        if (window.currentUser) {
            this.updateUserContext(window.currentUser);
        }
    }
    
    updateUserContext(context) {
        this.userContext = {
            role: context.role || 'student',
            name: context.name || 'User'
        };
        
        // Update chatbot UI based on role
        if (context.role === 'admin') {
            this.widget.classList.add('admin-mode');
            this.showNotification("New admin features available!");
        } else {
            this.widget.classList.remove('admin-mode');
        }
    }
    
    toggleChatbot() {
        this.isOpen = !this.isOpen;
        this.widget.classList.toggle('active', this.isOpen);
        
        // Clear notification when opening
        if (this.isOpen) {
            this.clearNotification();
        }
        
        // Focus input field when opening
        if (this.isOpen) {
            setTimeout(() => {
                this.inputField.focus();
            }, 300);
        }
    }
    
    showNotification(count = 1) {
        if (!this.isOpen) {
            this.notificationBadge.textContent = count;
            this.notificationBadge.style.display = 'flex';
        }
    }
    
    clearNotification() {
        this.notificationBadge.style.display = 'none';
    }
    
    initializeGreeting() {
        // Initial greeting is already in HTML
        // Add some initial suggestions
        setTimeout(() => {
            this.addSuggestions();
        }, 1000);
    }
    
    addSuggestions() {
        const suggestions = this.getSuggestions();
        const suggestionHTML = `
            <div class="suggestions">
                ${suggestions.map(s => 
                    `<button class="suggestion-btn" data-question="${s}">${s}</button>`
                ).join('')}
            </div>
        `;
        
        const suggestionContainer = document.createElement('div');
        suggestionContainer.className = 'message bot';
        suggestionContainer.innerHTML = `
            <div class="message-content">
                <p>Try asking:</p>
                ${suggestionHTML}
            </div>
        `;
        
        this.messagesContainer.appendChild(suggestionContainer);
        this.scrollToBottom();
        
        // Add event listeners to suggestion buttons
        suggestionContainer.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const question = e.target.getAttribute('data-question');
                this.addMessage(question, 'user');
                this.processUserMessage(question);
            });
        });
    }
    
    getSuggestions() {
        if (this.userContext.role === 'student') {
            return [
                "My results",
                "How to improve grades",
                "Assignment deadlines",
                "Contact teacher"
            ];
        } else {
            return [
                "Enter marks",
                "Student statistics",
                "Generate reports",
                "Class performance"
            ];
        }
    }
    
    async sendMessage() {
        const message = this.inputField.value.trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        this.inputField.value = '';
        
        await this.processUserMessage(message);
    }
    
    async processUserMessage(message) {
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate processing delay
        await this.delay(1000 + Math.random() * 1000);
        
        // Remove typing indicator
        this.removeTypingIndicator();
        
        // Get response
        const response = this.getResponse(message);
        
        // Add response
        this.addMessage(response.text, 'bot');
        
        // Show suggestions if needed
        if (response.showSuggestions) {
            setTimeout(() => {
                this.addSuggestions();
            }, 500);
        }
        
        // Show notification for important updates
        if (response.notification) {
            this.showNotification();
        }
    }
    
    getResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Student-specific responses
        if (this.userContext.role === 'student') {
            return this.getStudentResponse(lowerMessage, message);
        }
        
        // Admin-specific responses
        if (this.userContext.role === 'admin') {
            return this.getAdminResponse(lowerMessage, message);
        }
        
        // General responses
        return this.getGeneralResponse(lowerMessage, message);
    }
    
    getStudentResponse(lowerMessage, originalMessage) {
        if (lowerMessage.includes('result') || lowerMessage.includes('grade') || lowerMessage.includes('score')) {
            const results = window.sampleResults || [];
            const avgScore = results.reduce((sum, r) => sum + r.score, 0) / results.length;
            
            return {
                text: `You can check your results in the "Results" section. Your current average is ${avgScore.toFixed(1)}%. I see you're doing well in ${results.find(r => r.score >= 90)?.subject || 'several subjects'}!`,
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('improve') || lowerMessage.includes('better') || lowerMessage.includes('study')) {
            return {
                text: "Based on your performance, I recommend:\n1. Focus on your weaker subjects (like Chemistry)\n2. Spend 2 extra hours per week on problem areas\n3. Use the AI Analysis page for personalized study plans\n4. Attend extra help sessions with teachers",
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('deadline') || lowerMessage.includes('assignment') || lowerMessage.includes('due')) {
            return {
                text: "Upcoming deadlines:\n- Math assignment: May 30\n- Physics lab report: June 2\n- English essay: June 5\n\nCheck the 'Assignments' section for more details.",
                showSuggestions: false
            };
        }
        
        if (lowerMessage.includes('contact') || lowerMessage.includes('teacher') || lowerMessage.includes('email')) {
            return {
                text: "You can contact teachers through:\n1. School email: teacher@school.edu\n2. Parent portal messaging\n3. Office hours: Mon-Fri, 3-4 PM\n\nNeed a specific teacher's contact?",
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('ai analysis') || lowerMessage.includes('analysis')) {
            return {
                text: "The AI Analysis page provides personalized insights based on your performance. It shows:\n- Subject-wise performance breakdown\n- Study time recommendations\n- Performance predictions\n- Weak areas to focus on",
                showSuggestions: false
            };
        }
        
        return this.getGeneralResponse(lowerMessage, originalMessage);
    }
    
    getAdminResponse(lowerMessage, originalMessage) {
        if (lowerMessage.includes('enter mark') || lowerMessage.includes('add score') || lowerMessage.includes('grade student')) {
            return {
                text: "To enter marks:\n1. Go to 'Enter Marks' in the admin panel\n2. Select student and subject\n3. Enter the score\n4. Save\n\nYou can also bulk upload marks using the import feature.",
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('statistic') || lowerMessage.includes('report') || lowerMessage.includes('analytics')) {
            const totalStudents = window.adminStudents?.length || 4;
            const avgClassScore = "87.2%";
            
            return {
                text: `Class Statistics:\n- Total students: ${totalStudents}\n- Average class score: ${avgClassScore}\n- Top performing subject: Mathematics\n- Attendance rate: 94.7%\n\nGenerate detailed reports from the 'Reports' section.`,
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('add student') || lowerMessage.includes('new student') || lowerMessage.includes('register')) {
            return {
                text: "To add a new student:\n1. Go to 'Manage Students'\n2. Click 'Add New Student'\n3. Fill in student details\n4. Save\n\nYou can also import students from CSV files.",
                showSuggestions: false
            };
        }
        
        if (lowerMessage.includes('attendance') || lowerMessage.includes('present')) {
            return {
                text: "Attendance tracking:\n- Current attendance rate: 94.7%\n- Students with low attendance: 2\n- View detailed attendance in 'Attendance' section\n\nYou can mark attendance daily or import weekly sheets.",
                showSuggestions: false
            };
        }
        
        return this.getGeneralResponse(lowerMessage, originalMessage);
    }
    
    getGeneralResponse(lowerMessage, originalMessage) {
        // Greetings
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            return {
                text: `Hello ${this.userContext.name}! How can I help you with your ${this.userContext.role === 'student' ? 'academic progress' : 'administrative tasks'} today?`,
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
            return {
                text: "You're welcome! Is there anything else I can help you with?",
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('help')) {
            return {
                text: `I can help you with:\n${this.userContext.role === 'student' ? 
                    '- Checking results and grades\n- Study recommendations\n- Assignment deadlines\n- Contacting teachers\n- Understanding AI analysis' :
                    '- Entering student marks\n- Managing student records\n- Generating reports\n- Viewing class statistics\n- Attendance tracking'}\n\nWhat would you like to know more about?`,
                showSuggestions: true
            };
        }
        
        if (lowerMessage.includes('how are you') || lowerMessage.includes('how do you do')) {
            return {
                text: "I'm doing great, ready to help you with your educational queries! How about you?",
                showSuggestions: false
            };
        }
        
        // Default response
        return {
            text: `I understand you're asking about "${originalMessage}". As an AI assistant for the EduResults platform, I can help you with ${this.userContext.role === 'student' ? 'academic queries, grade analysis, and study tips' : 'student management, marks entry, and reporting'}. Could you be more specific about what you need?`,
            showSuggestions: true
        };
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${this.formatMessage(text)}</p>
            </div>
            <div class="message-time">${time}</div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        this.scrollToBottom();
        
        // Add to messages history
        this.messages.push({
            text: text,
            sender: sender,
            time: time
        });
    }
    
    formatMessage(text) {
        // Convert line breaks to <br> tags
        return text.replace(/\n/g, '<br>');
    }
    
    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-typing';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        
        this.messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }
    
    removeTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    scrollToBottom() {
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }
    
    toggleVoiceInput() {
        // This is a placeholder for voice input functionality
        // In a real implementation, you would integrate with Web Speech API
        this.addMessage("Voice input is coming soon! For now, please type your question.", 'bot');
        this.showNotification();
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.eduResultsChatbot = new EduResultsChatbot();
});

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = EduResultsChatbot;
}