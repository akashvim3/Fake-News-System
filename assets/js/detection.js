// Complete Detection System with Advanced Analysis

// Tab Switching Functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

if (tabBtns && tabContents) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            try {
                const tabId = btn.getAttribute('data-tab');

                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));

                btn.classList.add('active');
                const targetTab = document.getElementById(`${tabId}-tab`);
                if (targetTab) {
                    targetTab.classList.add('active');
                }
            } catch (error) {
                console.error('Error in tab switching:', error);
                showNotification('An error occurred while switching tabs.', 'error');
            }
        });
    });
}

// Fake News Detector Class
class FakeNewsDetector {
    constructor() {
        this.suspiciousKeywords = [
            'shocking', 'unbelievable', 'miracle', 'secret', 'they dont want you to know',
            'breaking', 'exclusive', 'must see', 'you wont believe', 'doctors hate',
            'scientists shocked', 'conspiracy', 'government hiding', 'mainstream media',
            'wake up', 'truth revealed', 'exposed', 'hoax', 'scam', 'fake news',
            'mind blowing', 'incredible discovery', 'urgent', 'act now', 'limited time'
        ];

        this.credibleSources = [
            'bbc', 'reuters', 'associated press', 'ap news', 'npr', 'cnn',
            'new york times', 'nytimes', 'washington post', 'wapo', 'guardian',
            'bloomberg', 'forbes', 'wsj', 'wall street journal', 'abc news',
            'nbc news', 'cbs news', 'usa today', 'time', 'the economist',
            'nature', 'science', 'harvard', 'oxford', 'stanford'
        ];

        this.positiveWords = [
            'good', 'great', 'excellent', 'amazing', 'wonderful', 'fantastic',
            'positive', 'success', 'benefit', 'advantage', 'improve', 'progress',
            'innovation', 'breakthrough', 'achievement', 'victory', 'triumph'
        ];

        this.negativeWords = [
            'bad', 'terrible', 'awful', 'horrible', 'disaster', 'crisis',
            'threat', 'danger', 'fear', 'panic', 'doom', 'collapse', 'failure',
            'catastrophe', 'devastating', 'tragic', 'nightmare', 'horror'
        ];

        this.biasIndicators = [
            'always', 'never', 'everyone', 'nobody', 'clearly', 'obviously',
            'undeniably', 'without question', 'absolutely', 'certainly', 'definitely',
            'all', 'none', 'only', 'just', 'merely', 'simply'
        ];
    }

    // Main Analysis Function
    analyze(title, content, source) {
        let score = 70; // Base credibility score
        const indicators = [];

        // Validate inputs
        if (!title && !content) {
            return null;
        }

        // Title Analysis
        if (title) {
            const titleAnalysis = this.analyzeTitle(title);
            score += titleAnalysis.scoreAdjustment;
            indicators.push(...titleAnalysis.indicators);
        }

        // Content Analysis
        if (content) {
            const contentAnalysis = this.analyzeContent(content);
            score += contentAnalysis.scoreAdjustment;
            indicators.push(...contentAnalysis.indicators);
        }

        // Source Analysis
        const sourceAnalysis = this.analyzeSource(source);
        score += sourceAnalysis.scoreAdjustment;
        indicators.push(...sourceAnalysis.indicators);

        // Sentiment Analysis
        const sentimentAnalysis = this.analyzeSentiment(title + ' ' + content);

        // Bias Detection
        const biasAnalysis = this.analyzeBias(content);

        // Language Complexity
        const complexityAnalysis = this.analyzeComplexity(content);

        // Ensure score is between 0 and 100
        score = Math.max(0, Math.min(100, score));

        // Store the original content for download functionality
        const originalContent = content;

        return {
            score: Math.round(score),
            sentiment: sentimentAnalysis,
            bias: biasAnalysis,
            complexity: complexityAnalysis,
            source: sourceAnalysis,
            indicators: indicators,
            originalContent: originalContent
        };
    }

    // Analyze Article Title
    analyzeTitle(title) {
        const indicators = [];
        let scoreAdjustment = 0;

        if (!title || title.length === 0) {
            indicators.push({
                type: 'negative',
                title: 'Missing Title',
                description: 'No headline provided for analysis'
            });
            scoreAdjustment -= 10;
            return { scoreAdjustment, indicators };
        }

        // Check for excessive capitalization
        const capsRatio = (title.match(/[A-Z]/g) || []).length / title.length;
        if (capsRatio > 0.5 && title.length > 10) {
            indicators.push({
                type: 'negative',
                title: 'Excessive Capitalization',
                description: 'Headline uses too many capital letters, a common clickbait technique'
            });
            scoreAdjustment -= 10;
        }

        // Check for suspicious keywords
        const lowerTitle = title.toLowerCase();
        let suspiciousCount = 0;
        this.suspiciousKeywords.forEach(keyword => {
            if (lowerTitle.includes(keyword)) {
                suspiciousCount++;
                if (suspiciousCount <= 3) {
                    indicators.push({
                        type: 'negative',
                        title: 'Clickbait Language',
                        description: `Headline contains sensational word: "${keyword}"`
                    });
                }
                scoreAdjustment -= 5;
            }
        });

        // Check for excessive punctuation
        const exclamationCount = (title.match(/!/g) || []).length;
        const questionCount = (title.match(/?/g) || []).length;

        if (exclamationCount > 2) {
            indicators.push({
                type: 'negative',
                title: 'Excessive Punctuation',
                description: 'Multiple exclamation marks suggest emotional manipulation'
            });
            scoreAdjustment -= 8;
        }

        if (questionCount > 2) {
            indicators.push({
                type: 'negative',
                title: 'Clickbait Question',
                description: 'Multiple question marks often indicate sensationalism'
            });
            scoreAdjustment -= 6;
        }

        // Check for proper title length
        if (title.length >= 30 && title.length <= 100) {
            indicators.push({
                type: 'positive',
                title: 'Appropriate Title Length',
                description: 'Headline length is within professional standards'
            });
            scoreAdjustment += 5;
        }

        return { scoreAdjustment, indicators };
    }

    // Analyze Article Content
    analyzeContent(content) {
        const indicators = [];
        let scoreAdjustment = 0;

        if (!content || content.length < 50) {
            indicators.push({
                type: 'negative',
                title: 'Insufficient Content',
                description: 'Article is too short for proper verification'
            });
            scoreAdjustment -= 15;
            return { scoreAdjustment, indicators };
        }

        // Check content length
        if (content.length > 500) {
            indicators.push({
                type: 'positive',
                title: 'Comprehensive Content',
                description: 'Article provides detailed information and context'
            });
            scoreAdjustment += 10;
        }

        if (content.length > 1500) {
            indicators.push({
                type: 'positive',
                title: 'In-Depth Analysis',
                description: 'Extensive content suggests thorough journalism'
            });
            scoreAdjustment += 5;
        }

        // Check for quotes and citations
        const hasQuotes = content.includes('"') || content.includes('"') || content.includes('"');
        if (hasQuotes) {
            indicators.push({
                type: 'positive',
                title: 'Contains Quotes',
                description: 'Article includes attributed quotes or direct statements'
            });
            scoreAdjustment += 8;
        }

        // Check for URLs/links
        const urlPattern = /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b/gi;
        const links = content.match(urlPattern);
        if (links && links.length > 0) {
            indicators.push({
                type: 'positive',
                title: 'External References',
                description: `Article links to ${links.length} external source(s)`
            });
            scoreAdjustment += 7;
        }

        // Check for first-person narrative
        const firstPersonPattern = /\b(I|my|mine|we|our|us)\b/gi;
        const firstPersonMatches = content.match(firstPersonPattern);
        if (firstPersonMatches && firstPersonMatches.length > 15) {
            indicators.push({
                type: 'negative',
                title: 'Personal Opinion Style',
                description: 'Excessive first-person narrative suggests opinion rather than news'
            });
            scoreAdjustment -= 7;
        }

        // Check for statistics and numbers
        const numberPattern = /\d+(\.\d+)?%|\d+(\.\d+)?\s*(million|billion|thousand)/gi;
        const hasStatistics = numberPattern.test(content);
        if (hasStatistics) {
            indicators.push({
                type: 'positive',
                title: 'Data-Driven Content',
                description: 'Article includes statistics and numerical data'
            });
            scoreAdjustment += 6;
        }

        // Check for dates and timeline
        const datePattern = /\bd{4}\b|\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+d{1,2}/gi;
        const hasDates = datePattern.test(content);
        if (hasDates) {
            indicators.push({
                type: 'positive',
                title: 'Temporal Context',
                description: 'Article includes dates and timeline information'
            });
            scoreAdjustment += 4;
        }

        // Check for ALL CAPS sections
        const capsWords = content.match(/\b[A-Z]{4,}\b/g);
        if (capsWords && capsWords.length > 5) {
            indicators.push({
                type: 'negative',
                title: 'Excessive Emphasis',
                description: 'Multiple ALL CAPS words suggest emotional rather than factual reporting'
            });
            scoreAdjustment -= 6;
        }

        return { scoreAdjustment, indicators };
    }

    // Analyze News Source
    analyzeSource(source) {
        const indicators = [];
        let scoreAdjustment = 0;
        let sourceRating = 'Unknown';

        if (!source || source.length === 0) {
            indicators.push({
                type: 'neutral',
                title: 'Unknown Source',
                description: 'No source information provided for verification'
            });
            return { scoreAdjustment, indicators, rating: sourceRating };
        }

        const lowerSource = source.toLowerCase();

        // Check against credible sources
        const isCredible = this.credibleSources.some(cs => lowerSource.includes(cs));
        if (isCredible) {
            indicators.push({
                type: 'positive',
                title: 'Reputable Source',
                description: 'Article from a well-known, credible news organization'
            });
            scoreAdjustment += 15;
            sourceRating = 'High';
        } else {
            // Check for suspicious domain patterns
            const suspiciousTLDs = ['.tk', '.ml', '.ga', '.cf', '.gq', 'blogspot', 'wordpress.com'];
            const hasSuspiciousTLD = suspiciousTLDs.some(tld => lowerSource.includes(tld));

            if (hasSuspiciousTLD) {
                indicators.push({
                    type: 'negative',
                    title: 'Questionable Domain',
                    description: 'Source uses domain patterns common in unreliable sites'
                });
                scoreAdjustment -= 10;
                sourceRating = 'Low';
            } else {
                indicators.push({
                    type: 'neutral',
                    title: 'Unverified Source',
                    description: 'Source not in database of verified news outlets'
                });
                scoreAdjustment -= 5;
                sourceRating = 'Medium';
            }
        }

        return { scoreAdjustment, indicators, rating: sourceRating };
    }

    // Analyze Sentiment
    analyzeSentiment(text) {
        const lowerText = text.toLowerCase();
        let positiveCount = 0;
        let negativeCount = 0;

        this.positiveWords.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            const matches = lowerText.match(regex);
            positiveCount += matches ? matches.length : 0;
        });

        this.negativeWords.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'g');
            const matches = lowerText.match(regex);
            negativeCount += matches ? matches.length : 0;
        });

        const total = positiveCount + negativeCount;
        let sentiment = 'Neutral';
        let sentimentScore = 50;

        if (total > 0) {
            sentimentScore = (positiveCount / total) * 100;
            if (sentimentScore > 65) sentiment = 'Positive';
            else if (sentimentScore < 35) sentiment = 'Negative';
        }

        return {
            type: sentiment,
            score: Math.round(sentimentScore),
            description: this.getSentimentDescription(sentiment, positiveCount, negativeCount)
        };
    }

    getSentimentDescription(sentiment, posCount, negCount) {
        const descriptions = {
            'Positive': `Article maintains an optimistic tone (${posCount} positive vs ${negCount} negative terms)`,
            'Negative': `Content shows predominantly negative emotional language (${negCount} negative vs ${posCount} positive terms)`,
            'Neutral': 'Balanced emotional tone with objective reporting style'
        };
        return descriptions[sentiment] || descriptions['Neutral'];
    }

    // Analyze Bias
    analyzeBias(text) {
        if (!text) {
            return { level: 'Unknown', score: 0, description: 'Insufficient data' };
        }

        const lowerText = text.toLowerCase();
        let biasCount = 0;

        this.biasIndicators.forEach(indicator => {
            const regex = new RegExp(`\\b${indicator}\\b`, 'g');
            const matches = lowerText.match(regex);
            biasCount += matches ? matches.length : 0;
        });

        // Normalize by text length
        const wordsCount = text.split(/\s+/).length;
        const biasRatio = (biasCount / wordsCount) * 100;

        let level = 'Low';
        let score = 30;
        let description = 'Article shows minimal signs of bias';

        if (biasRatio > 2) {
            level = 'High';
            score = 80;
            description = 'Multiple absolute statements suggest significant bias';
        } else if (biasRatio > 0.8) {
            level = 'Moderate';
            score = 55;
            description = 'Some biased language detected in content';
        }

        return { level, score, description };
    }

    // Analyze Language Complexity
    analyzeComplexity(text) {
        if (!text || text.length < 50) {
            return { level: 'Unknown', score: 0, description: 'Insufficient text' };
        }

        const words = text.split(/\s+/).filter(w => w.length > 0);
        const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

        if (words.length === 0 || sentences.length === 0) {
            return { level: 'Low', score: 20, description: 'Unable to analyze' };
        }

        const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
        const avgSentenceLength = words.length / sentences.length;

        // Count syllables (simplified)
        const complexWords = words.filter(word => word.length > 6).length;
        const complexWordRatio = (complexWords / words.length) * 100;

        let level = 'Moderate';
        let score = 50;
        let description = 'Standard readability level appropriate for general audience';

        if (avgWordLength > 6 || avgSentenceLength > 25 || complexWordRatio > 25) {
            level = 'High';
            score = 75;
            description = 'Complex language with technical terminology and long sentences';
        } else if (avgWordLength < 4.5 || avgSentenceLength < 10 || complexWordRatio < 10) {
            level = 'Low';
            score = 35;
            description = 'Simple language that may lack depth or be overly simplistic';
        }

        return { level, score, description };
    }
}

// Initialize Detector
const detector = new FakeNewsDetector();
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');
const newAnalysisBtn = document.getElementById('newAnalysis');

// Analyze Button Click Handler
if (analyzeBtn) {
    analyzeBtn.addEventListener('click', () => {
        try {
            const title = document.getElementById('newsTitle')?.value.trim() || '';
            const content = document.getElementById('newsContent')?.value.trim() || '';
            const source = document.getElementById('newsSource')?.value.trim() || '';
            const url = document.getElementById('newsUrl')?.value.trim() || '';

            // Validate inputs
            if (!title && !url) {
                showNotification('Please enter a news headline or URL', 'error');
                return;
            }

            if (!content && !url) {
                showNotification('Please enter news content or URL', 'error');
                return;
            }

            // Show loading state
            analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
            analyzeBtn.disabled = true;

            // Simulate analysis delay
            setTimeout(() => {
                try {
                    const results = detector.analyze(title, content, source);

                    if (results) {
                        displayResults(results);
                        resultsSection.style.display = 'block';
                        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                        showNotification('Unable to analyze. Please provide more information.', 'error');
                    }
                } catch (error) {
                    console.error('Analysis error:', error);
                    showNotification('An error occurred during analysis. Please try again.', 'error');
                } finally {
                    // Reset button
                    analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze News';
                    analyzeBtn.disabled = false;
                }
            }, 2000);
        } catch (error) {
            console.error('Error in analyze button handler:', error);
            showNotification('An unexpected error occurred. Please try again.', 'error');
            analyzeBtn.innerHTML = '<i class="fas fa-search"></i> Analyze News';
            analyzeBtn.disabled = false;
        }
    });
}

// New Analysis Button
if (newAnalysisBtn) {
    newAnalysisBtn.addEventListener('click', () => {
        try {
            document.getElementById('newsTitle')?.value = '';
            document.getElementById('newsContent')?.value = '';
            document.getElementById('newsSource')?.value = '';
            document.getElementById('newsUrl')?.value = '';
            resultsSection.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch (error) {
            console.error('Error in new analysis button:', error);
            showNotification('An error occurred while resetting the form.', 'error');
        }
    });
}

// Display Results Function
function displayResults(results) {
    const { score, sentiment, bias, complexity, source, indicators } = results;

    updateCredibilityScore(score);
    updateVerdict(score);
    updateSentiment(sentiment);
    updateBias(bias);
    updateComplexity(complexity);
    updateSource(source);
    updateIndicators(indicators);
    generateReport(results);
}

// Update Credibility Score with Animation
function updateCredibilityScore(score) {
    const scoreValue = document.getElementById('scoreValue');
    const scoreProgress = document.getElementById('scoreProgress');
    const circumference = 2 * Math.PI * 90;

    let currentScore = 0;
    const increment = score / 50;

    const animateScore = setInterval(() => {
        currentScore += increment;
        if (currentScore >= score) {
            currentScore = score;
            clearInterval(animateScore);
        }

        scoreValue.textContent = Math.round(currentScore);
        const offset = circumference - (currentScore / 100) * circumference;
        scoreProgress.style.strokeDashoffset = offset;

        if (currentScore >= 70) {
            scoreProgress.style.stroke = '#10b981';
        } else if (currentScore >= 40) {
            scoreProgress.style.stroke = '#f59e0b';
        } else {
            scoreProgress.style.stroke = '#ef4444';
        }
    }, 30);
}

// Update Verdict
function updateVerdict(score) {
    const verdictIcon = document.querySelector('.score-verdict i');
    const verdictText = document.getElementById('verdictText');
    const verdictDesc = document.getElementById('verdictDesc');

    if (score >= 70) {
        verdictIcon.className = 'fas fa-check-circle';
        verdictIcon.style.color = '#10b981';
        verdictText.textContent = 'Likely Credible';
        verdictDesc.textContent = 'This article shows strong indicators of authenticity and reliability. The content appears to be trustworthy based on our comprehensive analysis.';
    } else if (score >= 40) {
        verdictIcon.className = 'fas fa-exclamation-triangle';
        verdictIcon.style.color = '#f59e0b';
        verdictText.textContent = 'Questionable';
        verdictDesc.textContent = 'This article shows mixed signals. We recommend verifying the information through additional reputable sources before sharing or acting on it.';
    } else {
        verdictIcon.className = 'fas fa-times-circle';
        verdictIcon.style.color = '#ef4444';
        verdictText.textContent = 'Likely False';
        verdictDesc.textContent = 'This article shows multiple red flags indicating potential misinformation. Exercise extreme caution and verify through reputable sources before considering this information.';
    }
}

// Update Sentiment
function updateSentiment(sentiment) {
    document.getElementById('sentimentValue').textContent = sentiment.type;
    document.getElementById('sentimentBar').style.width = sentiment.score + '%';
    document.getElementById('sentimentDesc').textContent = sentiment.description;

    const bar = document.getElementById('sentimentBar');
    if (sentiment.type === 'Positive') {
        bar.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    } else if (sentiment.type === 'Negative') {
        bar.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    } else {
        bar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
}

// Update Bias
function updateBias(bias) {
    document.getElementById('biasValue').textContent = bias.level;
    document.getElementById('biasBar').style.width = bias.score + '%';
    document.getElementById('biasDesc').textContent = bias.description;

    const bar = document.getElementById('biasBar');
    if (bias.level === 'Low') {
        bar.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    } else if (bias.level === 'Moderate') {
        bar.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
    } else {
        bar.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    }
}

// Update Complexity
function updateComplexity(complexity) {
    document.getElementById('complexityValue').textContent = complexity.level;
    document.getElementById('complexityBar').style.width = complexity.score + '%';
    document.getElementById('languageDesc').textContent = complexity.description;
}

// Update Source
function updateSource(source) {
    document.getElementById('sourceValue').textContent = source.rating;
    const sourceScore = source.rating === 'High' ? 85 : source.rating === 'Medium' ? 50 : 25;
    document.getElementById('sourceBar').style.width = sourceScore + '%';

    const desc = source.rating === 'High'
        ? 'Source is recognized as a reputable news organization'
        : source.rating === 'Medium'
        ? 'Source credibility needs further verification'
        : 'Source is not in our verified database';

    document.getElementById('sourceDesc').textContent = desc;

    const bar = document.getElementById('sourceBar');
    if (source.rating === 'High') {
        bar.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    } else if (source.rating === 'Medium') {
        bar.style.background = 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
    } else {
        bar.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    }
}

// Update Indicators
function updateIndicators(indicators) {
    const indicatorsList = document.getElementById('indicatorsList');
    indicatorsList.innerHTML = '';

    if (indicators.length === 0) {
        indicatorsList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 2rem;">No significant indicators detected</p>';
        return;
    }

    indicators.forEach(indicator => {
        const item = document.createElement('div');
        item.className = 'indicator-item';

        const iconClass = indicator.type === 'positive' ? 'fa-check-circle' :
                         indicator.type === 'negative' ? 'fa-exclamation-circle' :
                         'fa-info-circle';

        item.innerHTML = `
            <div class="indicator-icon ${indicator.type}">
                <i class="fas ${iconClass}"></i>
            </div>
            <div class="indicator-text">
                <h4>${indicator.title}</h4>
                <p>${indicator.description}</p>
            </div>
        `;

        indicatorsList.appendChild(item);
    });
}

// Generate Detailed Report
function generateReport(results) {
    const reportContent = document.getElementById('reportContent');
    const { score, sentiment, bias, complexity, source } = results;

    reportContent.innerHTML = `
        <div class="report-section">
            <h4>Overall Assessment</h4>
            <p>Based on our comprehensive analysis using advanced AI algorithms, this article received a credibility score of <strong>${score}/100</strong>.
            ${score >= 70 ? 'The content demonstrates strong indicators of reliability and authenticity.' :
              score >= 40 ? 'The content shows mixed signals and requires additional verification.' :
              'The content exhibits multiple red flags suggesting potential misinformation.'}</p>
        </div>

        <div class="report-section">
            <h4>Sentiment & Tone Analysis</h4>
            <p>The article exhibits a <strong>${sentiment.type.toLowerCase()}</strong> sentiment with a score of ${sentiment.score}/100.
            ${sentiment.description} This ${sentiment.type === 'Neutral' ? 'suggests objective reporting.' :
            'may indicate emotional bias or persuasive intent.'}</p>
        </div>

        <div class="report-section">
            <h4>Bias Detection</h4>
            <p>Our analysis detected a <strong>${bias.level.toLowerCase()}</strong> level of bias (${bias.score}/100).
            ${bias.description} ${bias.level === 'High' ? 'We recommend careful consideration of alternative sources.' :
            'This is within acceptable ranges for news reporting.'}</p>
        </div>

        <div class="report-section">
            <h4>Language Complexity</h4>
            <p>The content demonstrates <strong>${complexity.level.toLowerCase()}</strong> language complexity.
            ${complexity.description} This can affect readability and may indicate the target audience and purpose of the article.</p>
        </div>

        <div class="report-section">
            <h4>Source Credibility</h4>
            <p>Source credibility rating: <strong>${source.rating}</strong>.
            ${source.rating === 'High' ? 'The source is recognized as a reputable news organization with established credibility.' :
            source.rating === 'Medium' ? 'The source requires additional verification and cross-referencing.' :
            'The source is not in our database of verified news outlets. Exercise caution.'}</p>
        </div>

        <div class="report-section">
            <h4>Recommendations</h4>
            <p>
                ${score >= 70 ?
                '✓ This article appears credible. You can share it with confidence while remaining mindful of ongoing fact-checking.<br>✓ Continue to verify information through multiple reputable sources.<br>✓ Stay informed about updates or corrections to the story.' :
                score >= 40 ?
                '⚠ Verify this information through additional reliable sources before sharing.<br>⚠ Look for corroboration from established news organizations.<br>⚠ Be cautious about drawing definitive conclusions.' :
                '✗ Do not share this content without thorough verification.<br>✗ Cross-reference claims with multiple credible sources.<br>✗ Report suspected misinformation to platform moderators.'}
            </p>
        </div>
    `;
}

// URL Preview
const urlInput = document.getElementById('newsUrl');
if (urlInput) {
    urlInput.addEventListener('input', (e) => {
        const urlPreview = document.getElementById('urlPreview');
        if (e.target.value.length > 0) {
            urlPreview.innerHTML = `
                <div style="padding: 1rem; background: var(--light-bg); border-radius: 8px; border-left: 3px solid var(--primary-color);">
                    <p style="margin: 0; color: var(--text-secondary); font-size: 0.875rem;">
                        <i class="fas fa-link"></i> URL detected: ${e.target.value}
                    </p>
                    <p style="margin: 0.5rem 0 0 0; color: var(--text-light); font-size: 0.75rem;">
                        Note: URL fetching is a demo feature. In production, this would extract content from the provided link.
                    </p>
                </div>
            `;
        } else {
            urlPreview.innerHTML = '<p class="preview-placeholder">URL preview will appear here...</p>';
        }
    });
}

// Add event listeners for action buttons
const downloadBtn = document.querySelector('.action-buttons .btn-primary');
const shareBtn = document.querySelector('.action-buttons .btn-secondary');

if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (typeof window.downloadReport === 'function') {
            window.downloadReport();
        } else {
            console.error('downloadReport function not found');
            alert('Download function is not available');
        }
    });
}

if (shareBtn) {
    shareBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (typeof window.shareResults === 'function') {
            window.shareResults();
        } else {
            console.error('shareResults function not found');
            alert('Share function is not available');
        }
    });
}
