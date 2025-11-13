// auth.js - API Key authentication and validation flow

console.log('[Auth] Loading authentication module...');

/**
 * Initialize the auth flow on page load
 */
function initAuth() {
    console.log('[Auth] Initializing authentication flow...');

    const apiKey = getAPIKey();
    const isValidated = isAPIKeyRecentlyValidated();

    console.log('[Auth] API key present:', !!apiKey);
    console.log('[Auth] Recently validated:', isValidated);

    if (!apiKey || !isValidated) {
        console.log('[Auth] API key missing or not validated. Showing setup modal...');
        showAPIKeySetup();
    } else {
        console.log('[Auth] API key valid. Proceeding to app...');
        hideAPIKeySetup();
        showApp();
    }
}

/**
 * Show the API key setup modal
 */
function showAPIKeySetup() {
    console.log('[Auth] Showing API key setup modal');

    const modal = document.getElementById('api-key-modal');
    const app = document.getElementById('app');

    if (modal) {
        modal.style.display = 'flex';
        console.log('[Auth] API key modal displayed');
    }

    if (app) {
        app.style.display = 'none';
        console.log('[Auth] App hidden');
    }

    setupAPIKeyModalListeners();
}

/**
 * Hide the API key setup modal
 */
function hideAPIKeySetup() {
    console.log('[Auth] Hiding API key setup modal');

    const modal = document.getElementById('api-key-modal');

    if (modal) {
        modal.style.display = 'none';
        console.log('[Auth] API key modal hidden');
    }
}

/**
 * Show the main app
 */
function showApp() {
    console.log('[Auth] Showing main application');

    const app = document.getElementById('app');

    if (app) {
        app.style.display = 'flex';
        console.log('[Auth] App displayed');
    }
}

/**
 * Setup event listeners for the API key modal
 */
function setupAPIKeyModalListeners() {
    console.log('[Auth] Setting up API key modal event listeners');

    const saveButton = document.getElementById('save-api-key-btn');
    const apiKeyInput = document.getElementById('api-key-input');
    const messageDiv = document.getElementById('api-key-message');

    if (!saveButton || !apiKeyInput || !messageDiv) {
        console.error('[Auth] Modal elements not found');
        return;
    }

    // Remove existing listeners to prevent duplicates
    const newSaveButton = saveButton.cloneNode(true);
    saveButton.parentNode.replaceChild(newSaveButton, saveButton);

    newSaveButton.addEventListener('click', async () => {
        console.log('[Auth] Save button clicked');
        await handleAPIKeySave(apiKeyInput, messageDiv, newSaveButton);
    });

    apiKeyInput.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter') {
            console.log('[Auth] Enter key pressed in API key input');
            await handleAPIKeySave(apiKeyInput, messageDiv, newSaveButton);
        }
    });

    console.log('[Auth] Event listeners setup complete');
}

/**
 * Handle API key save action
 * @param {HTMLInputElement} apiKeyInput - API key input element
 * @param {HTMLElement} messageDiv - Message display element
 * @param {HTMLButtonElement} saveButton - Save button element
 */
async function handleAPIKeySave(apiKeyInput, messageDiv, saveButton) {
    console.log('[Auth] Handling API key save');

    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        console.warn('[Auth] Empty API key provided');
        showMessage(messageDiv, 'Please enter an API key', 'error');
        return;
    }

    console.log('[Auth] API key entered:', '***' + apiKey.slice(-8));

    // Disable button and show loading state
    saveButton.disabled = true;
    saveButton.textContent = 'Validating...';
    showMessage(messageDiv, 'Validating your API key...', 'info');

    try {
        console.log('[Auth] Starting API key validation');
        const isValid = await validateAPIKey(apiKey);

        if (isValid) {
            console.log('[Auth] API key validation successful');
            setAPIKey(apiKey);
            setValidationTimestamp();
            showMessage(messageDiv, 'Success! Your API key has been saved. Reloading application...', 'success');

            // Reload page after 2 seconds
            setTimeout(() => {
                console.log('[Auth] Reloading page');
                window.location.reload();
            }, 2000);
        } else {
            console.warn('[Auth] API key validation failed');
            showMessage(messageDiv, 'Invalid API Key. Please check your key and try again.', 'error');
            saveButton.disabled = false;
            saveButton.textContent = 'Save';
        }
    } catch (error) {
        console.error('[Auth] API key validation error:', error);
        showMessage(messageDiv, 'Error validating API key. Please try again.', 'error');
        saveButton.disabled = false;
        saveButton.textContent = 'Save';
    }
}

/**
 * Show a message in the message div
 * @param {HTMLElement} messageDiv - Message display element
 * @param {string} message - Message text
 * @param {string} type - Message type (success, error, info)
 */
function showMessage(messageDiv, message, type) {
    console.log(`[Auth] Showing message (${type}): ${message}`);

    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

/**
 * Validate daily API key if needed (called on app load)
 */
async function validateDailyAPIKey() {
    console.log('[Auth] Checking if daily API key validation is needed');

    const apiKey = getAPIKey();

    if (!apiKey) {
        console.log('[Auth] No API key found');
        return false;
    }

    if (isAPIKeyRecentlyValidated()) {
        console.log('[Auth] API key was recently validated, skipping daily check');
        return true;
    }

    console.log('[Auth] Performing daily API key validation');

    try {
        const isValid = await validateAPIKey(apiKey);

        if (isValid) {
            console.log('[Auth] Daily validation successful');
            setValidationTimestamp();
            return true;
        } else {
            console.warn('[Auth] Daily validation failed - clearing API key');
            clearAPIKey();
            showAPIKeySetup();
            return false;
        }
    } catch (error) {
        console.error('[Auth] Daily validation error:', error);
        clearAPIKey();
        showAPIKeySetup();
        return false;
    }
}

console.log('[Auth] Authentication module loaded successfully');
