"use client"

import { useInventory } from "@/hooks/use-inventory"
import { StatCard } from "@/components/stat-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, DollarSign, AlertTriangle, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  const { products, movements, stats } = useInventory()

  // Get recent movements
  const recentMovements = movements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)

  // Get low stock products
  const lowStockProducts = products.filter((p) => p.stock <= p.minStock).slice(0, 5)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h2>
        <p className="text-muted-foreground">Resumen general del inventario</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Productos"
          value={stats.totalProducts}
          icon={Package}
          description="Productos registrados"
        />
        <StatCard
          title="Valor Total"
          value={`$${stats.totalValue.toLocaleString()}`}
          icon={DollarSign}
          description="Valor del inventario"
        />
        <StatCard
          title="Stock Bajo"
          value={stats.lowStockProducts}
          icon={AlertTriangle}
          description="Productos con stock mínimo"
        />
        <StatCard
          title="Movimientos"
          value={stats.totalMovements}
          icon={TrendingUp}
          description="Total de transacciones"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-foreground">Movimientos Recientes</CardTitle>
            <Link href="/historial">
              <Button variant="ghost" size="sm">
                Ver todos
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {recentMovements.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay movimientos registrados</p>
            ) : (
              <div className="space-y-3">
                {recentMovements.map((movement) => {
                  const product = products.find((p) => p.id === movement.productId)
                  return (
                    <div
                      key={movement.id}
                      className="flex items-center justify-between border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800"
                    >
                      <div className="flex items-center gap-3">
                        {movement.type === "entrada" ? (
                          <ArrowUpRight className="h-4 w-4 text-green-600" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-red-600" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-foreground">{product?.name || "Producto eliminado"}</p>
                          <p className="text-xs text-muted-foreground">{movement.reason}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">
                          {movement.type === "entrada" ? "+" : "-"}
                          {movement.quantity}
                        </p>
                        <p className="text-xs text-muted-foreground">{new Date(movement.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-foreground">Alertas de Stock Bajo</CardTitle>
            <Link href="/alertas">
              <Button variant="ghost" size="sm">
                Ver todas
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {lowStockProducts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay productos con stock bajo</p>
            ) : (
              <div className="space-y-3">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center justify-between border-b border-zinc-100 pb-3 last:border-0 dark:border-zinc-800"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{product.name}</p>
                      <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant={product.stock === 0 ? "destructive" : "secondary"} className="text-xs">
                        {product.stock} unidades
                      </Badge>
                      <p className="text-xs text-muted-foreground">Mín: {product.minStock}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
