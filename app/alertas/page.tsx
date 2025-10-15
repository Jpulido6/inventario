"use client"

import { useInventory } from "@/hooks/use-inventory"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Package } from "lucide-react"
import Link from "next/link"

export default function AlertasPage() {
  const { products } = useInventory()

  const outOfStock = products.filter((p) => p.stock === 0)
  const lowStock = products.filter((p) => p.stock > 0 && p.stock <= p.minStock)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Alertas de Inventario</h2>
        <p className="text-muted-foreground">Productos que requieren atención inmediata</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700 dark:text-red-400">
              <AlertTriangle className="h-5 w-5" />
              Sin Stock ({outOfStock.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {outOfStock.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay productos sin stock</p>
            ) : (
              <div className="space-y-3">
                {outOfStock.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between rounded-lg border border-red-200 bg-background p-3 dark:border-red-900"
                  >
                    <div>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        SKU: {product.sku} • Categoría: {product.category}
                      </p>
                    </div>
                    <Badge variant="destructive">0 unidades</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-900 dark:bg-yellow-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
              <Package className="h-5 w-5" />
              Stock Bajo ({lowStock.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            {lowStock.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay productos con stock bajo</p>
            ) : (
              <div className="space-y-3">
                {lowStock.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between rounded-lg border border-yellow-200 bg-background p-3 dark:border-yellow-900"
                  >
                    <div>
                      <p className="font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">
                        SKU: {product.sku} • Mínimo: {product.minStock}
                      </p>
                    </div>
                    <Badge variant="secondary">{product.stock} unidades</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader>
          <CardTitle>Acciones Recomendadas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="font-medium text-foreground">Revisar productos sin stock</p>
              <p className="text-sm text-muted-foreground">Contacta a tus proveedores para reabastecer</p>
            </div>
            <Link href="/proveedores">
              <Button variant="outline">Ver Proveedores</Button>
            </Link>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="font-medium text-foreground">Registrar nuevas entradas</p>
              <p className="text-sm text-muted-foreground">Actualiza el inventario con nuevas compras</p>
            </div>
            <Link href="/movimientos">
              <Button variant="outline">Registrar Movimiento</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
