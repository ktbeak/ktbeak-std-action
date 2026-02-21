/**
 * GAS 백엔드와 통신하는 서버 사이드 서비스
 */

export interface StudentAction {
  번호: string;
  이름: string;
  행동: string;
}

export interface GasResponse {
  success: boolean;
  data?: StudentAction[];
  message?: string;
}

export async function analyzeBehavior(text: string): Promise<GasResponse> {
  const gasUrl = process.env.GAS_URL;
  const authKey = process.env.APP_AUTH_KEY;

  if (!gasUrl || !authKey) {
    throw new Error('GAS_URL or APP_AUTH_KEY is not defined in environment variables.');
  }

  try {
    const response = await fetch(gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text,
        authKey,
      }),
    });

    if (!response.ok) {
      throw new Error(`GAS Request failed with status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error calling GAS:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}
