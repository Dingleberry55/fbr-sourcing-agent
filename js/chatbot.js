// chatbot.js - Chatbot overlay UI and interaction logic

console.log('[Chatbot] Loading chatbot module...');

let isProcessing = false;

/**
 * Initialize chatbot functionality
 */
function initChatbot() {
    console.log('[Chatbot] Initializing chatbot...');

    const chatbotFab = document.getElementById('chatbot-fab');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotSubmit = document.getElementById('chatbot-submit');

    if (!chatbotFab || !chatbotContainer || !chatbotClose || !chatbotSubmit) {
        console.error('[Chatbot] Required elements not found');
        return;
    }

    // Show FAB
    chatbotFab.style.display = 'flex';

    // FAB click - open chatbot
    chatbotFab.addEventListener('click', () => {
        console.log('[Chatbot] FAB clicked - opening chatbot');
        chatbotFab.style.display = 'none';
        chatbotContainer.style.display = 'flex';
    });

    // Close button - close chatbot
    chatbotClose.addEventListener('click', () => {
        console.log('[Chatbot] Close button clicked - closing chatbot');
        chatbotContainer.style.display = 'none';
        chatbotFab.style.display = 'flex';
    });

    // Submit button - start filtering
    chatbotSubmit.addEventListener('click', async () => {
        if (isProcessing) {
            console.log('[Chatbot] Already processing, ignoring click');
            return;
        }

        await handleFilterSubmit();
    });

    console.log('[Chatbot] Chatbot initialized successfully');
}

/**
 * Handle filter submit
 */
async function handleFilterSubmit() {
    console.log('[Chatbot] Filter submit clicked');

    const mustHaveInput = document.getElementById('must-have-input');
    const niceToHaveInput = document.getElementById('nice-to-have-input');
    const chatbotSubmit = document.getElementById('chatbot-submit');

    const mustHave = mustHaveInput.value.trim();
    const niceToHave = niceToHaveInput.value.trim();

    if (!mustHave) {
        console.warn('[Chatbot] Must have requirements are empty');
        addChatMessage('bot', 'Please enter at least the "Must Have" requirements to filter candidates.');
        return;
    }

    console.log('[Chatbot] Must have:', mustHave);
    console.log('[Chatbot] Nice to have:', niceToHave);

    // Disable submit button
    isProcessing = true;
    chatbotSubmit.disabled = true;
    chatbotSubmit.textContent = 'Processing...';

    // Add user message
    addChatMessage('user', `Filter candidates:\n\nMust Have: ${mustHave}\n\nNice to Have: ${niceToHave || 'None'}`);

    // Add processing message
    const processingMessageId = addProcessingMessage();

    try {
        // Get all candidates
        const candidates = getAllCandidates();
        console.log('[Chatbot] Starting evaluation of', candidates.length, 'candidates');

        // Evaluate candidates with progress updates
        await evaluateAllCandidates(candidates, mustHave, niceToHave, (current, total, name) => {
            updateProcessingMessage(processingMessageId, current, total, name);
        });

        // Remove processing message
        removeProcessingMessage(processingMessageId);

        // Add success message
        const qualified = candidates.filter(c => {
            const candidate = getCandidateById(c.id);
            return candidate && candidate.aiCategory === 'qualified';
        }).length;

        const pending = candidates.filter(c => {
            const candidate = getCandidateById(c.id);
            return candidate && candidate.aiCategory === 'pending';
        }).length;

        const notQualified = candidates.filter(c => {
            const candidate = getCandidateById(c.id);
            return candidate && candidate.aiCategory === 'not_qualified';
        }).length;

        const resultMessage = `✅ Evaluation complete!\n\n` +
            `• ${qualified} Qualified candidates\n` +
            `• ${pending} Pending Review candidates\n` +
            `• ${notQualified} Not Qualified candidates\n\n` +
            `Use the filters in the sidebar to view different categories.`;

        addChatMessage('bot', resultMessage);

        // Refresh candidate list
        renderCandidateList();
        updateCandidateCounts();

        console.log('[Chatbot] Evaluation complete');
    } catch (error) {
        console.error('[Chatbot] Error during evaluation:', error);
        removeProcessingMessage(processingMessageId);
        addChatMessage('bot', '❌ Error: Failed to evaluate candidates. Please try again.');
    } finally {
        // Re-enable submit button
        isProcessing = false;
        chatbotSubmit.disabled = false;
        chatbotSubmit.textContent = 'Filter Candidates';
    }
}

/**
 * Add a chat message
 * @param {string} type - 'bot' or 'user'
 * @param {string} message - Message text
 */
function addChatMessage(type, message) {
    console.log(`[Chatbot] Adding ${type} message:`, message);

    const chatbotBody = document.getElementById('chatbot-body');

    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${type}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = message;

    messageDiv.appendChild(contentDiv);
    chatbotBody.appendChild(messageDiv);

    // Scroll to bottom
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

/**
 * Add processing message with progress
 * @returns {string} Message ID
 */
function addProcessingMessage() {
    const messageId = generateId();
    console.log('[Chatbot] Adding processing message with ID:', messageId);

    const chatbotBody = document.getElementById('chatbot-body');

    const messageDiv = document.createElement('div');
    messageDiv.className = 'processing-message';
    messageDiv.id = messageId;

    messageDiv.innerHTML = `
        <div class="processing-spinner"></div>
        <div>
            <div id="${messageId}-text">Processing candidates...</div>
            <div class="progress-bar" style="margin-top: 8px;">
                <div class="progress-fill" id="${messageId}-progress" style="width: 0%"></div>
            </div>
        </div>
    `;

    chatbotBody.appendChild(messageDiv);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;

    return messageId;
}

/**
 * Update processing message progress
 * @param {string} messageId - Message ID
 * @param {number} current - Current progress
 * @param {number} total - Total items
 * @param {string} name - Current item name
 */
function updateProcessingMessage(messageId, current, total, name) {
    const textElement = document.getElementById(`${messageId}-text`);
    const progressElement = document.getElementById(`${messageId}-progress`);

    if (textElement && progressElement) {
        const percentage = Math.round((current / total) * 100);
        textElement.textContent = `Evaluating ${name}... (${current}/${total})`;
        progressElement.style.width = `${percentage}%`;
    }
}

/**
 * Remove processing message
 * @param {string} messageId - Message ID
 */
function removeProcessingMessage(messageId) {
    console.log('[Chatbot] Removing processing message:', messageId);
    const messageElement = document.getElementById(messageId);
    if (messageElement) {
        messageElement.remove();
    }
}

console.log('[Chatbot] Chatbot module loaded successfully');
