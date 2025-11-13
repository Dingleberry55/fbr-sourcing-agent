// api.js - API client for wearables-ape.io endpoints

console.log('[API] Loading API client...');

const API_BASE_URL = 'https://api.wearables-ape.io';
const API_KEY_STORAGE_KEY = 'ape-api-key';
const API_KEY_VALIDATED_KEY = 'ape-api-key-last-validated';

// Rate limiting: 1 call per second per model
const rateLimiters = {
    'gpt-4o': null,
    'gpt-4o-mini': null
};

/**
 * Get API key from local storage
 * @returns {string|null} API key or null if not found
 */
function getAPIKey() {
    const apiKey = localStorage.getItem(API_KEY_STORAGE_KEY);
    console.log('[API] Retrieved API key from storage:', apiKey ? '***' + apiKey.slice(-8) : 'Not found');
    return apiKey;
}

/**
 * Set API key in local storage
 * @param {string} apiKey - API key to store
 */
function setAPIKey(apiKey) {
    localStorage.setItem(API_KEY_STORAGE_KEY, apiKey);
    console.log('[API] Stored API key:', '***' + apiKey.slice(-8));
}

/**
 * Clear API key and validation timestamp
 */
function clearAPIKey() {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
    localStorage.removeItem(API_KEY_VALIDATED_KEY);
    console.log('[API] Cleared API key and validation timestamp');
}

/**
 * Check if API key was validated within the last 24 hours
 * @returns {boolean} True if validated recently
 */
function isAPIKeyRecentlyValidated() {
    const lastValidated = localStorage.getItem(API_KEY_VALIDATED_KEY);
    if (!lastValidated) {
        console.log('[API] No validation timestamp found');
        return false;
    }

    const lastValidatedTime = parseInt(lastValidated, 10);
    const now = Date.now();
    const twentyFourHours = 24 * 60 * 60 * 1000;
    const isValid = (now - lastValidatedTime) < twentyFourHours;

    console.log('[API] Last validation:', new Date(lastValidatedTime).toISOString());
    console.log('[API] Is still valid:', isValid);

    return isValid;
}

/**
 * Set validation timestamp to now
 */
function setValidationTimestamp() {
    const now = Date.now().toString();
    localStorage.setItem(API_KEY_VALIDATED_KEY, now);
    console.log('[API] Set validation timestamp:', new Date(parseInt(now)).toISOString());
}

/**
 * Validate API key by making a test call
 * @param {string} apiKey - API key to validate
 * @returns {Promise<boolean>} True if valid
 */
async function validateAPIKey(apiKey) {
    console.log('[API] Validating API key:', '***' + apiKey.slice(-8));

    const endpoint = `${API_BASE_URL}/models/v1/chat/completions`;
    const payload = {
        model: 'gpt-4o',
        messages: [{ role: 'user', content: 'test' }],
        max_tokens: 5
    };

    console.log('[API] Validation endpoint:', endpoint);
    console.log('[API] Validation payload:', JSON.stringify(payload, null, 2));

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        console.log('[API] Validation response status:', response.status);

        if (response.ok) {
            const data = await response.json();
            console.log('[API] Validation successful. Response:', JSON.stringify(data, null, 2));
            return true;
        } else {
            const errorText = await response.text();
            console.error('[API] Validation failed. Status:', response.status, 'Error:', errorText);
            return false;
        }
    } catch (error) {
        console.error('[API] Validation error:', error);
        return false;
    }
}

/**
 * Wait for rate limit before making API call
 * @param {string} model - Model name (gpt-4o or gpt-4o-mini)
 * @returns {Promise<void>}
 */
async function waitForRateLimit(model) {
    if (rateLimiters[model]) {
        const now = Date.now();
        const timeSinceLastCall = now - rateLimiters[model];
        const minimumDelay = 1000; // 1 second

        if (timeSinceLastCall < minimumDelay) {
            const waitTime = minimumDelay - timeSinceLastCall;
            console.log(`[API] Rate limiting: waiting ${waitTime}ms for model ${model}`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }
    }

    rateLimiters[model] = Date.now();
}

/**
 * Make a chat completion API call
 * @param {Object} params - Parameters for the API call
 * @param {string} params.model - Model to use (gpt-4o or gpt-4o-mini)
 * @param {Array} params.messages - Array of message objects
 * @param {number} params.maxTokens - Maximum tokens to generate
 * @param {number} params.temperature - Temperature for generation (0-1)
 * @returns {Promise<Object>} API response
 */
async function chatCompletion({ model = 'gpt-4o-mini', messages, maxTokens = 2000, temperature = 0.7 }) {
    console.log('[API] Making chat completion request');
    console.log('[API] Model:', model);
    console.log('[API] Messages:', JSON.stringify(messages, null, 2));
    console.log('[API] Max tokens:', maxTokens);
    console.log('[API] Temperature:', temperature);

    const apiKey = getAPIKey();
    if (!apiKey) {
        throw new Error('API key not found');
    }

    // Apply rate limiting
    await waitForRateLimit(model);

    const endpoint = `${API_BASE_URL}/models/v1/chat/completions`;
    const payload = {
        model,
        messages,
        max_tokens: maxTokens,
        temperature
    };

    console.log('[API] Request endpoint:', endpoint);
    console.log('[API] Request payload:', JSON.stringify(payload, null, 2));

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify(payload)
        });

        console.log('[API] Response status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('[API] API call failed. Status:', response.status, 'Error:', errorText);
            throw new Error(`API call failed: ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        console.log('[API] Response data:', JSON.stringify(data, null, 2));

        return data;
    } catch (error) {
        console.error('[API] Chat completion error:', error);
        throw error;
    }
}

/**
 * Extract content from chat completion response
 * @param {Object} response - Chat completion response
 * @returns {string} Content from the response
 */
function extractContent(response) {
    if (response && response.choices && response.choices.length > 0) {
        const content = response.choices[0].message.content;
        console.log('[API] Extracted content:', content);
        return content;
    }
    console.warn('[API] No content found in response');
    return '';
}

console.log('[API] API client loaded successfully');
