import axios from 'axios'

const API_BASE_URL = process.env.FRAMECRAFT_API_URL || 'https://framecraft.dev'

export interface VerifyTokenResponse {
  valid: boolean
  user: {
    id: string
    email: string
    subscription: {
      plan: string
      status: string
    }
  }
  expiresAt: string
}

export interface DownloadTemplatesResponse {
  templates: {
    [key: string]: {
      files: { [key: string]: string }
    }
  }
}

/**
 * Verify authentication token with API
 */
export async function verifyToken(token: string): Promise<VerifyTokenResponse> {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/api/auth/verify-token`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return { valid: false, user: null as any, expiresAt: '' }
    }
    throw error
  }
}

/**
 * Download premium templates from API
 */
export async function downloadPremiumTemplates(
  token: string,
  templates: string[]
): Promise<DownloadTemplatesResponse> {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/api/templates/download`,
      { templates },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        throw new Error('Authentication failed. Please check your token.')
      }
      if (error.response?.status === 403) {
        throw new Error('Your subscription does not include these templates.')
      }
    }
    throw error
  }
}
