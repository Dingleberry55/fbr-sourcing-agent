// app.js - Main application initialization

console.log('[App] FBR Sourcing Agent starting up...');
console.log('[App] Version: 1.0.0');
console.log('[App] Environment: Production');

/**
 * Main application initialization
 */
async function initApp() {
    console.log('[App] Initializing application...');

    try {
        // Step 1: Initialize authentication
        console.log('[App] Step 1: Checking authentication...');
        initAuth();

        // If we reach here, API key is valid and app is shown
        console.log('[App] Step 2: Initializing dashboard...');
        initDashboard();

        console.log('[App] Step 3: Initializing candidates module...');
        initCandidates();

        console.log('[App] Step 4: Initializing chatbot...');
        initChatbot();

        console.log('[App] Step 5: Initializing FBR profile overlay...');
        initFBROverlay();

        console.log('[App] ✅ Application initialized successfully');
        console.log('[App] Total candidates loaded:', getAllCandidates().length);
    } catch (error) {
        console.error('[App] ❌ Fatal error during initialization:', error);
        alert('Fatal error during application initialization. Please refresh the page.');
    }
}

/**
 * Initialize FBR profile overlay functionality
 */
function initFBROverlay() {
    console.log('[App] Initializing FBR profile overlay...');

    const closeBtn = document.getElementById('fbr-overlay-close');
    const backdrop = document.getElementById('fbr-overlay-backdrop');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeFBRProfile);
    }

    if (backdrop) {
        backdrop.addEventListener('click', closeFBRProfile);
    }

    // ESC key to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const overlay = document.getElementById('fbr-profile-overlay');
            if (overlay && overlay.style.display === 'flex') {
                closeFBRProfile();
            }
        }
    });

    console.log('[App] FBR profile overlay initialized');
}

/**
 * Show Share Review modal
 * @param {string} candidateId - Candidate ID
 */
function showShareReviewModal(candidateId) {
    console.log('[App] Showing share review modal for candidate:', candidateId);

    const candidate = getCandidateById(candidateId);
    if (!candidate) {
        console.error('[App] Candidate not found:', candidateId);
        return;
    }

    // Generate a unique review ID
    const reviewId = generateResumeReviewId(candidateId);
    const reviewUrl = `https://www.internalfb.com/intern/hr/resume_review/${reviewId}`;

    // Set the review URL in the input
    const reviewLinkInput = document.getElementById('review-link-input');
    if (reviewLinkInput) {
        reviewLinkInput.value = reviewUrl;
    }

    // Show the modal
    const modal = document.getElementById('share-review-modal');
    if (modal) {
        modal.style.display = 'flex';
    }

    // Setup event listeners
    setupShareReviewListeners(reviewUrl);

    console.log('[App] Share review modal displayed with URL:', reviewUrl);
}

/**
 * Generate a resume review ID for a candidate
 * @param {string} candidateId - Candidate ID
 * @returns {string} Review ID
 */
function generateResumeReviewId(candidateId) {
    // Generate a unique review ID based on candidate ID and timestamp
    const timestamp = Date.now();
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    return `${candidateId}-${timestamp}-${randomSuffix}`;
}

/**
 * Setup Share Review modal listeners
 * @param {string} reviewUrl - Review URL
 */
function setupShareReviewListeners(reviewUrl) {
    console.log('[App] Setting up share review modal listeners');

    const closeBtn = document.getElementById('close-share-modal-btn');
    const copyBtn = document.getElementById('copy-link-btn');
    const openBtn = document.getElementById('open-review-btn');

    // Close button
    if (closeBtn) {
        const newCloseBtn = closeBtn.cloneNode(true);
        closeBtn.parentNode.replaceChild(newCloseBtn, closeBtn);

        newCloseBtn.addEventListener('click', () => {
            const modal = document.getElementById('share-review-modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Copy button
    if (copyBtn) {
        const newCopyBtn = copyBtn.cloneNode(true);
        copyBtn.parentNode.replaceChild(newCopyBtn, copyBtn);

        newCopyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(reviewUrl);
                console.log('[App] Review URL copied to clipboard');

                // Update button state
                newCopyBtn.classList.add('copied');
                newCopyBtn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.5 4L6 11.5L2.5 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Copied!
                `;

                // Update helper text
                const copyStatus = document.getElementById('copy-status');
                if (copyStatus) {
                    copyStatus.textContent = '✓ Link copied to clipboard!';
                    copyStatus.classList.add('success');
                }

                // Reset after 3 seconds
                setTimeout(() => {
                    newCopyBtn.classList.remove('copied');
                    newCopyBtn.innerHTML = `
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M10.5 2.5H3.5C2.94772 2.5 2.5 2.94772 2.5 3.5V10.5C2.5 11.0523 2.94772 11.5 3.5 11.5H10.5C11.0523 11.5 11.5 11.0523 11.5 10.5V3.5C11.5 2.94772 11.0523 2.5 10.5 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M5.5 4.5H12.5C13.0523 4.5 13.5 4.94772 13.5 5.5V12.5C13.5 13.0523 13.0523 13.5 12.5 13.5H5.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Copy
                    `;

                    if (copyStatus) {
                        copyStatus.textContent = 'Click "Copy" to copy the link to your clipboard';
                        copyStatus.classList.remove('success');
                    }
                }, 3000);
            } catch (err) {
                console.error('[App] Failed to copy URL:', err);
                alert('Failed to copy link. Please copy it manually.');
            }
        });
    }

    // Open button
    if (openBtn) {
        const newOpenBtn = openBtn.cloneNode(true);
        openBtn.parentNode.replaceChild(newOpenBtn, openBtn);

        newOpenBtn.addEventListener('click', () => {
            console.log('[App] Opening resume review in new tab:', reviewUrl);
            window.open(reviewUrl, '_blank');
        });
    }
}

/**
 * Run when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('[App] DOM Content Loaded');
    console.log('[App] User Agent:', navigator.userAgent);
    console.log('[App] Window Size:', window.innerWidth, 'x', window.innerHeight);

    initApp();
});

/**
 * Handle errors globally
 */
window.addEventListener('error', (event) => {
    console.error('[App] Global error caught:', event.error);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', (event) => {
    console.error('[App] Unhandled promise rejection:', event.reason);
});

console.log('[App] Main application file loaded');
