const API_BASE_URL = 'http://localhost:4500/api';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('auth_token');
    }
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  private async request<T = any>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      };
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  removeToken() {
    this.token = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  // ---------- AUTH ----------
  async login(email: string, password: string) {
    const response = await this.request('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data?.token) {
      this.setToken(response.data.token);
    }

    return response;
  }

  async register(userData: {
    full_name: string;
    email: string;
    phone: string;
    password: string;
    role?: string;
  }) {
    return this.request('/users/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout() {
    this.removeToken();
    return { success: true };
  }

  async getProfile() {
    // 🔑 backend should expose GET /users/me
    return this.request('/users/me');
  }

  // ---------- USERS ----------
  async getAllUsers() {
    return this.request('/users');
  }

  async updateUser(id: number, userData: Partial<any>) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // ---------- DESIGNS ----------
  async getDesigns() {
    return this.request('/designs');
  }

  async createDesign(designData: {
    name: string;
    description: string;
    price: number;
    image_url?: string;
  }) {
    return this.request('/designs', {
      method: 'POST',
      body: JSON.stringify(designData),
    });
  }

  async updateDesign(id: number, designData: Partial<any>) {
    return this.request(`/designs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(designData),
    });
  }

  async deleteDesign(id: number) {
    return this.request(`/designs/${id}`, {
      method: 'DELETE',
    });
  }

  // ---------- CLIENT MATERIALS ----------
  async getClientMaterials(filters?: { user_id?: number }) {
    const queryParams = new URLSearchParams();
    if (filters?.user_id) {
      queryParams.append('user_id', filters.user_id.toString());
    }
    const query = queryParams.toString();
    return this.request(`/materials${query ? `?${query}` : ''}`);
  }

  async createClientMaterial(materialData: {
    material_name: string;
    material_description?: string;
    image_url?: string;
  }) {
    return this.request('/materials', {
      method: 'POST',
      body: JSON.stringify(materialData),
    });
  }

  async deleteClientMaterial(id: number) {
    return this.request(`/materials/${id}`, {
      method: 'DELETE',
    });
  }

  // ---------- ORDERS ----------
  async getOrders(filters?: { status?: string; user_id?: number; order_type?: string }) {
    const queryParams = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }
    const query = queryParams.toString();
    return this.request(`/orders${query ? `?${query}` : ''}`);
  }

  async createOrder(orderData: {
    design_id?: number;
    material_id?: number;
    order_type: 'sewing' | 'purchase';
    total_price: number;
  }) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async updateOrderStatus(orderId: number, status: string, notes?: string) {
    return this.request(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, notes }),
    });
  }

  async getOrderUpdates(orderId: number) {
    return this.request(`/orders/${orderId}/updates`);
  }
}

export const api = new ApiClient(API_BASE_URL);
export type { ApiResponse };
