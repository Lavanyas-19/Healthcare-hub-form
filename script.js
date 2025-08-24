// Application State
class HealthCareApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'auth';
        this.errors = {};
        this.init();
    }

    init() {
        this.initializeAuthForms();
        this.initializeAppointmentForm();
        this.initializeSuccessPage();
        this.checkAuthState();
        this.setMinDates();
    }

    // Check if user is already logged in
    checkAuthState() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showPage('appointment');
        } else {
            this.showPage('auth');
        }
    }

    // Page Navigation
    showPage(pageName) {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => page.classList.remove('active'));
        
        const targetPage = document.getElementById(`${pageName}Page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.currentPage = pageName;
            
            if (pageName === 'appointment' && this.currentUser) {
                this.updateUserInfo();
            }
        }
    }

    updateUserInfo() {
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');
        
        if (userName && userEmail && this.currentUser) {
            userName.textContent = `Welcome, ${this.currentUser.firstName} ${this.currentUser.lastName}`;
            userEmail.textContent = this.currentUser.email;
        }
    }

    // Authentication Forms
    initializeAuthForms() {
        // Toggle between sign in and sign up
        document.getElementById('showSignUp').addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleAuthForm('signUp');
        });

        document.getElementById('showSignIn').addEventListener('click', (e) => {
            e.preventDefault();
            this.toggleAuthForm('signIn');
        });

        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            this.handleLogin(e);
        });

        // Register form
        document.getElementById('registerForm').addEventListener('submit', (e) => {
            this.handleRegister(e);
        });

        // Logout button
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Real-time validation for register form
        this.addRegisterValidation();
    }

    toggleAuthForm(formType) {
        const signInForm = document.getElementById('signInForm');
        const signUpForm = document.getElementById('signUpForm');
        
        if (formType === 'signUp') {
            signInForm.style.display = 'none';
            signUpForm.style.display = 'block';
        } else {
            signUpForm.style.display = 'none';
            signInForm.style.display = 'block';
        }
    }

    addRegisterValidation() {
        // First Name
        document.getElementById('firstName').addEventListener('input', (e) => {
            this.validateRegisterField('firstName', e.target.value);
        });

        // Last Name
        document.getElementById('lastName').addEventListener('input', (e) => {
            this.validateRegisterField('lastName', e.target.value);
        });

        // Email
        document.getElementById('registerEmail').addEventListener('input', (e) => {
            this.validateRegisterField('registerEmail', e.target.value);
        });

        // Phone
        document.getElementById('registerPhone').addEventListener('input', (e) => {
            this.validateRegisterField('registerPhone', e.target.value);
        });

        // Date of Birth
        document.getElementById('dateOfBirth').addEventListener('change', (e) => {
            this.validateRegisterField('dateOfBirth', e.target.value);
        });

        // Password
        document.getElementById('registerPassword').addEventListener('input', (e) => {
            this.validateRegisterField('registerPassword', e.target.value);
        });

        // Confirm Password
        document.getElementById('confirmPassword').addEventListener('input', (e) => {
            this.validateRegisterField('confirmPassword', e.target.value);
        });
    }

    validateRegisterField(fieldName, value) {
        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName);
        
        let isValid = true;
        let errorMessage = '';

        switch (fieldName) {
            case 'firstName':
            case 'lastName':
                if (!value.trim()) {
                    errorMessage = 'This field is required';
                    isValid = false;
                } else if (!/^[A-Za-z\s]+$/.test(value)) {
                    errorMessage = 'Only letters and spaces allowed';
                    isValid = false;
                }
                break;

            case 'registerEmail':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!value) {
                    errorMessage = 'Email is required';
                    isValid = false;
                } else if (!emailRegex.test(value)) {
                    errorMessage = 'Please enter a valid email address';
                    isValid = false;
                }
                break;

            case 'registerPhone':
                const phoneRegex = /^\d{10}$/;
                if (!value) {
                    errorMessage = 'Phone number is required';
                    isValid = false;
                } else if (!phoneRegex.test(value)) {
                    errorMessage = 'Phone number must be exactly 10 digits';
                    isValid = false;
                }
                break;

            case 'dateOfBirth':
                if (!value) {
                    errorMessage = 'Date of birth is required';
                    isValid = false;
                } else {
                    const birthDate = new Date(value);
                    const today = new Date();
                    const age = today.getFullYear() - birthDate.getFullYear();
                    if (age < 1 || age > 120) {
                        errorMessage = 'Please enter a valid date of birth';
                        isValid = false;
                    }
                }
                break;

            case 'registerPassword':
                if (!value) {
                    errorMessage = 'Password is required';
                    isValid = false;
                } else if (value.length < 6) {
                    errorMessage = 'Password must be at least 6 characters';
                    isValid = false;
                }
                break;

            case 'confirmPassword':
                const password = document.getElementById('registerPassword').value;
                if (!value) {
                    errorMessage = 'Please confirm your password';
                    isValid = false;
                } else if (value !== password) {
                    errorMessage = 'Passwords do not match';
                    isValid = false;
                }
                break;
        }

        if (errorElement) {
            errorElement.textContent = errorMessage;
        }

        if (inputElement) {
            inputElement.classList.toggle('error', !isValid);
        }

        return isValid;
    }

    async handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        // Basic validation
        if (!email || !password) {
            this.showToast('Please fill in all fields', 'error');
            return;
        }

        this.setAuthLoadingState('login', true);

        try {
            // Simulate API call
            await this.simulateLogin(email, password);
            
            // Create user object
            this.currentUser = {
                email: email,
                firstName: 'Lavanya', 
                lastName: 'Surianarayanan'
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            this.showToast('Login successful!', 'success');
            
            setTimeout(() => {
                this.showPage('appointment');
            }, 1000);
            
        } catch (error) {
            this.showToast('Invalid credentials. Please try again.', 'error');
        } finally {
            this.setAuthLoadingState('login', false);
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const userData = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            dateOfBirth: formData.get('dateOfBirth'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        };

        // Validate all fields
        const fields = ['firstName', 'lastName', 'registerEmail', 'registerPhone', 'dateOfBirth', 'registerPassword', 'confirmPassword'];
        let isValid = true;

        fields.forEach(field => {
            const fieldValue = field === 'registerEmail' ? userData.email : 
                              field === 'registerPhone' ? userData.phone :
                              field === 'registerPassword' ? userData.password :
                              field === 'confirmPassword' ? userData.confirmPassword :
                              userData[field];
            
            if (!this.validateRegisterField(field, fieldValue)) {
                isValid = false;
            }
        });

        if (!isValid) {
            this.showToast('Please correct the errors in the form', 'error');
            return;
        }

        this.setAuthLoadingState('register', true);

        try {
            // Simulate API call
            await this.simulateRegister(userData);
            
            this.showToast('Account created successfully!', 'success');
            
            setTimeout(() => {
                this.toggleAuthForm('signIn');
                // Pre-fill email
                document.getElementById('loginEmail').value = userData.email;
            }, 1500);
            
        } catch (error) {
            this.showToast('Registration failed. Please try again.', 'error');
        } finally {
            this.setAuthLoadingState('register', false);
        }
    }

    handleLogout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        this.showPage('auth');
        this.showToast('Logged out successfully', 'info');
        
        // Reset forms
        document.getElementById('loginForm').reset();
        document.getElementById('appointmentForm').reset();
    }

    setAuthLoadingState(type, loading) {
        const btn = type === 'login' ? 
            document.getElementById('loginForm').querySelector('button') :
            document.getElementById('registerForm').querySelector('button');
        
        const btnText = btn.querySelector('.btn-text');
        const loadingDiv = btn.querySelector('.loading');

        btn.disabled = loading;
        btnText.style.display = loading ? 'none' : 'block';
        loadingDiv.style.display = loading ? 'flex' : 'none';
    }

    // Appointment Form
    initializeAppointmentForm() {
        document.getElementById('appointmentForm').addEventListener('submit', (e) => {
            this.handleAppointmentSubmit(e);
        });

        // Real-time validation
        this.addAppointmentValidation();
    }

    addAppointmentValidation() {
        // Age validation
        document.getElementById('age').addEventListener('input', (e) => {
            this.validateAppointmentField('age', e.target.value);
        });

        // Gender validation
        document.querySelectorAll('input[name="gender"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.validateAppointmentField('gender', e.target.value);
            });
        });

        // Emergency contact
        document.getElementById('emergencyContact').addEventListener('input', (e) => {
            this.validateAppointmentField('emergencyContact', e.target.value);
        });

        // Date validation
        document.getElementById('appointmentDate').addEventListener('change', (e) => {
            this.validateAppointmentField('appointmentDate', e.target.value);
        });

        // Time slot validation
        document.getElementById('timeSlot').addEventListener('change', (e) => {
            this.validateAppointmentField('timeSlot', e.target.value);
        });

        // Department validation
        document.getElementById('department').addEventListener('change', (e) => {
            this.validateAppointmentField('department', e.target.value);
        });

        // Problem description validation with character counter
        const problemDesc = document.getElementById('problemDescription');
        problemDesc.addEventListener('input', (e) => {
            this.updateCharCounter(e.target.value.length);
            this.validateAppointmentField('problemDescription', e.target.value);
        });
    }

    validateAppointmentField(fieldName, value) {
        const errorElement = document.getElementById(fieldName + 'Error');
        const inputElement = document.getElementById(fieldName) || 
                           document.querySelector(`input[name="${fieldName}"]:checked`);
        
        let isValid = true;
        let errorMessage = '';

        switch (fieldName) {
            case 'age':
                const age = parseInt(value);
                if (!value) {
                    errorMessage = 'Age is required';
                    isValid = false;
                } else if (isNaN(age) || age < 1 || age > 120) {
                    errorMessage = 'Age must be between 1 and 120';
                    isValid = false;
                }
                break;

            case 'gender':
                if (!value) {
                    errorMessage = 'Please select your gender';
                    isValid = false;
                }
                break;

            case 'emergencyContact':
                if (value && !/^\d{10}$/.test(value)) {
                    errorMessage = 'Emergency contact must be 10 digits';
                    isValid = false;
                }
                break;

            case 'appointmentDate':
                if (!value) {
                    errorMessage = 'Appointment date is required';
                    isValid = false;
                } else {
                    const selectedDate = new Date(value);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    if (selectedDate < today) {
                        errorMessage = 'Appointment date cannot be in the past';
                        isValid = false;
                    }
                }
                break;

            case 'timeSlot':
                if (!value) {
                    errorMessage = 'Please select a time slot';
                    isValid = false;
                }
                break;

            case 'department':
                if (!value) {
                    errorMessage = 'Please select a department';
                    isValid = false;
                }
                break;

            case 'problemDescription':
                if (!value.trim()) {
                    errorMessage = 'Problem description is required';
                    isValid = false;
                } else if (value.trim().length < 10) {
                    errorMessage = 'Problem description must be at least 10 characters';
                    isValid = false;
                }
                break;
        }

        if (errorElement) {
            errorElement.textContent = errorMessage;
        }

        if (inputElement && fieldName !== 'gender') {
            inputElement.classList.toggle('error', !isValid);
        }

        return isValid;
    }

    updateCharCounter(length) {
        document.getElementById('charCounter').textContent = `${length}/10 minimum`;
    }

    async handleAppointmentSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const appointmentData = {
            age: formData.get('age'),
            gender: formData.get('gender'),
            emergencyContact: formData.get('emergencyContact') || 'Not provided',
            medicalHistory: formData.get('medicalHistory') || 'None specified',
            appointmentDate: formData.get('appointmentDate'),
            timeSlot: formData.get('timeSlot'),
            department: formData.get('department'),
            problemDescription: formData.get('problemDescription')
        };

        // Validate required fields
        const requiredFields = ['age', 'gender', 'appointmentDate', 'timeSlot', 'department', 'problemDescription'];
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateAppointmentField(field, appointmentData[field])) {
                isValid = false;
            }
        });

        // Validate optional emergency contact if provided
        if (appointmentData.emergencyContact && appointmentData.emergencyContact !== 'Not provided') {
            if (!this.validateAppointmentField('emergencyContact', appointmentData.emergencyContact)) {
                isValid = false;
            }
        }

        if (!isValid) {
            this.showToast('Please correct the errors in the form', 'error');
            return;
        }

        this.setAppointmentLoadingState(true);

        try {
            // Simulate API call
            const result = await this.submitAppointment(appointmentData);
            
            // Store appointment data for success page
            const fullAppointmentData = {
                ...appointmentData,
                patientName: `${this.currentUser.firstName} ${this.currentUser.lastName}`,
                email: this.currentUser.email,
                appointmentId: result.appointmentId,
                bookedAt: new Date().toLocaleString()
            };
            
            localStorage.setItem('lastAppointment', JSON.stringify(fullAppointmentData));
            
            this.showToast('Appointment booked successfully!', 'success');
            
            setTimeout(() => {
                this.showPage('success');
            }, 1500);
            
        } catch (error) {
            this.showToast('Failed to book appointment. Please try again.', 'error');
        } finally {
            this.setAppointmentLoadingState(false);
        }
    }

    setAppointmentLoadingState(loading) {
        const submitBtn = document.getElementById('submitBtn');
        const btnText = submitBtn.querySelector('.btn-text');
        const loadingDiv = document.getElementById('appointmentLoading');

        submitBtn.disabled = loading;
        btnText.style.display = loading ? 'none' : 'block';
        loadingDiv.style.display = loading ? 'flex' : 'none';
    }

    // Success Page
    initializeSuccessPage() {
        document.getElementById('bookAnotherBtn').addEventListener('click', () => {
            // Reset form and go back to appointment page
            document.getElementById('appointmentForm').reset();
            this.updateCharCounter(0);
            this.showPage('appointment');
        });

        document.getElementById('downloadReceiptBtn').addEventListener('click', () => {
            this.downloadReceipt();
        });
    }

    showSuccessPage() {
        const appointmentData = JSON.parse(localStorage.getItem('lastAppointment'));
        if (!appointmentData) return;

        const detailsContainer = document.getElementById('appointmentDetails');
        detailsContainer.innerHTML = `
            <h3>Appointment Details</h3>
            <div class="detail-row">
                <span class="detail-label">Appointment ID:</span>
                <span class="detail-value">${appointmentData.appointmentId}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Patient Name:</span>
                <span class="detail-value">${appointmentData.patientName}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${appointmentData.email}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date & Time:</span>
                <span class="detail-value">${appointmentData.appointmentDate} at ${this.formatTime(appointmentData.timeSlot)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Department:</span>
                <span class="detail-value">${this.formatDepartment(appointmentData.department)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Booked At:</span>
                <span class="detail-value">${appointmentData.bookedAt}</span>
            </div>
        `;
    }

    downloadReceipt() {
        const appointmentData = JSON.parse(localStorage.getItem('lastAppointment'));
        if (!appointmentData) return;

        const receiptContent = `
HEALTHCARE PORTAL - APPOINTMENT RECEIPT
=====================================

Appointment ID: ${appointmentData.appointmentId}
Patient Name: ${appointmentData.patientName}
Email: ${appointmentData.email}
Age: ${appointmentData.age}
Gender: ${appointmentData.gender}

Appointment Details:
-------------------
Date: ${appointmentData.appointmentDate}
Time: ${this.formatTime(appointmentData.timeSlot)}
Department: ${this.formatDepartment(appointmentData.department)}

Medical Information:
------------------
Reason for Visit: ${appointmentData.problemDescription}
Medical History: ${appointmentData.medicalHistory}
Emergency Contact: ${appointmentData.emergencyContact}

Booking Information:
------------------
Booked At: ${appointmentData.bookedAt}

Thank you for choosing our healthcare services!
For any queries, please contact us at support@healthcare.com
        `;

        const blob = new Blob([receiptContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `appointment-receipt-${appointmentData.appointmentId}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        this.showToast('Receipt downloaded successfully!', 'success');
    }

    // Utility Methods
    setMinDates() {
        // Set minimum date for appointment booking
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        
        const appointmentDateInput = document.getElementById('appointmentDate');
        if (appointmentDateInput) {
            appointmentDateInput.setAttribute('min', minDate);
        }

        // Set maximum date for date of birth (today)
        const today = new Date().toISOString().split('T')[0];
        const dobInput = document.getElementById('dateOfBirth');
        if (dobInput) {
            dobInput.setAttribute('max', today);
        }
    }

    formatTime(time24) {
        const [hours, minutes] = time24.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour % 12 || 12;
        return `${displayHour}:${minutes} ${ampm}`;
    }

    formatDepartment(dept) {
        return dept.charAt(0).toUpperCase() + dept.slice(1).replace(/([A-Z])/g, ' $1');
    }

    showToast(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.className = `toast ${type}`;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Simulation Methods (Replace with real API calls)
    async simulateLogin(email, password) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success for demo (90% success rate)
                if (Math.random() < 0.9) {
                    resolve({ success: true });
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 2000);
        });
    }

    async simulateRegister(userData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success for demo (95% success rate)
                if (Math.random() < 0.95) {
                    resolve({ success: true, userId: 'user_' + Date.now() });
                } else {
                    reject(new Error('Registration failed'));
                }
            }, 2500);
        });
    }

    async submitAppointment(appointmentData) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate success for demo (90% success rate)
                if (Math.random() < 0.9) {
                    resolve({
                        success: true,
                        appointmentId: `APT${Date.now()}`,
                        message: 'Appointment booked successfully'
                    });
                } else {
                    reject(new Error('Failed to book appointment'));
                }
            }, 2000);
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new HealthCareApp();
    
    // Make sure success page shows data when navigated to
    const originalShowPage = app.showPage.bind(app);
    app.showPage = function(pageName) {
        originalShowPage(pageName);
        if (pageName === 'success') {
            this.showSuccessPage();
        }
    };
});