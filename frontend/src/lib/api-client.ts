/**
 * API 客户端工具
 * 用于与 Spring Boot 后端通信
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
  status?: string;
}

/**
 * 通用 API 请求函数
 */
async function apiRequest<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return { data };
  } catch (error) {
    console.error('API request failed:', error);
    return {
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Hello API
 */
export async function getHello(): Promise<ApiResponse<{ message: string; status: string }>> {
  return apiRequest<{ message: string; status: string }>('/hello');
}

/**
 * Health Check API
 */
export async function getHealth(): Promise<ApiResponse<{ status: string; service: string }>> {
  return apiRequest<{ status: string; service: string }>('/health');
}

/**
 * 导出 API 基础 URL（用于调试）
 */
export { API_BASE_URL };

