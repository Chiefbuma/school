// Utility functions for API responses
export const createApiResponse = <T>(data: T, message: string = "Success") => {
  return {
    success: true,
    data,
    message,
    statusCode: 200,
  };
};

export const createApiError = (message: string, statusCode: number = 400, details?: any) => {
  return {
    success: false,
    error: message,
    statusCode,
    details,
  };
};

// Array utility functions
export const formatPhone = (phone: string): string => {
  return phone.replace(/\D/g, "");
};

export const formatCurrency = (amount: number, currency: string = "KES"): string => {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency,
  }).format(amount);
};

export const generateAdmissionNumber = (year: string, index: number): string => {
  return `ADM-${year}-${String(index).padStart(5, "0")}`;
};

export const generateInvoiceNumber = (year: string, month: string, index: number): string => {
  return `INV-${year}${month}${String(index).padStart(4, "0")}`;
};

// Validation helpers
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  const phoneRegex = /^(\+?254|0)?[0-9]{9}$/;
  return phoneRegex.test(phone.replace(/\D/g, ""));
};
