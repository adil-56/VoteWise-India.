/**
 * Civic Information API Service
 * Google Civic Information API integration for real election data.
 */

import { handleError } from '../validation/errorHandler.js';

const BASE_URL = 'https://www.googleapis.com/civicinfo/v2';
let civicApiKey = null;

export function initCivicApi(apiKey) {
  civicApiKey = apiKey;
  return !!apiKey;
}

export function isCivicReady() {
  return civicApiKey !== null;
}

/**
 * Get voter info for an address.
 * @param {string} address
 * @param {string} [electionId]
 */
export async function getVoterInfo(address, electionId) {
  if (!civicApiKey) throw new Error('Civic API is not initialized.');

  const params = new URLSearchParams({ address, key: civicApiKey });
  if (electionId) params.set('electionId', electionId);

  try {
    const response = await fetch(`${BASE_URL}/voterinfo?${params}`);
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw Object.assign(new Error(errorData.error?.message || `HTTP ${response.status}`), {
        status: response.status,
      });
    }
    return await response.json();
  } catch (error) {
    const handled = handleError(error, 'Civic API getVoterInfo');
    throw new Error(handled.userMessage);
  }
}

export async function getElections() {
  if (!civicApiKey) throw new Error('Civic API is not initialized.');

  try {
    const response = await fetch(`${BASE_URL}/elections?key=${civicApiKey}`);
    if (!response.ok) {
      throw Object.assign(new Error(`HTTP ${response.status}`), { status: response.status });
    }
    const data = await response.json();
    return data.elections || [];
  } catch (error) {
    const handled = handleError(error, 'Civic API getElections');
    throw new Error(handled.userMessage);
  }
}

/**
 * Format voter info into a readable summary.
 */
export function formatVoterInfo(voterInfo) {
  const parts = [];

  if (voterInfo.election) {
    parts.push(`**Election:** ${voterInfo.election.name} (${voterInfo.election.electionDay})`);
  }

  if (voterInfo.pollingLocations?.length > 0) {
    parts.push('\n**Polling Locations:**');
    voterInfo.pollingLocations.slice(0, 3).forEach((loc) => {
      const { line1, city, state, zip } = loc.address;
      parts.push(`- ${loc.name || 'Station'} — ${line1}, ${city}, ${state} ${zip}`);
      if (loc.pollingHours) parts.push(`  Hours: ${loc.pollingHours}`);
    });
  }

  if (voterInfo.earlyVoteSites?.length > 0) {
    parts.push('\n**Early Vote Sites:**');
    voterInfo.earlyVoteSites.slice(0, 3).forEach((site) => {
      const { line1, city, state, zip } = site.address;
      parts.push(`- ${site.name || 'Site'} — ${line1}, ${city}, ${state} ${zip}`);
    });
  }

  return parts.length > 0 
    ? parts.join('\n') 
    : 'No election data is currently available for this address. This may mean there is no upcoming election, or data has not yet been published.';
}

export function getCivicKeyFromEnv() {
  return import.meta.env?.VITE_CIVIC_API_KEY || null;
}
