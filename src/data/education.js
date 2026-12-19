/**
 * @typedef {Object} EducationItem
 * @property {string} id
 * @property {string} institution
 * @property {string | null} degree
 * @property {string | null} department
 * @property {string | null} period
 * @property {string[]} highlights
 */

/**
 * Centralized education records.
 * Kept empty until verified degree, institution, and academic period details
 * are explicitly supplied by the owner.
 * @type {EducationItem[]}
 */
export const education = [];
