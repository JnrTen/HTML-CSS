// Simple Chatbot
class SimpleEduChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.isTyping = false;
        
        this.init();
    }
    
    init() {
        this.cacheElements();
        this.bindEvents();
        this.addWelcomeMessage();
    }
    
    cacheElements() {
        this.widget = document.getElementById('chatbotWidget');
        this.toggleBtn = document.getElementById('chatbotToggle');
        this.closeBtn = document.getElementById('chatbotClose');
        this.messagesContainer = document.getElementById('chatbotMessages');
        this.inputField = document.getElementById('chatbotInput');
        this.sendBtn = document.getElementById('chatbotSend');
        this.notificationBadge = document.getElementById('chatbotNotification');
    }
    
    bindEvents() {
        // Toggle chatbot
        if (this.toggleBtn) {
            this.toggleBtn.addEventListener('click', () => this.toggleChatbot());
        }
        
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.toggleChatbot());
        }
        
        // Send message
        if (this.sendBtn) {
            this.sendBtn.addEventListener('click', () => this.sendMessage());
        }
        
        if (this.inputField) {
            this.inputField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
        }
        
        // Quick questions
        document.addEventListener('click', (e) => {
            if (e.target.closest('.quick-questions li')) {
                const question = e.target.getAttribute('data-question');
                if (question) {
                    this.addMessage(question, 'user');
                    this.processQuestion(question);
                }
            }
        });
    }
    
    addWelcomeMessage() {
        const welcomeMsg = "Hello! I'm your EduResults AI assistant. How can I help you today?";
        this.addMessage(welcomeMsg, 'bot');
        
        // Add quick questions after a delay
        setTimeout(() => {
            this.addQuickQuestions();
        }, 1000);
    }
    
    addQuickQuestions() {
        const questions = [
            "How do I check my results?",
            "What is my average score?",
            "How can I improve my grades?",
            "What are the grading criteria?"
        ];
        
        const questionsHTML = questions.map(q => 
            `<li data-question="${q}">${q}</li>`
        ).join('');
        
        const container = document.createElement('div');
        container.className = 'message bot';
        container.innerHTML = `
            <div class="message-content">
                <p>You can ask me about:</p>
                <ul class="quick-questions">${questionsHTML}</ul>
            </div>
        `;
        
        if (this.messagesContainer) {
            this.messagesContainer.appendChild(container);
            this.scrollToBottom();
        }
    }
    
    toggleChatbot() {
        this.isOpen = !this.isOpen;
        if (this.widget) {
            this.widget.classList.toggle('active', this.isOpen);
        }
        
        if (this.isOpen && this.inputField) {
            setTimeout(() => this.inputField.focus(), 300);
        }
    }
    
    sendMessage() {
        if (!this.inputField) return;
        
        const message = this.inputField.value.trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        this.inputField.value = '';
        
        setTimeout(() => {
            this.processQuestion(message);
        }, 500);
    }
    
    processQuestion(question) {
        this.showTyping();
        
        setTimeout(() => {
            this.hideTyping();
            const response = this.getResponse(question.toLowerCase());
            this.addMessage(response, 'bot');
        }, 1000);
    }
    
    getResponse(question) {
        if (question.includes('result') || question.includes('grade')) {
            return "You can check your results in the 'My Results' section. Your results are updated after each assessment.";
        }
        
        if (question.includes('average')) {
            return "Your average score is calculated from all your subject scores. You can see it on your dashboard overview.";
        }
        
        if (question.includes('improve')) {
            return "To improve your grades:\n1. Attend all classes regularly\n2. Complete assignments on time\n3. Study consistently\n4. Ask for help when needed\n5. Use the AI Analysis for personalized tips";
        }
        
        if (question.includes('grade criteria') || question.includes('grading')) {
            return "Grading criteria:\nA+ (90-100%): Outstanding\nA (80-89%): Excellent\nB+ (75-79%): Very Good\nB (70-74%): Good\nC+ (65-69%): Satisfactory\nC (60-64%): Average\nD+ (55-59%): Below Average\nD (50-54%): Poor\nF (<50%): Fail";
        }
        
        if (question.includes('hello') || question.includes('hi')) {
            return "Hello! How can I help you with your academic progress today?";
        }
        
        if (question.includes('thank')) {
            return "You're welcome! Is there anything else I can help you with?";
        }
        
        if (question.includes('help')) {
            return "I can help you with:\n- Understanding your results\n- Study recommendations\n- Grade explanations\n- Platform navigation\n- Academic advice";
        }
        
        return "I understand you're asking about: " + question + ". I can help you with academic questions, result explanations, and study tips. Could you be more specific?";
    }
    
    addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${text.replace(/\n/g, '<br>')}</p>
            </div>
            <div class="message-time">${time}</div>
        `;
        
        if (this.messagesContainer) {
            this.messagesContainer.appendChild(messageDiv);
            this.scrollToBottom();
        }
        
        this.messages.push({ text, sender, time });
    }
    
    showTyping() {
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
        
        if (this.messagesContainer) {
            this.messagesContainer.appendChild(typingDiv);
            this.scrollToBottom();
        }
    }
    
    hideTyping() {
        this.isTyping = false;
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }
    
    scrollToBottom() {
        if (this.messagesContainer) {
            this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        }
    }
}

// Initialize chatbot
let chatbot;

document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing chatbot...');
    chatbot = new SimpleEduChatbot();
    window.eduResultsChatbot = chatbot;
});