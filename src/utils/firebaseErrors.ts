const errorMessages: Record<string, string> = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/user-not-found': 'No account found with this email address.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your connection.',
  'auth/internal-error': 'Something went wrong. Please try again.',
};

export function getAuthErrorMessage(errorCode: string): string {
  return errorMessages[errorCode] || 'An unexpected error occurred. Please try again.';
}
