"use client";

const MOCK_EMAIL = "admin@salon.com";
const MOCK_PASSWORD = "admin123";

export function validateLogin(email: string, password: string): boolean {
  return email === MOCK_EMAIL && password === MOCK_PASSWORD;
}
