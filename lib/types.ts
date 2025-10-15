export interface Product {
  id: string
  name: string
  sku: string
  description: string
  category: string
  price: number
  stock: number
  minStock: number
  supplierId: string
  createdAt: string
  updatedAt: string
}

export interface Supplier {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  address: string
  createdAt: string
}

export interface Movement {
  id: string
  productId: string
  type: "entrada" | "salida"
  quantity: number
  reason: string
  reference: string
  date: string
  userId: string
  notes?: string
}

export interface InventoryStats {
  totalProducts: number
  totalValue: number
  lowStockProducts: number
  totalMovements: number
}
