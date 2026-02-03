'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LayoutDashboard, Package, Phone, LogOut, Plus } from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState({
    totalProducts: 0,
    activeProducts: 0,
  })

  useEffect(() => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('admin_logged_in')
    if (!isLoggedIn) {
      router.push('/admin/login')
      return
    }

    // Fetch stats
    fetchStats()
  }, [router])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/products')
      const products = await response.json()
      setStats({
        totalProducts: products.length,
        activeProducts: products.filter((p: any) => p.is_active).length,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('admin_logged_in')
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-xl bg-background/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">لوحة التحكم</h1>
              <p className="text-sm text-muted-foreground">مركز النجم</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="w-4 h-4 ml-2" />
            تسجيل الخروج
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المنتجات</p>
                <p className="text-3xl font-bold text-primary mt-1">{stats.totalProducts}</p>
              </div>
              <Package className="w-12 h-12 text-primary/50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">المنتجات النشطة</p>
                <p className="text-3xl font-bold text-secondary mt-1">{stats.activeProducts}</p>
              </div>
              <Package className="w-12 h-12 text-secondary/50" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-border/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">معلومات الاتصال</p>
                <p className="text-3xl font-bold mt-1">11</p>
              </div>
              <Phone className="w-12 h-12 text-primary/50" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/dashboard/products">
            <Card className="p-6 hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-primary/5 border-primary/20 group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Package className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">إدارة المنتجات</h3>
                  <p className="text-sm text-muted-foreground">
                    إضافة وتعديل وحذف المنتجات
                  </p>
                </div>
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </Card>
          </Link>

          <Link href="/admin/dashboard/contact">
            <Card className="p-6 hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-secondary/5 border-secondary/20 group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                  <Phone className="w-8 h-8 text-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">معلومات الاتصال</h3>
                  <p className="text-sm text-muted-foreground">
                    تحديث معلومات التواصل والعنوان
                  </p>
                </div>
                <Plus className="w-6 h-6 text-muted-foreground group-hover:text-secondary transition-colors" />
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
