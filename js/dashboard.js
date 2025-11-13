// dashboard.js - Dashboard-level functionality

console.log('[Dashboard] Loading dashboard module...');

/**
 * Fetch current user info from Meta's internal API
 * @returns {Promise<Object>} User information
 */
async function fetchCurrentUserInfo() {
    console.log('[Dashboard] Fetching current user information...');

    try {
        // Use Meta's internal Graph API to get current user info
        const response = await fetch('https://graph.facebook.com/me?fields=id,name,email,picture.type(large)', {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch user info: ${response.status}`);
        }

        const userData = await response.json();
        console.log('[Dashboard] User info fetched successfully:', userData);

        return {
            name: userData.name || 'User',
            title: 'RL Recruiter - Games', // Default title
            avatar: userData.picture?.data?.url || 'https://picsum.photos/40?random=user',
            email: userData.email || ''
        };
    } catch (error) {
        console.error('[Dashboard] Error fetching user info:', error);
        // Return fallback user info
        return {
            name: 'Judd Eliasoph',
            title: 'RL Recruiter - Games',
            avatar: 'https://picsum.photos/40?random=user',
            email: ''
        };
    }
}

/**
 * Update user profile UI with fetched data
 * @param {Object} userInfo - User information object
 */
function updateUserProfileUI(userInfo) {
    console.log('[Dashboard] Updating user profile UI with:', userInfo);

    const userNameElement = document.getElementById('user-name');
    const userTitleElement = document.getElementById('user-title');
    const userAvatarElement = document.getElementById('user-avatar');

    if (userNameElement) {
        userNameElement.textContent = userInfo.name;
    }

    if (userTitleElement) {
        userTitleElement.textContent = userInfo.title;
    }

    if (userAvatarElement) {
        userAvatarElement.src = userInfo.avatar;
        userAvatarElement.alt = userInfo.name;
    }

    console.log('[Dashboard] User profile UI updated successfully');
}

/**
 * Initialize dashboard functionality
 */
async function initDashboard() {
    console.log('[Dashboard] Initializing dashboard...');

    // Fetch and display user info
    const userInfo = await fetchCurrentUserInfo();
    updateUserProfileUI(userInfo);

    console.log('[Dashboard] Dashboard initialized successfully');
}

console.log('[Dashboard] Dashboard module loaded successfully');
