/**
 * Web3Forms API Service
 * Handles form submissions to https://api.web3forms.com/submit
 */

export const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'bb418dc2-9272-41d7-b7b6-942556417291';

/**
 * Submit form payload to Web3Forms
 * @param {Record<string, any>} payload - Object containing form fields
 * @param {Object} options - Additional options like subject, from_name, etc.
 * @returns {Promise<{ success: boolean, message: string, data?: any }>}
 */
export async function submitToWeb3Forms(payload, options = {}) {
  try {
    const accessKey = options.access_key || WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      throw new Error('Web3Forms access key is missing. Please set VITE_WEB3FORMS_ACCESS_KEY in .env');
    }

    const requestBody = {
      access_key: accessKey,
      from_name: options.from_name || 'Roksh Samsthe Foundation Website',
      subject: options.subject || payload.subject || 'New Website Form Submission',
      ...payload,
    };

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      return {
        success: true,
        message: result.message || 'Form submitted successfully!',
        data: result,
      };
    } else {
      return {
        success: false,
        message: result.message || 'Failed to submit form. Please try again.',
        data: result,
      };
    }
  } catch (error) {
    console.error('Web3Forms submission error:', error);
    return {
      success: false,
      message: error.message || 'Network error occurred. Please check your connection and try again.',
    };
  }
}
