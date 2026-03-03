/**
 * Form Validation Functions
 * Validation logic for forms throughout the application
 */

import { VALIDATION } from "./constants";

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

/**
 * Validate email address
 */
export const validateEmail = (email: string): ValidationResult => {
  if (!email) {
    return { isValid: false, error: "Email is required" };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "Please enter a valid email address" };
  }

  return { isValid: true };
};

/**
 * Validate password
 */
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return { isValid: false, error: "Password is required" };
  }

  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return {
      isValid: false,
      error: `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters`,
    };
  }

  return { isValid: true };
};

/**
 * Validate password match
 */
export const validatePasswordMatch = (
  password: string,
  confirmPassword: string,
): ValidationResult => {
  if (password !== confirmPassword) {
    return { isValid: false, error: "Passwords do not match" };
  }

  return { isValid: true };
};

/**
 * Validate full name
 */
export const validateFullName = (name: string): ValidationResult => {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: "Full name is required" };
  }

  if (name.trim().length < 2) {
    return { isValid: false, error: "Name must be at least 2 characters" };
  }

  return { isValid: true };
};

/**
 * Validate age
 */
export const validateAge = (age: number | string): ValidationResult => {
  const ageNum = typeof age === "string" ? parseInt(age, 10) : age;

  if (isNaN(ageNum)) {
    return { isValid: false, error: "Please enter a valid age" };
  }

  if (ageNum < VALIDATION.MIN_AGE) {
    return {
      isValid: false,
      error: `You must be at least ${VALIDATION.MIN_AGE} years old`,
    };
  }

  if (ageNum > VALIDATION.MAX_AGE) {
    return { isValid: false, error: "Please enter a valid age" };
  }

  return { isValid: true };
};

/**
 * Validate bio
 */
export const validateBio = (bio: string): ValidationResult => {
  if (!bio || bio.trim().length === 0) {
    return { isValid: false, error: "Bio is required" };
  }

  if (bio.length > VALIDATION.BIO_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Bio must be less than ${VALIDATION.BIO_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true };
};

/**
 * Validate quest title
 */
export const validateQuestTitle = (title: string): ValidationResult => {
  if (!title || title.trim().length === 0) {
    return { isValid: false, error: "Quest title is required" };
  }

  if (title.length < 10) {
    return { isValid: false, error: "Title must be at least 10 characters" };
  }

  if (title.length > VALIDATION.QUEST_TITLE_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Title must be less than ${VALIDATION.QUEST_TITLE_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true };
};

/**
 * Validate quest description
 */
export const validateQuestDescription = (
  description: string,
): ValidationResult => {
  if (!description || description.trim().length === 0) {
    return { isValid: false, error: "Description is required" };
  }

  if (description.length < 50) {
    return {
      isValid: false,
      error: "Please provide a detailed description (at least 50 characters)",
    };
  }

  if (description.length > VALIDATION.QUEST_DESCRIPTION_MAX_LENGTH) {
    return {
      isValid: false,
      error: `Description must be less than ${VALIDATION.QUEST_DESCRIPTION_MAX_LENGTH} characters`,
    };
  }

  return { isValid: true };
};

/**
 * Validate payment amount
 */
export const validatePayment = (payment: number | string): ValidationResult => {
  const paymentNum =
    typeof payment === "string" ? parseFloat(payment) : payment;

  if (isNaN(paymentNum)) {
    return { isValid: false, error: "Please enter a valid payment amount" };
  }

  if (paymentNum <= 0) {
    return { isValid: false, error: "Payment must be greater than 0" };
  }

  if (paymentNum > 10000) {
    return { isValid: false, error: "Payment cannot exceed $10,000" };
  }

  return { isValid: true };
};

/**
 * Validate deadline date
 */
export const validateDeadline = (deadline: string | Date): ValidationResult => {
  const deadlineDate =
    typeof deadline === "string" ? new Date(deadline) : deadline;
  const now = new Date();

  if (isNaN(deadlineDate.getTime())) {
    return { isValid: false, error: "Please enter a valid date" };
  }

  if (deadlineDate < now) {
    return { isValid: false, error: "Deadline must be in the future" };
  }

  return { isValid: true };
};

/**
 * Validate required field
 */
export const validateRequired = (
  value: string | number | boolean | null | undefined,
  fieldName: string,
): ValidationResult => {
  if (value === null || value === undefined || value === "") {
    return { isValid: false, error: `${fieldName} is required` };
  }

  return { isValid: true };
};

/**
 * Validate array not empty
 */
export const validateArrayNotEmpty = (
  arr: any[],
  fieldName: string,
): ValidationResult => {
  if (!arr || arr.length === 0) {
    return { isValid: false, error: `Please add at least one ${fieldName}` };
  }

  return { isValid: true };
};
