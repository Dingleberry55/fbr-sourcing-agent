// ai-filter.js - AI-powered candidate filtering logic

console.log('[AI-Filter] Loading AI filtering module...');

/**
 * System prompt for candidate evaluation
 */
const CANDIDATE_EVALUATION_SYSTEM_PROMPT = `You are an expert technical recruiter evaluating candidates for a specific role.

You will be given:
1. MUST HAVE requirements (hard requirements - candidate must meet ALL of these)
2. NICE TO HAVE requirements (preferred qualifications - these are bonus points)
3. A candidate's full profile including resume, experience, education, and skills

You must evaluate the candidate and respond with a valid JSON object (no markdown, just pure JSON):

{
  "category": "qualified" | "pending" | "not_qualified",
  "reasoning": "Brief explanation of your decision (2-3 sentences)",
  "mustHaveScore": 0-100,
  "niceToHaveScore": 0-100,
  "strengths": ["strength1", "strength2", "strength3"],
  "concerns": ["concern1", "concern2"]
}

**Categorization Rules:**
- "qualified" = meets ALL must-haves + at least 50% of nice-to-haves
- "pending" = meets ALL must-haves but less than 50% of nice-to-haves
- "not_qualified" = missing any must-have requirements

**Scoring:**
- mustHaveScore: 0-100 based on how well they meet must-have requirements
- niceToHaveScore: 0-100 based on how well they meet nice-to-have requirements

Be thorough, fair, and objective in your evaluation.`;

/**
 * Build candidate profile summary for AI evaluation
 * @param {Object} candidate - Candidate object
 * @returns {string} Formatted profile summary
 */
function buildCandidateProfileForAI(candidate) {
    console.log('[AI-Filter] Building profile summary for candidate:', candidate.name);

    const { profile, education, skills } = candidate.profile || {};

    let summary = `Candidate: ${candidate.name}\n`;
    summary += `Location: ${candidate.location}\n`;
    summary += `\nSUMMARY:\n${profile?.summary || 'No summary available'}\n`;

    summary += `\nEXPERIENCE:\n`;
    if (profile?.experience && profile.experience.length > 0) {
        profile.experience.forEach(exp => {
            summary += `- ${exp.title} at ${exp.company} (${exp.duration})\n`;
            summary += `  ${exp.description}\n`;
        });
    } else {
        summary += 'No experience listed\n';
    }

    summary += `\nEDUCATION:\n`;
    if (profile?.education && profile.education.length > 0) {
        profile.education.forEach(edu => {
            summary += `- ${edu.degree} from ${edu.school} (${edu.year})\n`;
            if (edu.details) {
                summary += `  ${edu.details}\n`;
            }
        });
    } else {
        summary += 'No education listed\n';
    }

    summary += `\nSKILLS:\n`;
    if (profile?.skills && profile.skills.length > 0) {
        summary += profile.skills.join(', ') + '\n';
    } else {
        summary += 'No skills listed\n';
    }

    if (profile?.publications && profile.publications.length > 0) {
        summary += `\nPUBLICATIONS:\n`;
        profile.publications.forEach(pub => {
            summary += `- ${pub}\n`;
        });
    }

    if (profile?.certifications && profile.certifications.length > 0) {
        summary += `\nCERTIFICATIONS:\n`;
        profile.certifications.forEach(cert => {
            summary += `- ${cert}\n`;
        });
    }

    console.log('[AI-Filter] Profile summary built successfully');
    return summary;
}

/**
 * Evaluate a single candidate using AI
 * @param {Object} candidate - Candidate to evaluate
 * @param {string} mustHave - Must have requirements
 * @param {string} niceToHave - Nice to have requirements
 * @returns {Promise<Object>} Evaluation result
 */
async function evaluateCandidate(candidate, mustHave, niceToHave) {
    console.log('[AI-Filter] Evaluating candidate:', candidate.name);
    console.log('[AI-Filter] Must have:', mustHave);
    console.log('[AI-Filter] Nice to have:', niceToHave);

    const candidateProfile = buildCandidateProfileForAI(candidate);

    const userPrompt = `MUST HAVE REQUIREMENTS:
${mustHave}

NICE TO HAVE REQUIREMENTS:
${niceToHave}

CANDIDATE PROFILE:
${candidateProfile}

Evaluate this candidate and return your assessment as a JSON object.`;

    console.log('[AI-Filter] Sending evaluation request to API...');

    try {
        const response = await chatCompletion({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: CANDIDATE_EVALUATION_SYSTEM_PROMPT },
                { role: 'user', content: userPrompt }
            ],
            maxTokens: 1000,
            temperature: 0.3
        });

        const content = extractContent(response);
        console.log('[AI-Filter] Raw AI response:', content);

        // Parse JSON from response (handle markdown code blocks if present)
        let jsonStr = content.trim();
        if (jsonStr.startsWith('```json')) {
            jsonStr = jsonStr.replace(/```json\n?/g, '').replace(/\n?```/g, '');
        } else if (jsonStr.startsWith('```')) {
            jsonStr = jsonStr.replace(/```\n?/g, '').replace(/\n?```/g, '');
        }

        const evaluation = JSON.parse(jsonStr);
        console.log('[AI-Filter] Parsed evaluation:', evaluation);

        return evaluation;
    } catch (error) {
        console.error('[AI-Filter] Error evaluating candidate:', error);
        throw error;
    }
}

/**
 * Evaluate all candidates in batch
 * @param {Array} candidates - Array of candidates to evaluate
 * @param {string} mustHave - Must have requirements
 * @param {string} niceToHave - Nice to have requirements
 * @param {Function} progressCallback - Callback for progress updates
 * @returns {Promise<Array>} Array of evaluated candidates
 */
async function evaluateAllCandidates(candidates, mustHave, niceToHave, progressCallback) {
    console.log('[AI-Filter] Starting batch evaluation of', candidates.length, 'candidates');

    const results = [];

    for (let i = 0; i < candidates.length; i++) {
        const candidate = candidates[i];
        console.log(`[AI-Filter] Processing candidate ${i + 1} of ${candidates.length}`);

        if (progressCallback) {
            progressCallback(i + 1, candidates.length, candidate.name);
        }

        try {
            const evaluation = await evaluateCandidate(candidate, mustHave, niceToHave);

            // Update candidate with evaluation results
            const updatedCandidate = {
                ...candidate,
                aiCategory: evaluation.category,
                aiEvaluation: {
                    reasoning: evaluation.reasoning,
                    mustHaveScore: evaluation.mustHaveScore,
                    niceToHaveScore: evaluation.niceToHaveScore,
                    strengths: evaluation.strengths || [],
                    concerns: evaluation.concerns || []
                }
            };

            // Update in data store
            updateCandidate(candidate.id, {
                aiCategory: evaluation.category,
                aiEvaluation: updatedCandidate.aiEvaluation
            });

            results.push(updatedCandidate);

            console.log(`[AI-Filter] Candidate ${candidate.name} evaluated as: ${evaluation.category}`);
        } catch (error) {
            console.error(`[AI-Filter] Failed to evaluate candidate ${candidate.name}:`, error);

            // Add candidate with error state
            results.push({
                ...candidate,
                aiCategory: 'error',
                aiEvaluation: {
                    reasoning: 'Failed to evaluate candidate',
                    mustHaveScore: 0,
                    niceToHaveScore: 0,
                    strengths: [],
                    concerns: ['Evaluation failed']
                }
            });
        }
    }

    console.log('[AI-Filter] Batch evaluation complete');
    console.log('[AI-Filter] Results summary:', {
        qualified: results.filter(c => c.aiCategory === 'qualified').length,
        pending: results.filter(c => c.aiCategory === 'pending').length,
        not_qualified: results.filter(c => c.aiCategory === 'not_qualified').length,
        errors: results.filter(c => c.aiCategory === 'error').length
    });

    return results;
}

console.log('[AI-Filter] AI filtering module loaded successfully');
