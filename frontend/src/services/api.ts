import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';

// Configuration
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Define API response types
interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

interface AuthResponse {
  user: {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    user_type: string;
  };
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  stats?: any;
}

interface RefreshTokenResponse {
  accessToken: string;
  expiresIn: string;
}

// Storage keys
const ACCESS_TOKEN_KEY = 'accessToken';
const REFRESH_TOKEN_KEY = 'refreshToken';
const USER_DATA_KEY = 'userData';

class ApiService {
  private api: AxiosInstance;
  private isRefreshing = false;
  private failedRequests: Array<{
    resolve: (value?: any) => void;
    reject: (reason?: any) => void;
  }> = [];

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        const token = this.getAccessToken();
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        return response;
      },
      async (error) => {
        const originalRequest = error.config;

        // If error is 401 and not a login request, try to refresh token
        if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/login')) {
          if (this.isRefreshing) {
            // If already refreshing, queue the request
            return new Promise((resolve, reject) => {
              this.failedRequests.push({ resolve, reject });
            })
              .then((token) => {
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return axios(originalRequest);
              })
              .catch((err) => {
                return Promise.reject(err);
              });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const newAccessToken = await this.refreshAccessToken();
            
            // Retry original request
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
            
            // Process queued requests
            this.failedRequests.forEach((request) => request.resolve(newAccessToken));
            this.failedRequests = [];
            
            return axios(originalRequest);
          } catch (refreshError) {
            // Refresh failed - logout user
            this.failedRequests.forEach((request) => request.reject(refreshError));
            this.failedRequests = [];
            this.clearAuthData();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          } finally {
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  // Token management
  public setAccessToken(token: string): void {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }

  public getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  public setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  }

  public getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }

  public setUserData(userData: any): void {
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
  }

  public getUserData(): any {
    const data = localStorage.getItem(USER_DATA_KEY);
    return data ? JSON.parse(data) : null;
  }

  public clearAuthData(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);
  }

  // Token refresh
  private async refreshAccessToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    try {
      const response = await axios.post<ApiResponse<RefreshTokenResponse>>(
        `${API_URL}/auth/refresh-token`,
        { refreshToken }
      );

      if (response.data.success && response.data.data?.accessToken) {
        this.setAccessToken(response.data.data.accessToken);
        return response.data.data.accessToken;
      } else {
        throw new Error(response.data.error || 'Failed to refresh token');
      }
    } catch (error) {
      this.clearAuthData();
      throw error;
    }
  }

  // Check if token is expired
  public isTokenExpired(): boolean {
    const token = this.getAccessToken();
    if (!token) return true;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      return payload.exp < currentTime;
    } catch {
      return true;
    }
  }

  // Auth API calls
  public async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/login', {
      email,
      password,
    });

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken, user } = response.data.data;
      this.setAccessToken(accessToken);
      this.setRefreshToken(refreshToken);
      this.setUserData(user);
      return response.data.data;
    }

    throw new Error(response.data.error || 'Login failed');
  }

  public async register(userData: {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    confirm_password: string;
    phone_number?: string;
    address?: string;
    date_of_birth?: string;
    country_code?: string;
  }): Promise<AuthResponse> {
    const response = await this.api.post<ApiResponse<AuthResponse>>('/auth/register', userData);

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken, user } = response.data.data;
      this.setAccessToken(accessToken);
      this.setRefreshToken(refreshToken);
      this.setUserData(user);
      return response.data.data;
    }

    throw new Error(response.data.error || 'Registration failed');
  }

  public async forgotPassword(email: string): Promise<void> {
    const response = await this.api.post<ApiResponse>('/auth/forgot-password', { email });

    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to send reset email');
    }
  }

  public async resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<void> {
    const response = await this.api.post<ApiResponse>('/auth/reset-password', {
      token,
      newPassword,
      confirmPassword,
    });

    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to reset password');
    }
  }

  public async logout(): Promise<void> {
    try {
      await this.api.post('/auth/logout');
    } finally {
      this.clearAuthData();
    }
  }

  // User API calls
  public async getUserProfile(): Promise<any> {
    const response = await this.api.get<ApiResponse>('/users/profile');
    return response.data.data;
  }

  public async updateUserProfile(profileData: any): Promise<any> {
    const response = await this.api.put<ApiResponse>('/users/profile', profileData);
    return response.data.data;
  }

  // Card API calls
  public async getUserCards(): Promise<any[]> {
    const response = await this.api.get<ApiResponse<any[]>>('/cards');
    return response.data.data || [];
  }

  public async createCard(cardData: {
    card_type: 'visa' | 'mastercard' | 'PayPal' | 'Momo' | 'UBA';
    card_name?: string;
    currency?: string;
    spending_limit?: number;
    initial_balance?: number;
  }): Promise<any> {
    const response = await this.api.post<ApiResponse>('/cards', cardData);
    return response.data.data;
  }

  public async updateCard(cardId: number, updateData: any): Promise<any> {
    const response = await this.api.put<ApiResponse>(`/cards/${cardId}`, updateData);
    return response.data.data;
  }

  public async toggleCardActive(cardId: number): Promise<any> {
    const response = await this.api.patch<ApiResponse>(`/cards/${cardId}/toggle`);
    return response.data.data;
  }

  public async deleteCard(cardId: number): Promise<void> {
    await this.api.delete<ApiResponse>(`/cards/${cardId}`);
  }

  // Transaction API calls
  public async getUserTransactions(filters?: {
    startDate?: string;
    endDate?: string;
    type?: 'credit' | 'debit';
    status?: 'completed' | 'pending' | 'failed';
    category?: string;
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<any[]> {
    const response = await this.api.get<ApiResponse<any[]>>('/transactions', {
      params: filters,
    });
    return response.data.data || [];
  }

  public async getTransactionStats(period: 'day' | 'week' | 'month' | 'year' = 'month'): Promise<any> {
    const response = await this.api.get<ApiResponse>(`/transactions/stats?period=${period}`);
    return response.data.data;
  }

  // Generic API methods
  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.get<ApiResponse<T>>(url, config);
    return response.data.data as T;
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.post<ApiResponse<T>>(url, data, config);
    return response.data.data as T;
  }

  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.put<ApiResponse<T>>(url, data, config);
    return response.data.data as T;
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.delete<ApiResponse<T>>(url, config);
    return response.data.data as T;
  }
}

export const apiService = new ApiService();