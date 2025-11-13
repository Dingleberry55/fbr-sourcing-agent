// utils.js - Utility functions for FBR Sourcing Agent

console.log('[Utils] Loading utility functions...');

/**
 * Debounce function to limit how often a function can be called
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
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

/**
 * Format a date to a readable string
 * @param {string} dateString - Date string to format
 * @returns {string} Formatted date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

/**
 * Calculate days ago from a date
 * @param {string} dateString - Date string
 * @returns {string} Human readable "X days ago" string
 */
function daysAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
}

/**
 * Sanitize HTML to prevent XSS
 * @param {string} html - HTML string to sanitize
 * @returns {string} Sanitized HTML
 */
function sanitizeHTML(html) {
    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
}

/**
 * Escape HTML entities
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHTML(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

/**
 * Generate a unique ID
 * @returns {string} Unique ID
 */
function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Deep clone an object
 * @param {Object} obj - Object to clone
 * @returns {Object} Cloned object
 */
function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

/**
 * Get badge class for candidate status
 * @param {string} status - Candidate status
 * @returns {string} Badge class name
 */
function getStatusBadgeClass(status) {
    const statusMap = {
        'qualified': 'badge-success',
        'pending': 'badge-warning',
        'not_qualified': 'badge-error',
        'not-qualified': 'badge-error'
    };
    return statusMap[status] || 'badge-info';
}

/**
 * Get status icon emoji
 * @param {string} status - Candidate status
 * @returns {string} Status emoji
 */
function getStatusIcon(status) {
    const iconMap = {
        'qualified': '✅',
        'pending': '⚠️',
        'not_qualified': '❌',
        'not-qualified': '❌'
    };
    return iconMap[status] || '📋';
}

/**
 * Get status label
 * @param {string} status - Candidate status
 * @returns {string} Status label
 */
function getStatusLabel(status) {
    const labelMap = {
        'qualified': 'Qualified',
        'pending': 'Pending Review',
        'not_qualified': 'Not Qualified',
        'not-qualified': 'Not Qualified'
    };
    return labelMap[status] || 'Unknown';
}

/**
 * Truncate text to a maximum length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
function truncate(text, maxLength) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

/**
 * Download JSON as a file
 * @param {Object} data - Data to download
 * @param {string} filename - Filename for download
 */
function downloadJSON(data, filename) {
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

    const link = document.createElement('a');
    link.setAttribute('href', dataUri);
    link.setAttribute('download', filename);
    link.click();

    console.log(`[Utils] Downloaded ${filename}`);
}

/**
 * Download text as CSV file
 * @param {string} csvContent - CSV content
 * @param {string} filename - Filename for download
 */
function downloadCSV(csvContent, filename) {
    const dataUri = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent);

    const link = document.createElement('a');
    link.setAttribute('href', dataUri);
    link.setAttribute('download', filename);
    link.click();

    console.log(`[Utils] Downloaded ${filename}`);
}

/**
 * Convert candidates array to CSV
 * @param {Array} candidates - Array of candidate objects
 * @returns {string} CSV string
 */
function candidatesToCSV(candidates) {
    const headers = ['Name', 'Email', 'Status', 'Source', 'Applied Date', 'AI Category', 'Must Have Score', 'Nice To Have Score'];
    const rows = candidates.map(c => [
        c.name,
        c.email,
        c.status,
        c.source,
        c.appliedDate,
        c.aiCategory || 'Not Evaluated',
        c.aiEvaluation?.mustHaveScore || 'N/A',
        c.aiEvaluation?.niceToHaveScore || 'N/A'
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csvContent;
}

/**
 * Show a toast notification
 * @param {string} message - Message to show
 * @param {string} type - Type of toast (success, error, info, warning)
 */
function showToast(message, type = 'info') {
    console.log(`[Utils] Toast: ${type} - ${message}`);
    // This would be implemented with a toast library or custom implementation
    // For now, just log to console
    alert(message);
}

/**
 * Calculate reading time for text
 * @param {string} text - Text to calculate reading time for
 * @returns {number} Reading time in minutes
 */
function calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const words = text.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
}

/**
 * Check if element is in viewport
 * @param {HTMLElement} element - Element to check
 * @returns {boolean} True if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Scroll element into view smoothly
 * @param {HTMLElement} element - Element to scroll to
 */
function scrollToElement(element) {
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        console.log('[Utils] Scrolled to element');
    }
}

console.log('[Utils] Utility functions loaded successfully');
