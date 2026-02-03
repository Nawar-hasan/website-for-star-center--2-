'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowRight, Plus, Edit, Trash2, Save, X } from 'lucide-react'

interface Product {
  id: string
  name: string
  category: string
  description: string
  specs: string[]
  colors: string[]
  price: number
  is_active: boolean
}

export default function ProductsManagement() {
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'كابلات',
    description: '',
    specs: [],
    colors: [],
    price: 1.0,
    is_active: true,
  })

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }
    fetchProducts()
  }, [router])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      const url = editingId ? '/api/products' : '/api/products'
      const method = editingId ? 'PUT' : 'POST'
      const body = editingId ? { ...formData, id: editingId } : formData

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      if (response.ok) {
        await fetchProducts()
        setEditingId(null)
        setIsAdding(false)
        setFormData({
          name: '',
          category: 'كابلات',
          description: '',
          specs: [],
          colors: [],
          price: 1.0,
          is_active: true,
        })
      }
    } catch (error) {
      console.error('Error saving product:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return

    try {
      const response = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchProducts()
      }
    } catch (error) {
      console.error('Error deleting product:', error)
    }
  }

  const startEdit = (product: Product) => {
    setEditingId(product.id)
    setFormData(product)
    setIsAdding(false)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setIsAdding(false)
    setFormData({
      name: '',
      category: 'كابلات',
      description: '',
      specs: [],
      colors: [],
      price: 1.0,
      is_active: true,
    })
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">جاري التحميل...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard">
              <Button variant="outline" size="icon">
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">إدارة المنتجات</h1>
          </div>
          <Button onClick={() => setIsAdding(true)} disabled={isAdding || editingId !== null}>
            <Plus className="w-4 h-4 ml-2" />
            إضافة منتج
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Add/Edit Form */}
        {(isAdding || editingId) && (
          <Card className="p-6 mb-8 bg-card/80 backdrop-blur-xl border-primary/20">
            <h2 className="text-xl font-bold mb-6">
              {editingId ? 'تعديل المنتج' : 'إضافة منتج جديد'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">اسم المنتج</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="مثال: كابلات كهربائية 1.5mm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">التصنيف</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="كابلات">كابلات</option>
                  <option value="أسلاك">أسلاك</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">الوصف</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="وصف المنتج..."
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">المواصفات (افصل بفواصل)</label>
                <Input
                  value={formData.specs?.join(', ')}
                  onChange={(e) =>
                    setFormData({ ...formData, specs: e.target.value.split(',').map((s) => s.trim()) })
                  }
                  placeholder="مقاس: 1.5mm, طول: 100م"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">الألوان (افصل بفواصل)</label>
                <Input
                  value={formData.colors?.join(', ')}
                  onChange={(e) =>
                    setFormData({ ...formData, colors: e.target.value.split(',').map((s) => s.trim()) })
                  }
                  placeholder="أحمر, أزرق, أصفر"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-6">
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 ml-2" />
                حفظ
              </Button>
              <Button variant="outline" onClick={cancelEdit}>
                <X className="w-4 h-4 ml-2" />
                إلغاء
              </Button>
            </div>
          </Card>
        )}

        {/* Products List */}
        <div className="grid grid-cols-1 gap-4">
          {products.map((product) => (
            <Card key={product.id} className="p-6 hover:shadow-lg transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-xl font-bold">{product.name}</h3>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                      {product.category}
                    </span>
                    {product.is_active && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600">
                        نشط
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-3">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {product.specs?.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded-md text-xs bg-secondary/10 text-secondary"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.colors?.map((color, i) => (
                      <span key={i} className="px-2 py-1 rounded-md text-xs bg-accent text-accent-foreground">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => startEdit(product)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDelete(product.id)}
                    className="hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
