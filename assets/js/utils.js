// ===== UTILITY FUNCTIONS =====

// Local Storage Management
class StorageManager {
    constructor() {
        this.storageKey = 'truthguard_analyses';
    }

    saveAnalysis(data) {
        const analyses = this.getAnalyses();
        const analysis = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            title: data.title,
            score: data.score,
            verdict: data.verdict,
            content: data.content.substring(0, 200) + '...'
        };

        analyses.unshift(analysis);

        // Keep only last 10 analyses
        if (analyses.length > 10) {
            analyses.pop();
        }

        localStorage.setItem(this.storageKey, JSON.stringify(analyses));
        return analysis;
    }

    getAnalyses() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : [];
    }

    clearAnalyses() {
        localStorage.removeItem(this.storageKey);
    }

    getAnalysisById(id) {
        const analyses = this.getAnalyses();
        return analyses.find(a => a.id === id);
    }
}

// Export for use in other files
const storage = new StorageManager();



// ===== PDF EXPORT (Advanced) =====
function exportToPDF() {
    alert('PDF export feature coming soon! Use the download report option to save as text file.');
}

// ===== PRINT REPORT =====
function printReport() {
    window.print();
}

// ===== FORMAT DATE =====
function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('en-US', options);
}

// ===== TRUNCATE TEXT =====
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
}

// ===== VALIDATE URL =====
function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// ===== SANITIZE INPUT =====
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.textContent;
}

// ===== COPY TO CLIPBOARD =====
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Copied to clipboard!', 'success');
        }).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopyTextToClipboard(text);
        });
    } else {
        fallbackCopyTextToClipboard(text);
    }
}

// Fallback function for older browsers
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    
    // Avoid scrolling to bottom
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification('Copied to clipboard!', 'success');
        } else {
            showNotification('Failed to copy', 'error');
        }
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
        showNotification('Failed to copy', 'error');
    }
    
    document.body.removeChild(textArea);
}

// ===== SHOW NOTIFICATION =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification styles
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: -300px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 10000;
        transition: right 0.3s ease;
        min-width: 250px;
    }

    .notification.show {
        right: 20px;
    }

    .notification-success {
        border-left: 4px solid #10b981;
    }

    .notification-success i {
        color: #10b981;
    }

    .notification-error {
        border-left: 4px solid #ef4444;
    }

    .notification-error i {
        color: #ef4444;
    }

    .notification-info {
        border-left: 4px solid #667eea;
    }

    .notification-info i {
        color: #667eea;
    }

    .notification i {
        font-size: 1.25rem;
    }

    .notification span {
        color: #1e293b;
        font-weight: 500;
    }
`;
document.head.appendChild(notificationStyle);

// ===== DEBOUNCE FUNCTION =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== THROTTLE FUNCTION =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

