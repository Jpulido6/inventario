"use client"

import { useState } from "react"
import { useInventory } from "@/hooks/use-inventory"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, ArrowUpRight, ArrowDownRight } from "lucide-react"

export default function HistorialPage() {
  const { products, movements } = useInventory()
  const [searchTerm, setSearchTerm] = useState("")

  const sortedMovements = [...movements].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const filteredMovements = sortedMovements.filter((movement) => {
    const product = products.find((p) => p.id === movement.productId)
    return (
      product?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movement.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movement.reference.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-foreground">Historial de Movimientos</h2>
        <p className="text-muted-foreground">Registro completo de todas las transacciones</p>
      </div>

      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar en historial..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Cantidad</TableHead>
                <TableHead>Motivo</TableHead>
                <TableHead>Referencia</TableHead>
                <TableHead>Notas</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMovements.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center">
                    No se encontraron movimientos
                  </TableCell>
                </TableRow>
              ) : (
                filteredMovements.map((movement) => {
                  const product = products.find((p) => p.id === movement.productId)
                  return (
                    <TableRow key={movement.id}>
                      <TableCell className="text-sm">
                        {new Date(movement.date).toLocaleString("es-ES", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </TableCell>
                      <TableCell>
                        {movement.type === "entrada" ? (
                          <Badge variant="outline" className="gap-1 border-green-600 text-green-600">
                            <ArrowUpRight className="h-3 w-3" />
                            Entrada
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="gap-1 border-red-600 text-red-600">
                            <ArrowDownRight className="h-3 w-3" />
                            Salida
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="font-medium">{product?.name || "Producto eliminado"}</TableCell>
                      <TableCell>
                        <span className={movement.type === "entrada" ? "text-green-600" : "text-red-600"}>
                          {movement.type === "entrada" ? "+" : "-"}
                          {movement.quantity}
                        </span>
                      </TableCell>
                      <TableCell>{movement.reason}</TableCell>
                      <TableCell className="font-mono text-sm">{movement.reference}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{movement.notes || "-"}</TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
