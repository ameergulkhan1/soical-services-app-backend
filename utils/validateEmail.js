/**
 * @description Validates and normalizes email addresses
 * @param {string} email - Email address to validate
 * @returns {Object} { isValid: boolean, normalized: string }
 */
export const validateEmail = (email) => {
  if (!email || typeof email !== "string") {
    return { isValid: false, normalized: "" };
  }

  const normalized = email.trim().toLowerCase();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  
  return {
    isValid: regex.test(normalized),
    normalized
  };
};
