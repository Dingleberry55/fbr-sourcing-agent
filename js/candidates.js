// candidates.js - Candidate list and detail view rendering

console.log('[Candidates] Loading candidates module...');

let selectedCandidateId = null;
let selectedCandidateIds = new Set();

/**
 * Generate FBR profile URL for a candidate
 * @param {string} candidateId - Candidate ID
 * @returns {string} FBR profile URL
 */
function getFBRProfileURL(candidateId) {
    // Get the candidate to access their FBR ID
    const candidate = getCandidateById(candidateId);
    const fbrId = candidate?.fbrProfileId || candidateId;
    return `https://www.internalfb.com/intern/hr/profiles/${fbrId}`;
}

/**
 * Open FBR profile in overlay
 * @param {string} candidateId - Candidate ID
 */
function openFBRProfile(candidateId) {
    const candidate = getCandidateById(candidateId);
    const url = getFBRProfileURL(candidateId);
    console.log('[Candidates] Opening FBR profile overlay:', url);

    // Get overlay elements
    const overlay = document.getElementById('fbr-profile-overlay');
    const iframe = document.getElementById('fbr-profile-iframe');
    const title = document.getElementById('fbr-overlay-title');

    if (!overlay || !iframe || !title) {
        console.error('[Candidates] FBR overlay elements not found');
        return;
    }

    // Set title and iframe source
    title.textContent = `FBR Profile - ${candidate?.name || 'Candidate'}`;
    iframe.src = url;

    // Show overlay
    overlay.style.display = 'flex';

    console.log('[Candidates] FBR profile overlay opened');
}

/**
 * Close FBR profile overlay
 */
function closeFBRProfile() {
    console.log('[Candidates] Closing FBR profile overlay');

    const overlay = document.getElementById('fbr-profile-overlay');
    const iframe = document.getElementById('fbr-profile-iframe');

    if (overlay) {
        overlay.style.display = 'none';
    }

    // Clear iframe source to stop loading
    if (iframe) {
        iframe.src = '';
    }
}

/**
 * Initialize candidate functionality
 */
function initCandidates() {
    console.log('[Candidates] Initializing candidates module...');

    renderCandidateList();
    setupFilterListeners();
    setupBulkActionListeners();
    initCSVImport();
    updateCandidateCounts();

    console.log('[Candidates] Candidates module initialized successfully');
}

/**
 * Setup bulk action listeners
 */
function setupBulkActionListeners() {
    console.log('[Candidates] Setting up bulk action listeners');

    const bulkRejectBtn = document.getElementById('bulk-reject-btn');
    const bulkClearBtn = document.getElementById('bulk-clear-btn');
    const bulkShareBtn = document.getElementById('bulk-share-btn');
    const bulkExportBtn = document.getElementById('bulk-export-btn');

    if (bulkRejectBtn) {
        bulkRejectBtn.addEventListener('click', handleBulkReject);
    }

    if (bulkClearBtn) {
        bulkClearBtn.addEventListener('click', () => {
            console.log('[Candidates] Clearing bulk selection');
            selectedCandidateIds.clear();
            updateBulkActionsUI();
            renderCandidateList();
        });
    }

    if (bulkShareBtn) {
        bulkShareBtn.addEventListener('click', () => {
            alert(`Share Reviews feature: ${selectedCandidateIds.size} candidates selected`);
        });
    }

    if (bulkExportBtn) {
        bulkExportBtn.addEventListener('click', handleBulkExport);
    }
}

/**
 * Handle bulk reject
 */
function handleBulkReject() {
    console.log('[Candidates] Bulk reject clicked');

    if (selectedCandidateIds.size === 0) {
        alert('Please select at least one candidate to reject');
        return;
    }

    const confirmMessage = `Are you sure you want to reject ${selectedCandidateIds.size} candidate(s)?`;
    if (!confirm(confirmMessage)) {
        console.log('[Candidates] Bulk reject cancelled');
        return;
    }

    selectedCandidateIds.forEach(candidateId => {
        updateCandidate(candidateId, { status: 'rejected' });
        console.log('[Candidates] Rejected candidate:', candidateId);
    });

    alert(`${selectedCandidateIds.size} candidate(s) have been rejected`);
    selectedCandidateIds.clear();
    updateBulkActionsUI();
    renderCandidateList();
}

/**
 * Handle bulk export
 */
function handleBulkExport() {
    console.log('[Candidates] Bulk export clicked');

    if (selectedCandidateIds.size === 0) {
        alert('Please select at least one candidate to export');
        return;
    }

    const candidates = getAllCandidates();
    const selectedCandidates = candidates.filter(c => selectedCandidateIds.has(c.id));

    const csv = candidatesToCSV(selectedCandidates);
    downloadCSV(csv, `candidates_export_${Date.now()}.csv`);
}

/**
 * Toggle candidate selection
 * @param {string} candidateId - Candidate ID
 * @param {boolean} selected - Selection state
 */
function toggleCandidateSelection(candidateId, selected) {
    console.log('[Candidates] Toggling selection for:', candidateId, 'to:', selected);

    if (selected) {
        selectedCandidateIds.add(candidateId);
    } else {
        selectedCandidateIds.delete(candidateId);
    }

    updateBulkActionsUI();
}

/**
 * Update bulk actions UI visibility and count
 */
function updateBulkActionsUI() {
    const bulkActionsDiv = document.getElementById('bulk-actions');
    const bulkSelectionCount = document.getElementById('bulk-selection-count');

    if (bulkActionsDiv && bulkSelectionCount) {
        if (selectedCandidateIds.size > 0) {
            bulkActionsDiv.style.display = 'flex';
            bulkSelectionCount.textContent = `${selectedCandidateIds.size} selected`;
        } else {
            bulkActionsDiv.style.display = 'none';
        }
    }
}

/**
 * Setup filter checkbox listeners
 */
function setupFilterListeners() {
    console.log('[Candidates] Setting up filter listeners');

    const filterAll = document.getElementById('filter-all');
    const filterQualified = document.getElementById('filter-qualified');
    const filterPending = document.getElementById('filter-pending');
    const filterNotQualified = document.getElementById('filter-not-qualified');

    [filterAll, filterQualified, filterPending, filterNotQualified].forEach(checkbox => {
        if (checkbox) {
            checkbox.addEventListener('change', () => {
                console.log('[Candidates] Filter changed:', checkbox.id);
                renderCandidateList();
            });
        }
    });
}

/**
 * Get active filters
 * @returns {Array} Array of active filter categories
 */
function getActiveFilters() {
    const filters = [];

    if (document.getElementById('filter-all')?.checked) {
        filters.push('all');
    }
    if (document.getElementById('filter-qualified')?.checked) {
        filters.push('qualified');
    }
    if (document.getElementById('filter-pending')?.checked) {
        filters.push('pending');
    }
    if (document.getElementById('filter-not-qualified')?.checked) {
        filters.push('not_qualified');
    }

    console.log('[Candidates] Active filters:', filters);
    return filters;
}

/**
 * Filter candidates based on active filters
 * @param {Array} candidates - All candidates
 * @returns {Array} Filtered candidates
 */
function filterCandidatesByActiveFilters(candidates) {
    const activeFilters = getActiveFilters();

    if (activeFilters.includes('all')) {
        return candidates;
    }

    return candidates.filter(candidate => {
        return activeFilters.includes(candidate.aiCategory);
    });
}

/**
 * Render candidate list
 */
function renderCandidateList() {
    console.log('[Candidates] Rendering candidate list');

    const candidateListDiv = document.getElementById('candidate-list');
    if (!candidateListDiv) {
        console.error('[Candidates] Candidate list element not found');
        return;
    }

    const candidates = getAllCandidates();
    const filteredCandidates = filterCandidatesByActiveFilters(candidates);

    console.log('[Candidates] Total candidates:', candidates.length);
    console.log('[Candidates] Filtered candidates:', filteredCandidates.length);

    candidateListDiv.innerHTML = '';

    if (filteredCandidates.length === 0) {
        candidateListDiv.innerHTML = '<div style="padding: 16px; text-align: center; color: var(--text-secondary);">No candidates match the current filters</div>';
        return;
    }

    filteredCandidates.forEach(candidate => {
        const cardElement = createCandidateCard(candidate);
        candidateListDiv.appendChild(cardElement);
    });
}

/**
 * Create candidate card element
 * @param {Object} candidate - Candidate data
 * @returns {HTMLElement} Card element
 */
function createCandidateCard(candidate) {
    const card = document.createElement('div');
    card.className = 'candidate-card';
    card.dataset.candidateId = candidate.id;

    if (selectedCandidateId === candidate.id) {
        card.classList.add('selected');
    }

    const avatarSeed = Math.abs(candidate.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0));
    const isChecked = selectedCandidateIds.has(candidate.id);

    card.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 8px; margin-bottom: 12px;">
            <input
                type="checkbox"
                class="candidate-checkbox"
                data-candidate-id="${candidate.id}"
                ${isChecked ? 'checked' : ''}
                onclick="event.stopPropagation();"
            />
            <div style="flex: 1;">
                <div class="candidate-card-header">
                    <div class="candidate-avatar">
                        <img src="https://picsum.photos/48?random=${avatarSeed}" alt="${escapeHTML(candidate.name)}">
                    </div>
                    <div class="candidate-info">
                        <div class="candidate-name">${escapeHTML(candidate.name)}</div>
                        <div class="candidate-title">${escapeHTML(candidate.profile?.experience?.[0]?.title || 'No title')}</div>
                    </div>
                </div>
                <div class="candidate-meta">
                    <div class="candidate-meta-item">📍 ${escapeHTML(candidate.location)}</div>
                    <div class="candidate-meta-item">📅 ${daysAgo(candidate.appliedDate)}</div>
                    <div class="candidate-meta-item">📬 ${escapeHTML(candidate.source)}</div>
                </div>
                ${candidate.aiCategory ? `
                    <div class="candidate-status">
                        <span class="badge ${getStatusBadgeClass(candidate.aiCategory)}">
                            ${getStatusIcon(candidate.aiCategory)} ${getStatusLabel(candidate.aiCategory)}
                        </span>
                    </div>
                ` : ''}
                <button
                    class="fbr-profile-btn"
                    data-candidate-id="${candidate.id}"
                    onclick="event.stopPropagation(); openFBRProfile('${candidate.id}');"
                    style="margin-top: 8px; padding: 6px 12px; background: var(--primary-blue); color: white; border: none; border-radius: 6px; font-size: 12px; font-weight: 500; cursor: pointer; width: 100%;"
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style="display: inline-block; margin-right: 4px; vertical-align: middle;">
                        <path d="M12 7.5V11.5C12 12.0523 11.5523 12.5 11 12.5H3C2.44772 12.5 2 12.0523 2 11.5V3.5C2 2.94772 2.44772 2.5 3 2.5H7M9.5 1.5H12.5M12.5 1.5V4.5M12.5 1.5L6.5 7.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    View FBR Profile
                </button>
            </div>
        </div>
    `;

    // Setup checkbox listener
    const checkbox = card.querySelector('.candidate-checkbox');
    if (checkbox) {
        checkbox.addEventListener('change', (e) => {
            e.stopPropagation();
            toggleCandidateSelection(candidate.id, checkbox.checked);
        });
    }

    // Setup card click listener (but not on checkbox or button)
    card.addEventListener('click', (e) => {
        // Don't trigger if clicking checkbox or button
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            return;
        }
        console.log('[Candidates] Card clicked:', candidate.id);
        selectCandidate(candidate.id);
    });

    return card;
}

/**
 * Select a candidate and show details
 * @param {string} candidateId - Candidate ID
 */
function selectCandidate(candidateId) {
    console.log('[Candidates] Selecting candidate:', candidateId);

    selectedCandidateId = candidateId;

    // Update card selection states
    document.querySelectorAll('.candidate-card').forEach(card => {
        if (card.dataset.candidateId === candidateId) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });

    // Show candidate details
    renderCandidateDetails(candidateId);
}

/**
 * Render candidate details
 * @param {string} candidateId - Candidate ID
 */
function renderCandidateDetails(candidateId) {
    console.log('[Candidates] Rendering details for candidate:', candidateId);

    const candidate = getCandidateById(candidateId);
    if (!candidate) {
        console.error('[Candidates] Candidate not found:', candidateId);
        return;
    }

    const emptyState = document.getElementById('empty-state');
    const detailView = document.getElementById('candidate-detail');

    if (!emptyState || !detailView) {
        console.error('[Candidates] Detail view elements not found');
        return;
    }

    emptyState.style.display = 'none';
    detailView.style.display = 'block';

    const avatarSeed = Math.abs(candidate.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0));

    detailView.innerHTML = `
        <div class="detail-header">
            <div class="detail-header-top">
                <div class="detail-avatar">
                    <img src="https://picsum.photos/80?random=${avatarSeed}" alt="${escapeHTML(candidate.name)}">
                </div>
                <div class="detail-info">
                    <div class="detail-name">${escapeHTML(candidate.name)}</div>
                    <div class="detail-title">${escapeHTML(candidate.profile?.experience?.[0]?.title || 'No title')}</div>
                    <div class="detail-meta">
                        <span>📧 ${escapeHTML(candidate.email)}</span>
                        <span>📞 ${escapeHTML(candidate.phone)}</span>
                        <span>📍 ${escapeHTML(candidate.location)}</span>
                    </div>
                    ${candidate.aiCategory ? `
                        <div style="margin-top: 8px;">
                            <span class="badge ${getStatusBadgeClass(candidate.aiCategory)}">
                                ${getStatusIcon(candidate.aiCategory)} ${getStatusLabel(candidate.aiCategory)}
                            </span>
                        </div>
                    ` : ''}
                </div>
            </div>
            <div class="detail-actions">
                <button class="detail-action-btn primary" onclick="showShareReviewModal('${candidate.id}')">Share Review</button>
                <button class="detail-action-btn">Move to Category</button>
                <button class="detail-action-btn danger">Reject Candidate</button>
            </div>
        </div>

        ${candidate.aiEvaluation ? `
            <div class="detail-section ai-evaluation">
                <div class="detail-section-title">🤖 AI Evaluation</div>
                <div class="ai-score">
                    <div class="score-item">
                        <div class="score-value">${candidate.aiEvaluation.mustHaveScore}</div>
                        <div class="score-label">Must-Have Score</div>
                    </div>
                    <div class="score-item">
                        <div class="score-value">${candidate.aiEvaluation.niceToHaveScore}</div>
                        <div class="score-label">Nice-to-Have Score</div>
                    </div>
                </div>
                <div class="ai-reasoning">
                    <p><strong>Reasoning:</strong></p>
                    <p>${escapeHTML(candidate.aiEvaluation.reasoning)}</p>

                    ${candidate.aiEvaluation.strengths && candidate.aiEvaluation.strengths.length > 0 ? `
                        <p><strong>Strengths:</strong></p>
                        <ul class="ai-list">
                            ${candidate.aiEvaluation.strengths.map(s => `<li>${escapeHTML(s)}</li>`).join('')}
                        </ul>
                    ` : ''}

                    ${candidate.aiEvaluation.concerns && candidate.aiEvaluation.concerns.length > 0 ? `
                        <p><strong>Concerns:</strong></p>
                        <ul class="ai-list">
                            ${candidate.aiEvaluation.concerns.map(c => `<li>${escapeHTML(c)}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        ` : ''}

        <div class="detail-section">
            <div class="detail-section-title">📝 Summary</div>
            <div class="detail-section-content">
                ${escapeHTML(candidate.profile?.summary || 'No summary available')}
            </div>
        </div>

        <div class="detail-section">
            <div class="detail-section-title">💼 Experience</div>
            ${candidate.profile?.experience && candidate.profile.experience.length > 0 ?
                candidate.profile.experience.map(exp => `
                    <div class="experience-item">
                        <div class="experience-header">
                            <div>
                                <div class="experience-title">${escapeHTML(exp.title)}</div>
                                <div class="experience-company">${escapeHTML(exp.company)}</div>
                            </div>
                            <div class="experience-duration">${escapeHTML(exp.duration)}</div>
                        </div>
                        <div class="experience-description">${escapeHTML(exp.description)}</div>
                    </div>
                `).join('')
                : '<p>No experience listed</p>'
            }
        </div>

        <div class="detail-section">
            <div class="detail-section-title">🎓 Education</div>
            ${candidate.profile?.education && candidate.profile.education.length > 0 ?
                candidate.profile.education.map(edu => `
                    <div class="education-item">
                        <div class="education-header">
                            <div>
                                <div class="education-degree">${escapeHTML(edu.degree)}</div>
                                <div class="education-school">${escapeHTML(edu.school)}</div>
                            </div>
                            <div class="education-year">${escapeHTML(edu.year)}</div>
                        </div>
                        ${edu.details ? `<div style="margin-top: 4px; font-size: 13px; color: var(--text-secondary);">${escapeHTML(edu.details)}</div>` : ''}
                    </div>
                `).join('')
                : '<p>No education listed</p>'
            }
        </div>

        <div class="detail-section">
            <div class="detail-section-title">⚡ Skills</div>
            <div class="skills-list">
                ${candidate.profile?.skills && candidate.profile.skills.length > 0 ?
                    candidate.profile.skills.map(skill => `
                        <span class="skill-tag">${escapeHTML(skill)}</span>
                    `).join('')
                    : '<p>No skills listed</p>'
                }
            </div>
        </div>

        ${candidate.profile?.publications && candidate.profile.publications.length > 0 ? `
            <div class="detail-section">
                <div class="detail-section-title">📚 Publications</div>
                <ul class="ai-list">
                    ${candidate.profile.publications.map(pub => `<li>${escapeHTML(pub)}</li>`).join('')}
                </ul>
            </div>
        ` : ''}

        ${candidate.profile?.certifications && candidate.profile.certifications.length > 0 ? `
            <div class="detail-section">
                <div class="detail-section-title">🏆 Certifications</div>
                <ul class="ai-list">
                    ${candidate.profile.certifications.map(cert => `<li>${escapeHTML(cert)}</li>`).join('')}
                </ul>
            </div>
        ` : ''}
    `;
}

/**
 * Update candidate counts in filter section
 */
function updateCandidateCounts() {
    console.log('[Candidates] Updating candidate counts');

    const candidates = getAllCandidates();

    const totalCount = candidates.length;
    const qualifiedCount = candidates.filter(c => c.aiCategory === 'qualified').length;
    const pendingCount = candidates.filter(c => c.aiCategory === 'pending').length;
    const notQualifiedCount = candidates.filter(c => c.aiCategory === 'not_qualified').length;

    const totalCandidatesSpan = document.getElementById('total-candidates');
    const countAll = document.getElementById('count-all');
    const countQualified = document.getElementById('count-qualified');
    const countPending = document.getElementById('count-pending');
    const countNotQualified = document.getElementById('count-not-qualified');

    if (totalCandidatesSpan) totalCandidatesSpan.textContent = totalCount;
    if (countAll) countAll.textContent = totalCount;
    if (countQualified) countQualified.textContent = qualifiedCount;
    if (countPending) countPending.textContent = pendingCount;
    if (countNotQualified) countNotQualified.textContent = notQualifiedCount;

    console.log('[Candidates] Counts updated - Total:', totalCount, 'Qualified:', qualifiedCount, 'Pending:', pendingCount, 'Not Qualified:', notQualifiedCount);
}

/**
 * Initialize CSV import functionality
 */
function initCSVImport() {
    console.log('[Candidates] Initializing CSV import');

    const importBtn = document.getElementById('import-candidates-btn');
    const fileInput = document.getElementById('csv-file-input');

    if (importBtn && fileInput) {
        importBtn.addEventListener('click', () => {
            console.log('[Candidates] Import button clicked');
            fileInput.click();
        });

        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (file) {
                console.log('[Candidates] File selected:', file.name);
                await handleCSVImport(file);
                fileInput.value = ''; // Reset input
            }
        });
    }
}

/**
 * Handle CSV file import
 * @param {File} file - CSV file
 */
async function handleCSVImport(file) {
    console.log('[Candidates] Importing CSV file:', file.name);

    try {
        const text = await file.text();
        const candidates = parseCSV(text);

        console.log('[Candidates] Parsed', candidates.length, 'candidates from CSV');

        // Replace MOCK_CANDIDATES array
        MOCK_CANDIDATES.length = 0;
        MOCK_CANDIDATES.push(...candidates);

        // Refresh UI
        renderCandidateList();
        updateCandidateCounts();

        alert(`✅ Successfully imported ${candidates.length} candidates from ${file.name}!`);
    } catch (error) {
        console.error('[Candidates] Error importing CSV:', error);
        alert('❌ Error importing CSV file. Please check the format and try again.');
    }
}

/**
 * Parse CSV text into candidate objects
 * @param {string} csvText - CSV file content
 * @returns {Array} Array of candidate objects
 */
function parseCSV(csvText) {
    console.log('[Candidates] Parsing CSV...');

    const lines = csvText.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());

    console.log('[Candidates] CSV Headers:', headers);

    const candidates = [];

    for (let i = 1; i < lines.length; i++) {
        // Skip empty lines
        if (!lines[i].trim()) continue;

        const values = lines[i].split(',').map(v => v.trim());

        const candidate = {
            id: `CAND-${String(i).padStart(3, '0')}`,
            name: values[headers.indexOf('name')] || `Candidate ${i}`,
            email: values[headers.indexOf('email')] || values[headers.indexOf('contact info')] || '',
            phone: values[headers.indexOf('phone')] || values[headers.indexOf('contact info')] || '',
            location: values[headers.indexOf('location')] || 'Unknown',
            source: 'Inbound',
            appliedDate: new Date().toISOString().split('T')[0],
            status: 'pending',
            aiCategory: null,
            aiEvaluation: null,
            fbrProfileId: values[headers.indexOf('fbr id')] || `CAND-${i}`,
            profile: {
                summary: values[headers.indexOf('resume')] || 'No summary available',
                experience: [{
                    company: values[headers.indexOf('current company')] || 'Unknown',
                    title: values[headers.indexOf('title')] || 'Unknown',
                    duration: 'Present',
                    description: values[headers.indexOf('resume')] || ''
                }],
                education: [],
                skills: [],
                certifications: [],
                publications: []
            },
            resume: {
                url: '',
                text: values[headers.indexOf('resume')] || ''
            }
        };

        candidates.push(candidate);
        console.log(`[Candidates] Parsed candidate ${i}: ${candidate.name}`);
    }

    console.log('[Candidates] CSV parsing complete. Total candidates:', candidates.length);
    return candidates;
}

console.log('[Candidates] Candidates module loaded successfully');
