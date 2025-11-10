// ===== MAIN APPLICATION ENTRY POINT =====

(function() {
    'use strict';

    // Initialize application
    const app = {
        init() {
            this.setupServiceWorker();
            this.checkBrowserSupport();
            this.initializeComponents();
            this.setupEventListeners();
        },

        setupServiceWorker() {
            // Service Worker for offline functionality (future enhancement)
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    // navigator.serviceWorker.register('/sw.js')
                    //     .then(reg => console.log('Service Worker registered'))
                    //     .catch(err => console.log('Service Worker registration failed'));
                });
            }
        },

        checkBrowserSupport() {
            // Check for required browser features
            const features = {
                localStorage: typeof(Storage) !== 'undefined',
                fetch: typeof(fetch) !== 'undefined',
                promises: typeof(Promise) !== 'undefined'
            };

            const unsupported = Object.keys(features).filter(key => !features[key]);

            if (unsupported.length > 0) {
                console.warn('Unsupported features:', unsupported);
                this.showCompatibilityWarning();
            }
        },

        showCompatibilityWarning() {
            const warning = document.createElement('div');
            warning.className = 'compatibility-warning';
            warning.innerHTML = `
                <div class="warning-content">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Your browser may not support all features. Please update to the latest version for the best experience.</p>
                    <button onclick="this.parentElement.parentElement.remove()">Dismiss</button>
                </div>
            `;
            document.body.prepend(warning);
        },

        initializeComponents() {
            // Initialize any global components
            console.log('TruthGuard initialized successfully');
        },

        setupEventListeners() {
            // Global event listeners
            document.addEventListener('keydown', (e) => {
                // Escape key closes modals
                if (e.key === 'Escape') {
                    document.querySelectorAll('.modal, .history-modal').forEach(modal => {
                        modal.remove();
                    });
                }
            });
        }
    };

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => app.init());
    } else {
        app.init();
    }

    // Expose app to window for debugging
    window.TruthGuardApp = app;
})();
