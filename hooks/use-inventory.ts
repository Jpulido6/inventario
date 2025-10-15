"use client"

import { useState, useEffect } from "react"
import type { Product, Supplier, Movement, InventoryStats } from "@/lib/types"
import { inventoryStore } from "@/lib/inventory-store"

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([])
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [movements, setMovements] = useState<Movement[]>([])
  const [stats, setStats] = useState<InventoryStats>({
    totalProducts: 0,
    totalValue: 0,
    lowStockProducts: 0,
    totalMovements: 0,
  })

  const loadData = () => {
    const loadedProducts = inventoryStore.getProducts()
    const loadedSuppliers = inventoryStore.getSuppliers()
    const loadedMovements = inventoryStore.getMovements()

    setProducts(loadedProducts)
    setSuppliers(loadedSuppliers)
    setMovements(loadedMovements)

    // Calculate stats
    const totalValue = loadedProducts.reduce((sum, p) => sum + p.price * p.stock, 0)
    const lowStockProducts = loadedProducts.filter((p) => p.stock <= p.minStock).length

    setStats({
      totalProducts: loadedProducts.length,
      totalValue,
      lowStockProducts,
      totalMovements: loadedMovements.length,
    })
  }

  useEffect(() => {
    loadData()
  }, [])

  return {
    products,
    suppliers,
    movements,
    stats,
    refresh: loadData,
  }
}
