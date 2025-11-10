// =====================================================
// FAQ ACCORDION FUNCTIONALITY
// =====================================================

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq-item');

    if (faqItems.length === 0) return;

    faqItems.forEach((item, index) => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        // Add click event
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all FAQ items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const ans = faq.querySelector('.faq-answer');
                if (ans) {
                    ans.style.maxHeight = null;
                }
            });

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });

        // Open first FAQ by default
        if (index === 0) {
            setTimeout(() => {
                question.click();
            }, 300);
        }
    });

    // Search functionality for FAQs (bonus feature)
    createFAQSearch();
});

// ===== FAQ SEARCH FUNCTIONALITY =====
function createFAQSearch() {
    const faqContainer = document.querySelector('.faq-container');
    if (!faqContainer) return;

    // Create search box
    const searchWrapper = document.createElement('div');
    searchWrapper.className = 'faq-search-wrapper';
    searchWrapper.innerHTML = `
        <div class="faq-search">
            <i class="fas fa-search"></i>
            <input type="text" id="faqSearch" placeholder="Search FAQs..." />
            <button id="clearSearch" style="display: none;">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <p class="faq-results" id="faqResults"></p>
    `;

    faqContainer.parentElement.insertBefore(searchWrapper, faqContainer);

    const searchInput = document.getElementById('faqSearch');
    const clearBtn = document.getElementById('clearSearch');
    const resultsText = document.getElementById('faqResults');
    const faqItems = document.querySelectorAll('.faq-item');

    // Search functionality
    searchInput.addEventListener('input', debounce((e) => {
        const searchTerm = e.target.value.toLowerCase().trim();

        if (searchTerm.length === 0) {
            // Show all FAQs
            faqItems.forEach(item => {
                item.style.display = 'block';
            });
            clearBtn.style.display = 'none';
            resultsText.textContent = '';
            return;
        }

        clearBtn.style.display = 'block';
        let visibleCount = 0;

        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
            const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();

            if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                item.style.display = 'block';
                visibleCount++;
            } else {
                item.style.display = 'none';
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
            }
        });

        resultsText.textContent = `${visibleCount} result${visibleCount !== 1 ? 's' : ''} found`;
    }, 300));

    // Clear search
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
        searchInput.focus();
    });
}

// Debounce utility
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

// Add FAQ search styles
const faqSearchStyles = document.createElement('style');
faqSearchStyles.textContent = `
    .faq-search-wrapper {
        max-width: 900px;
        margin: 0 auto 2rem;
    }

    .faq-search {
        position: relative;
        margin-bottom: 1rem;
    }

    .faq-search i.fa-search {
        position: absolute;
        left: 1.25rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--text-light);
        font-size: 1.125rem;
    }

    .faq-search input {
        width: 100%;
        padding: 1rem 3.5rem 1rem 3.5rem;
        border: 2px solid var(--border-color);
        border-radius: var(--radius-lg);
        font-size: 1rem;
        transition: var(--transition);
    }

    .faq-search input:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .faq-search button {
        position: absolute;
        right: 1rem;
        top: 50%;
        transform: translateY(-50%);
        background: none;
        border: none;
        color: var(--text-light);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: var(--transition);
    }

    .faq-search button:hover {
        background: var(--light-bg);
        color: var(--danger-color);
    }

    .faq-results {
        text-align: center;
        color: var(--text-secondary);
        font-size: 0.9375rem;
        margin: 0;
    }
`;
document.head.appendChild(faqSearchStyles);
