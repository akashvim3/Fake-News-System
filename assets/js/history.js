// ===== ANALYSIS HISTORY =====

class AnalysisHistory {
    constructor() {
        this.storage = new StorageManager();
        this.historyContainer = document.getElementById('historyContainer');
        this.init();
    }

    init() {
        if (this.historyContainer) {
            this.renderHistory();
        }

        // Add history button to detection page
        this.addHistoryButton();
    }

    addHistoryButton() {
        const detectionHeader = document.querySelector('.detection-header');
        if (detectionHeader) {
            const historyBtn = document.createElement('button');
            historyBtn.className = 'btn btn-secondary';
            historyBtn.innerHTML = '<i class="fas fa-history"></i> View History';
            historyBtn.onclick = () => this.showHistoryModal();
            detectionHeader.appendChild(historyBtn);
        }
    }

    showHistoryModal() {
        const modal = document.createElement('div');
        modal.className = 'history-modal';
        modal.innerHTML = `
            <div class="history-modal-content">
                <div class="history-modal-header">
                    <h2>Analysis History</h2>
                    <button class="close-modal" onclick="this.closest('.history-modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="history-modal-body" id="modalHistoryContent">
                    ${this.generateHistoryHTML()}
                </div>
                <div class="history-modal-footer">
                    <button class="btn btn-secondary" onclick="storage.clearAnalyses(); this.closest('.history-modal').remove(); showNotification('History cleared', 'success');">
                        <i class="fas fa-trash"></i> Clear History
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 10);
    }

    generateHistoryHTML() {
        const analyses = this.storage.getAnalyses();

        if (analyses.length === 0) {
            return '<p class="empty-history">No analysis history yet. Start analyzing news articles!</p>';
        }

        return analyses.map(analysis => `
            <div class="history-item">
                <div class="history-item-header">
                    <h3>${truncateText(analysis.title, 60)}</h3>
                    <span class="history-score ${this.getScoreClass(analysis.score)}">${analysis.score}/100</span>
                </div>
                <p class="history-content">${analysis.content}</p>
                <div class="history-meta">
                    <span><i class="fas fa-clock"></i> ${formatDate(analysis.timestamp)}</span>
                    <span class="history-verdict">${analysis.verdict}</span>
                </div>
            </div>
        `).join('');
    }

    getScoreClass(score) {
        if (score >= 70) return 'score-high';
        if (score >= 40) return 'score-medium';
        return 'score-low';
    }

    renderHistory() {
        if (this.historyContainer) {
            this.historyContainer.innerHTML = this.generateHistoryHTML();
        }
    }
}

// Add history modal styles
const historyStyle = document.createElement('style');
historyStyle.textContent = `
    .history-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease;
    }

    .history-modal.show {
        opacity: 1;
    }

    .history-modal-content {
        background: white;
        border-radius: 16px;
        max-width: 800px;
        width: 90%;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    }

    .history-modal-header {
        padding: 1.5rem 2rem;
        border-bottom: 2px solid var(--border-color);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .history-modal-header h2 {
        margin: 0;
        color: var(--text-primary);
    }

    .close-modal {
        background: none;
        border: none;
        font-size: 1.5rem;
        color: var(--text-secondary);
        cursor: pointer;
        transition: var(--transition);
        padding: 0.5rem;
    }

    .close-modal:hover {
        color: var(--danger-color);
    }

    .history-modal-body {
        padding: 2rem;
        overflow-y: auto;
        flex: 1;
    }

    .history-modal-footer {
        padding: 1.5rem 2rem;
        border-top: 2px solid var(--border-color);
        display: flex;
        justify-content: flex-end;
    }

    .history-item {
        background: var(--light-bg);
        padding: 1.5rem;
        border-radius: 12px;
        margin-bottom: 1rem;
        border-left: 4px solid var(--primary-color);
        transition: var(--transition);
    }

    .history-item:hover {
        transform: translateX(5px);
        box-shadow: var(--shadow-md);
    }

    .history-item-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 1rem;
        gap: 1rem;
    }

    .history-item-header h3 {
        margin: 0;
        color: var(--text-primary);
        font-size: 1.125rem;
    }

    .history-score {
        padding: 0.25rem 0.75rem;
        border-radius: 20px;
        font-weight: 600;
        font-size: 0.875rem;
        white-space: nowrap;
    }

    .score-high {
        background: rgba(16, 185, 129, 0.1);
        color: var(--success-color);
    }

    .score-medium {
        background: rgba(245, 158, 11, 0.1);
        color: var(--warning-color);
    }

    .score-low {
        background: rgba(239, 68, 68, 0.1);
        color: var(--danger-color);
    }

    .history-content {
        color: var(--text-secondary);
        line-height: 1.6;
        margin-bottom: 1rem;
        font-size: 0.9375rem;
    }

    .history-meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.875rem;
        color: var(--text-light);
    }

    .history-verdict {
        font-weight: 600;
        color: var(--text-secondary);
    }

    .empty-history {
        text-align: center;
        color: var(--text-secondary);
        padding: 3rem;
        font-size: 1.125rem;
    }
`;
document.head.appendChild(historyStyle);

// Initialize history on page load
window.addEventListener('DOMContentLoaded', () => {
    new AnalysisHistory();
});
