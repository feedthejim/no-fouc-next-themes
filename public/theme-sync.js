(function() {
  function getCookie(name) {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
  }

  function applyTheme(theme) {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    
    // Remove both classes first
    root.classList.remove('dark', 'light');
    
    // Add the appropriate class
    root.classList.add(theme);
    root.setAttribute('data-theme', theme);
    
    // Debug log
    console.log('Theme applied:', theme, 'Classes:', root.className);
  }

  // Get theme from cookie or default to system preference
  const savedTheme = getCookie('theme');
  let theme = savedTheme;
  
  if (!theme) {
    // Check system preference if no cookie exists
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      theme = 'dark';
    } else {
      theme = 'light';
    }
  }
  
  console.log('Initial theme:', theme, 'From cookie:', savedTheme);
  
  // Apply theme immediately to prevent FOUC
  applyTheme(theme);
})();