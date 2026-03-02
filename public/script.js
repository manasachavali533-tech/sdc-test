// Default configuration
   /* const defaultConfig = {
      college_name: 'QIS College',
      tagline: 'Shaping Tomorrow\'s Leaders Today',
      welcome_title: 'Welcome to QIS College',
      background_color: '#f8fafc',
      primary_color: '#1e3a5f',
      text_color: '#1e293b',
      accent_color: '#f59e0b',
      secondary_color: '#2d5a87',
      font_family: 'Inter'
      
    };*/
    
    
    // Temporary user storage (in production, this would be handled by a server)
    let users = [];
    let currentUser = null;
    
    // Page navigation
    function showPage(pageId) {
      // Hide all pages
      document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
      });
      
      // Show selected page
      const targetPage = document.getElementById('page-' + pageId);
      if (targetPage) {
        targetPage.classList.add('active');
      }
      
      // Update nav links
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
          link.classList.add('active');
        }
      });
      
      // Close mobile menu
      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu.classList.contains('open')) {
        mobileMenu.classList.remove('open');
      }
      
      // Scroll to top
      document.getElementById('app').scrollTo(0, 0);
    }
    
    // Mobile menu toggle
    function toggleMobileMenu() {
      const mobileMenu = document.getElementById('mobile-menu');
      mobileMenu.classList.toggle('open');
    }
    
    // Sign Up Handler
    function handleSignUp(event) {
      event.preventDefault();
      
      const name = document.getElementById('signup-name').value;
      const email = document.getElementById('signup-email').value;
      const password = document.getElementById('signup-password').value;
      const confirm = document.getElementById('signup-confirm').value;
      const errorDiv = document.getElementById('signup-error');
      const successDiv = document.getElementById('signup-success');
      
      errorDiv.classList.add('hidden');
      successDiv.classList.add('hidden');
      
      if (password !== confirm) {
        errorDiv.textContent = 'Passwords do not match!';
        errorDiv.classList.remove('hidden');
        return;
      }
      
      // Check if user exists
      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        errorDiv.textContent = 'An account with this email already exists!';
        errorDiv.classList.remove('hidden');
        return;
      }
      
      // Create new user
      users.push({ name, email, password });
      
      successDiv.textContent = 'Account created successfully! Redirecting to sign in...';
      successDiv.classList.remove('hidden');
      
      // Clear form
      event.target.reset();
      
      setTimeout(() => {
        showPage('signin');
        successDiv.classList.add('hidden');
      }, 2000);
    }
    
    // Sign In Handler
    function handleSignIn(event) {
      event.preventDefault();
      
      const email = document.getElementById('signin-email').value;
      const password = document.getElementById('signin-password').value;
      const errorDiv = document.getElementById('signin-error');
      const successDiv = document.getElementById('signin-success');
      
      errorDiv.classList.add('hidden');
      successDiv.classList.add('hidden');
      
      // Find user
      const user = users.find(u => u.email === email && u.password === password);
      
      if (!user) {
        errorDiv.textContent = 'Invalid email or password!';
        errorDiv.classList.remove('hidden');
        return;
      }
      
      currentUser = user;
      successDiv.textContent = `Welcome back, ${user.name}!`;
      successDiv.classList.remove('hidden');
      
      // Update UI for logged in state
      updateAuthUI();
      
      setTimeout(() => {
        showPage('home');
        successDiv.classList.add('hidden');
      }, 1500);
    }
    
    // Logout Handler
    function logout() {
      currentUser = null;
      updateAuthUI();
      showPage('home');
    }
    
    // Update Auth UI
    function updateAuthUI() {
      const signinBtn = document.getElementById('signin-btn');
      const signupBtn = document.getElementById('signup-btn');
      const logoutBtn = document.getElementById('logout-btn');
      
      if (currentUser) {
        signinBtn.classList.add('hidden');
        signupBtn.classList.add('hidden');
        logoutBtn.classList.remove('hidden');
        logoutBtn.textContent = `Logout (${currentUser.name})`;
      } else {
        signinBtn.classList.remove('hidden');
        signupBtn.classList.remove('hidden');
        logoutBtn.classList.add('hidden');
      }
    }
    
    // Contact Form Handler
    function handleContactForm(event) {
      event.preventDefault();
      const successDiv = document.getElementById('contact-success');
      successDiv.classList.remove('hidden');
      event.target.reset();
      setTimeout(() => {
        successDiv.classList.add('hidden');
      }, 3000);
    }
    
    // Element SDK Integration
    async function onConfigChange(config) {
      const collegeName = config.college_name || defaultConfig.college_name;
      const tagline = config.tagline || defaultConfig.tagline;
      const welcomeTitle = config.welcome_title || defaultConfig.welcome_title;
      const bgColor = config.background_color || defaultConfig.background_color;
      const primaryColor = config.primary_color || defaultConfig.primary_color;
      const textColor = config.text_color || defaultConfig.text_color;
      const accentColor = config.accent_color || defaultConfig.accent_color;
      const secondaryColor = config.secondary_color || defaultConfig.secondary_color;
      const fontFamily = config.font_family || defaultConfig.font_family;
      
      // Update text content
      const navCollegeName = document.getElementById('nav-college-name');
      if (navCollegeName) navCollegeName.textContent = collegeName;
      
      const heroTitle = document.getElementById('hero-title');
      if (heroTitle) heroTitle.textContent = collegeName + ' of Engineering';
      
      const heroTagline = document.getElementById('hero-tagline');
      if (heroTagline) heroTagline.textContent = tagline;
      
      const welcomeTitleEl = document.getElementById('welcome-title');
      if (welcomeTitleEl) welcomeTitleEl.textContent = welcomeTitle;
      
      // Update colors
      document.body.style.backgroundColor = bgColor;
      document.body.style.color = textColor;
      document.body.style.fontFamily = `${fontFamily}, Inter, sans-serif`;
    }
    
    // Initialize Element SDK
    if (window.elementSdk) {
      window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities: (config) => ({
          recolorables: [
            {
              get: () => config.background_color || defaultConfig.background_color,
              set: (value) => window.elementSdk.setConfig({ background_color: value })
            },
            {
              get: () => config.primary_color || defaultConfig.primary_color,
              set: (value) => window.elementSdk.setConfig({ primary_color: value })
            },
            {
              get: () => config.text_color || defaultConfig.text_color,
              set: (value) => window.elementSdk.setConfig({ text_color: value })
            },
            {
              get: () => config.accent_color || defaultConfig.accent_color,
              set: (value) => window.elementSdk.setConfig({ accent_color: value })
            },
            {
              get: () => config.secondary_color || defaultConfig.secondary_color,
              set: (value) => window.elementSdk.setConfig({ secondary_color: value })
            }
          ],
          borderables: [],
          fontEditable: {
            get: () => config.font_family || defaultConfig.font_family,
            set: (value) => window.elementSdk.setConfig({ font_family: value })
          },
          fontSizeable: undefined
        }),
        mapToEditPanelValues: (config) => new Map([
          ['college_name', config.college_name || defaultConfig.college_name],
          ['tagline', config.tagline || defaultConfig.tagline],
          ['welcome_title', config.welcome_title || defaultConfig.welcome_title]
        ])
      });
    }
    
  // Initialize on load
  onConfigChange(defaultConfig);
  
