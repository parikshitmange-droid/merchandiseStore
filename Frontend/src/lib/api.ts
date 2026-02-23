const API = '/api';

function headers(adminKey?: string): HeadersInit {
  const h: HeadersInit = { 'Content-Type': 'application/json' };
  if (adminKey) (h as Record<string, string>)['x-admin-key'] = adminKey;
  return h;
}

export interface ApiProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'boys' | 'girls' | 'teachers';
  subcategory: string;
  fabric: string;
  colors: string[];
  sizes: string[];
  description?: string;
  createdAt?: string;
}

export interface ApiStudent {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
}

export async function fetchProducts(): Promise<ApiProduct[]> {
  const res = await fetch(`${API}/products`);
  if (!res.ok) return [];
  return res.json();
}

export async function addProduct(
  body: Partial<ApiProduct> & { name: string; price: number; image: string; category: string; subcategory: string; fabric: string },
  adminKey: string
): Promise<{ product: ApiProduct; notification: { sent: number; failed: number } }> {
  const res = await fetch(`${API}/products`, {
    method: 'POST',
    headers: headers(adminKey),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || res.statusText);
  }
  return res.json();
}

export async function fetchStudents(adminKey: string): Promise<ApiStudent[]> {
  const res = await fetch(`${API}/students`, { headers: headers(adminKey) });
  if (!res.ok) return [];
  return res.json();
}

export async function addStudent(
  body: { email: string; name?: string },
  adminKey: string
): Promise<ApiStudent> {
  const res = await fetch(`${API}/students`, {
    method: 'POST',
    headers: headers(adminKey),
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || res.statusText);
  }
  return res.json();
}
