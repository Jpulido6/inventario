"use client"

import type React from "react"

import { useState } from "react"
import { useInventory } from "@/hooks/use-inventory"
import { inventoryStore } from "@/lib/inventory-store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Textarea } from "@/components/ui/textarea"

export default function MovimientosPage() {
  const { products, refresh } = useInventory()
  const { toast } = useToast()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formData, setFormData] = useState({
    productId: "",
    type: "entrada" as "entrada" | "salida",
    quantity: "",
    reason: "",
    reference: "",
    notes: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const product = products.find((p) => p.id === formData.productId)
    if (!product) {
      toast({
        title: "Error",
        description: "Producto no encontrado",
        variant: "destructive",
      })
      return
    }

    const quantity = Number.parseInt(formData.quantity)
    if (formData.type === "salida" && quantity > product.stock) {
      toast({
        title: "Error",
        description: "No hay suficiente stock disponible",
        variant: "destructive",
      })
      return
    }

    inventoryStore.addMovement({
      productId: formData.productId,
      type: formData.type,
      quantity,
      reason: formData.reason,
      reference: formData.reference,
      userId: "admin",
      notes: formData.notes,
    })

    toast({
      title: "Movimiento registrado",
      description: `${formData.type === "entrada" ? "Entrada" : "Salida"} registrada correctamente`,
    })

    refresh()
    setIsDialogOpen(false)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      productId: "",
      type: "entrada",
      quantity: "",
      reason: "",
      reference: "",
      notes: "",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground">Movimientos</h2>
          <p className="text-muted-foreground">Registra entradas y salidas de inventario</p>
        </div>
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open)
            if (!open) resetForm()
          }}
        >
          <DialogTrigger asChild>
            <Button className="gap-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:hover:bg-zinc-200">
              <Plus className="h-4 w-4" />
              Nuevo Movimiento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Movimiento</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="productId">Producto</Label>
                <select
                  id="productId"
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                  required
                >
                  <option value="">Seleccionar producto</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} - Stock: {product.stock}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label>Tipo de Movimiento</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="entrada"
                      checked={formData.type === "entrada"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as "entrada",
                        })
                      }
                      className="h-4 w-4"
                    />
                    <span className="flex items-center gap-2">
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                      Entrada
                    </span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="salida"
                      checked={formData.type === "salida"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          type: e.target.value as "salida",
                        })
                      }
                      className="h-4 w-4"
                    />
                    <span className="flex items-center gap-2">
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                      Salida
                    </span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Cantidad</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="1"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reference">Referencia</Label>
                  <Input
                    id="reference"
                    placeholder="Ej: Factura #123"
                    value={formData.reference}
                    onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Motivo</Label>
                <Input
                  id="reason"
                  placeholder="Ej: Compra, Venta, Devolución"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notas (opcional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">Registrar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-3 dark:bg-green-900/20">
                <ArrowUpRight className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">Registrar Entrada</h3>
                <p className="text-sm text-muted-foreground">Compras, devoluciones de clientes, ajustes positivos</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Las entradas incrementan el stock disponible del producto seleccionado.
            </p>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-100 p-3 dark:bg-red-900/20">
                <ArrowDownRight className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground">Registrar Salida</h3>
                <p className="text-sm text-muted-foreground">Ventas, devoluciones a proveedores, ajustes negativos</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Las salidas disminuyen el stock disponible del producto seleccionado.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
