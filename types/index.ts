export interface User {
  id: number;
  full_name: string;
  email: string;
  phone?: string;
  role: 'client' | 'admin' | 'tailor';
  created_at: string;
}

export interface Design {
  id: number;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  created_at: string;
}

export interface ClientMaterial {
  id: number;
  user_id: number;
  material_name: string;
  material_description?: string;
  image_url?: string;
  created_at: string;
  user?: User;
}

export interface Order {
  id: number;
  user_id: number;
  design_id?: number;
  material_id?: number;
  order_type: 'sewing' | 'purchase';
  status: 'pending' | 'in_progress' | 'sewn' | 'completed' | 'cancelled';
  total_price?: number;
  created_at: string;
  user?: User;
  design?: Design;
  material?: ClientMaterial;
}

export interface OrderUpdate {
  id: number;
  order_id: number;
  status: string;
  notes?: string;
  updated_at: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: {
    full_name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}