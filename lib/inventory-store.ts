import type { Product, Supplier, Movement } from "./types"

const STORAGE_KEYS = {
  PRODUCTS: "inventory_products",
  SUPPLIERS: "inventory_suppliers",
  MOVEMENTS: "inventory_movements",
}

export const inventoryStore = {
  // Products
  getProducts: (): Product[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS)
    return data ? JSON.parse(data) : []
  },

  saveProducts: (products: Product[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products))
  },

  addProduct: (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => {
    const products = inventoryStore.getProducts()
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    products.push(newProduct)
    inventoryStore.saveProducts(products)
    return newProduct
  },

  updateProduct: (id: string, updates: Partial<Product>) => {
    const products = inventoryStore.getProducts()
    const index = products.findIndex((p) => p.id === id)
    if (index !== -1) {
      products[index] = {
        ...products[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      }
      inventoryStore.saveProducts(products)
      return products[index]
    }
    return null
  },

  deleteProduct: (id: string) => {
    const products = inventoryStore.getProducts().filter((p) => p.id !== id)
    inventoryStore.saveProducts(products)
  },

  // Suppliers
  getSuppliers: (): Supplier[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.SUPPLIERS)
    return data ? JSON.parse(data) : []
  },

  saveSuppliers: (suppliers: Supplier[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEYS.SUPPLIERS, JSON.stringify(suppliers))
  },

  addSupplier: (supplier: Omit<Supplier, "id" | "createdAt">) => {
    const suppliers = inventoryStore.getSuppliers()
    const newSupplier: Supplier = {
      ...supplier,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    suppliers.push(newSupplier)
    inventoryStore.saveSuppliers(suppliers)
    return newSupplier
  },

  updateSupplier: (id: string, updates: Partial<Supplier>) => {
    const suppliers = inventoryStore.getSuppliers()
    const index = suppliers.findIndex((s) => s.id === id)
    if (index !== -1) {
      suppliers[index] = { ...suppliers[index], ...updates }
      inventoryStore.saveSuppliers(suppliers)
      return suppliers[index]
    }
    return null
  },

  deleteSupplier: (id: string) => {
    const suppliers = inventoryStore.getSuppliers().filter((s) => s.id !== id)
    inventoryStore.saveSuppliers(suppliers)
  },

  // Movements
  getMovements: (): Movement[] => {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.MOVEMENTS)
    return data ? JSON.parse(data) : []
  },

  saveMovements: (movements: Movement[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(STORAGE_KEYS.MOVEMENTS, JSON.stringify(movements))
  },

  addMovement: (movement: Omit<Movement, "id" | "date">) => {
    const movements = inventoryStore.getMovements()
    const newMovement: Movement = {
      ...movement,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    }
    movements.push(newMovement)
    inventoryStore.saveMovements(movements)

    // Update product stock
    const products = inventoryStore.getProducts()
    const product = products.find((p) => p.id === movement.productId)
    if (product) {
      const stockChange = movement.type === "entrada" ? movement.quantity : -movement.quantity
      inventoryStore.updateProduct(product.id, {
        stock: product.stock + stockChange,
      })
    }

    return newMovement
  },
}
