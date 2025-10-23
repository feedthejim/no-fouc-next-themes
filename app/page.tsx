import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div 
      className="min-h-screen flex items-center justify-center p-8 transition-all duration-300"
      style={{
        background: `linear-gradient(to bottom right, var(--bg-gradient-from), var(--bg-gradient-to))`
      }}
    >
      <div className="max-w-2xl w-full text-center">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Theme Toggler
          </h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>
            FOUC-Free Theme Switching Demo
          </p>
        </div>

        {/* Central Toggle Area */}
        <div 
          className="rounded-3xl p-12 mb-12 transition-all duration-300"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            border: `1px solid var(--border-color)`,
            boxShadow: `0 25px 50px -12px var(--shadow-color)`
          }}
        >
          <div className="mb-8">
            <div 
              className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 transition-all duration-500"
              style={{ background: 'var(--button-primary-bg)' }}
            >
              <svg className="w-10 h-10" style={{ color: 'var(--button-primary-text)' }} fill="currentColor" viewBox="0 0 20 20">
                <path className="dark:hidden" d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                <path className="hidden dark:block" fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              <span className="dark:hidden">Light Mode Active</span>
              <span className="hidden dark:block">Dark Mode Active</span>
            </h2>
            <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
              Click the button below to toggle between themes
            </p>
          </div>
          
          <ThemeToggle />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div 
            className="p-6 rounded-xl transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: `1px solid var(--border-color)`,
              boxShadow: `0 10px 25px -3px var(--shadow-color)`
            }}
          >
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: 'var(--success-color)', opacity: 0.1 }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--success-color)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>No FOUC</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Sync script prevents flash of unstyled content</p>
          </div>

          <div 
            className="p-6 rounded-xl transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: `1px solid var(--border-color)`,
              boxShadow: `0 10px 25px -3px var(--shadow-color)`
            }}
          >
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: 'var(--accent-color)', opacity: 0.1 }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--accent-color)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Cookie Persistence</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Theme preference saved across sessions</p>
          </div>

          <div 
            className="p-6 rounded-xl transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: `1px solid var(--border-color)`,
              boxShadow: `0 10px 25px -3px var(--shadow-color)`
            }}
          >
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: '#8b5cf6', opacity: 0.1 }}
            >
              <svg className="w-6 h-6" style={{ color: '#8b5cf6' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>System Detection</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Respects user's system preference by default</p>
          </div>

          <div 
            className="p-6 rounded-xl transition-all duration-300"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: `1px solid var(--border-color)`,
              boxShadow: `0 10px 25px -3px var(--shadow-color)`
            }}
          >
            <div 
              className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
              style={{ backgroundColor: 'var(--warning-color)', opacity: 0.1 }}
            >
              <svg className="w-6 h-6" style={{ color: 'var(--warning-color)' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Static Compatible</h3>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Works with static generation and SSR</p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
            Built with Next.js, CSS Custom Properties, and careful attention to user experience
          </p>
        </div>
      </div>
    </div>
  );
}
