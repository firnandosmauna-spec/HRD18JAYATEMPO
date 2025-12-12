import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import ModuleLayout from '@/components/layout/ModuleLayout';
import { 
  Package, 
  Plus, 
  Search, 
  Filter,
  MoreVertical,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Warehouse,
  ShoppingCart,
  Truck,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const navItems = [
  { label: 'Dashboard', href: '/inventory', icon: Package },
  { label: 'Produk', href: '/inventory/products', icon: Package },
  { label: 'Stok Masuk', href: '/inventory/stock-in', icon: ArrowDownRight },
  { label: 'Stok Keluar', href: '/inventory/stock-out', icon: ArrowUpRight },
  { label: 'Gudang', href: '/inventory/warehouse', icon: Warehouse },
  { label: 'Laporan', href: '/inventory/reports', icon: BarChart3 },
];

// Mock data - Bahan Baku Bangunan Rumah
const products = [
  { id: 'PRD-001', name: 'Semen Portland 50kg', sku: 'SMN-PRT-50', category: 'Semen', stock: 450, minStock: 100, price: 75000, status: 'in-stock', unit: 'sak' },
  { id: 'PRD-002', name: 'Besi Beton 10mm', sku: 'BSI-BTN-10', category: 'Besi', stock: 85, minStock: 200, price: 125000, status: 'low-stock', unit: 'batang' },
  { id: 'PRD-003', name: 'Bata Merah Press', sku: 'BTA-MRH-01', category: 'Bata', stock: 12000, minStock: 3000, price: 1200, status: 'in-stock', unit: 'buah' },
  { id: 'PRD-004', name: 'Pasir Cor', sku: 'PSR-COR-01', category: 'Pasir', stock: 0, minStock: 50, price: 450000, status: 'out-of-stock', unit: 'm³' },
  { id: 'PRD-005', name: 'Keramik 40x40 Putih', sku: 'KRM-40-PTH', category: 'Keramik', stock: 650, minStock: 150, price: 65000, status: 'in-stock', unit: 'dus' },
  { id: 'PRD-006', name: 'Cat Tembok 5kg Putih', sku: 'CAT-TMB-5P', category: 'Cat', stock: 35, minStock: 50, price: 185000, status: 'low-stock', unit: 'kaleng' },
  { id: 'PRD-007', name: 'Pipa PVC 4 inch', sku: 'PPA-PVC-4', category: 'Pipa', stock: 280, minStock: 100, price: 95000, status: 'in-stock', unit: 'batang' },
  { id: 'PRD-008', name: 'Kawat Bendrat', sku: 'KWT-BDR-01', category: 'Kawat', stock: 120, minStock: 50, price: 28000, status: 'in-stock', unit: 'kg' },
  { id: 'PRD-009', name: 'Triplek 9mm', sku: 'TPK-9MM-01', category: 'Kayu', stock: 45, minStock: 30, price: 165000, status: 'in-stock', unit: 'lembar' },
  { id: 'PRD-010', name: 'Genteng Metal', sku: 'GTG-MTL-01', category: 'Atap', stock: 520, minStock: 200, price: 85000, status: 'in-stock', unit: 'lembar' },
];

// Kategori bahan bangunan
const productCategories = [
  'Semen',
  'Besi',
  'Bata',
  'Pasir',
  'Keramik',
  'Cat',
  'Pipa',
  'Kawat',
  'Kayu',
  'Atap',
  'Kaca',
  'Listrik',
  'Sanitasi',
];

// Satuan produk
const productUnits = [
  'sak',
  'batang',
  'buah',
  'm³',
  'dus',
  'kaleng',
  'kg',
  'lembar',
  'meter',
  'roll',
  'set',
];

const stockMovements = [
  { id: 'SM-001', date: '2024-01-28', product: 'Semen Portland 50kg', type: 'in', quantity: 200, reference: 'PO-2024-001', notes: 'Pembelian dari supplier' },
  { id: 'SM-002', date: '2024-01-28', product: 'Besi Beton 10mm', type: 'out', quantity: 50, reference: 'SO-2024-045', notes: 'Pengiriman ke proyek A' },
  { id: 'SM-003', date: '2024-01-27', product: 'Bata Merah Press', type: 'in', quantity: 5000, reference: 'PO-2024-002', notes: 'Restok gudang' },
  { id: 'SM-004', date: '2024-01-27', product: 'Keramik 40x40 Putih', type: 'out', quantity: 100, reference: 'SO-2024-044', notes: 'Penjualan toko' },
  { id: 'SM-005', date: '2024-01-26', product: 'Cat Tembok 5kg Putih', type: 'out', quantity: 25, reference: 'SO-2024-043', notes: 'Pengiriman ke proyek B' },
];

const stats = [
  { label: 'Total Produk', value: 1248, icon: Package, change: '+24' },
  { label: 'Stok Rendah', value: 15, icon: AlertTriangle, change: '+3', warning: true },
  { label: 'Stok Masuk', value: 156, icon: TrendingUp, change: '+12%' },
  { label: 'Stok Keluar', value: 89, icon: TrendingDown, change: '+8%' },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function InventoryDashboard() {
  const [showAddProductDialog, setShowAddProductDialog] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    sku: '',
    category: '',
    stock: '',
    minStock: '',
    price: '',
    unit: '',
  });

  const handleAddProduct = () => {
    // In a real app, this would save to database
    console.log('Adding product:', newProduct);
    setShowAddProductDialog(false);
    setNewProduct({
      name: '',
      sku: '',
      category: '',
      stock: '',
      minStock: '',
      price: '',
      unit: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C1C1E]">Dashboard Persediaan</h1>
          <p className="text-muted-foreground font-body">Kelola stok dan inventaris bahan bangunan</p>
        </div>
        <Dialog open={showAddProductDialog} onOpenChange={setShowAddProductDialog}>
          <DialogTrigger asChild>
            <Button className="bg-inventory hover:bg-inventory-dark font-body">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Produk
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Tambah Produk Baru</DialogTitle>
              <DialogDescription className="font-body">
                Tambahkan bahan baku bangunan ke inventaris
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name" className="font-body">Nama Produk</Label>
                <Input
                  id="name"
                  placeholder="Contoh: Semen Portland 50kg"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="font-body"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="sku" className="font-body">SKU</Label>
                  <Input
                    id="sku"
                    placeholder="SMN-PRT-50"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category" className="font-body">Kategori</Label>
                  <Select
                    value={newProduct.category}
                    onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                  >
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {productCategories.map((cat) => (
                        <SelectItem key={cat} value={cat} className="font-body">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="stock" className="font-body">Stok Awal</Label>
                  <Input
                    id="stock"
                    type="number"
                    placeholder="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="minStock" className="font-body">Stok Minimum</Label>
                  <Input
                    id="minStock"
                    type="number"
                    placeholder="10"
                    value={newProduct.minStock}
                    onChange={(e) => setNewProduct({ ...newProduct, minStock: e.target.value })}
                    className="font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="price" className="font-body">Harga (Rp)</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="75000"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="unit" className="font-body">Satuan</Label>
                  <Select
                    value={newProduct.unit}
                    onValueChange={(value) => setNewProduct({ ...newProduct, unit: value })}
                  >
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Pilih satuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {productUnits.map((unit) => (
                        <SelectItem key={unit} value={unit} className="font-body">
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddProductDialog(false)} className="font-body">
                Batal
              </Button>
              <Button onClick={handleAddProduct} className="bg-inventory hover:bg-inventory-dark font-body">
                Simpan Produk
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`border-gray-200 ${stat.warning ? 'border-l-4 border-l-orange-500' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl ${stat.warning ? 'bg-orange-100' : 'bg-inventory/10'} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.warning ? 'text-orange-600' : 'text-inventory'}`} />
                  </div>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-2xl font-bold text-[#1C1C1E]">{stat.value}</p>
                  <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Low Stock Alert */}
      <Card className="border-gray-200 border-l-4 border-l-orange-500">
        <CardHeader>
          <CardTitle className="font-display text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            Peringatan Stok Rendah
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.filter(p => p.status === 'low-stock' || p.status === 'out-of-stock').map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    product.status === 'out-of-stock' ? 'bg-red-100' : 'bg-orange-100'
                  }`}>
                    <Package className={`w-5 h-5 ${
                      product.status === 'out-of-stock' ? 'text-red-600' : 'text-orange-600'
                    }`} />
                  </div>
                  <div>
                    <p className="font-medium font-body text-[#1C1C1E]">{product.name}</p>
                    <p className="text-sm text-muted-foreground font-mono">{product.sku}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`font-mono font-semibold ${
                      product.status === 'out-of-stock' ? 'text-red-600' : 'text-orange-600'
                    }`}>
                      {product.stock} / {product.minStock}
                    </p>
                    <Progress 
                      value={(product.stock / product.minStock) * 100} 
                      className="w-24 h-2"
                    />
                  </div>
                  <Button size="sm" variant="outline" className="font-body">
                    Restok
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Stock Movements */}
      <Card className="border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-display text-lg">Pergerakan Stok Terbaru</CardTitle>
          <Button variant="ghost" size="sm" className="text-inventory font-body">
            Lihat Semua
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stockMovements.slice(0, 5).map((movement) => (
              <div key={movement.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    movement.type === 'in' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    {movement.type === 'in' ? (
                      <ArrowDownRight className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium font-body text-[#1C1C1E]">{movement.product}</p>
                    <p className="text-sm text-muted-foreground font-body">
                      {movement.reference} • {movement.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-mono font-semibold ${
                    movement.type === 'in' ? 'text-green-600' : 'text-blue-600'
                  }`}>
                    {movement.type === 'in' ? '+' : '-'}{movement.quantity} unit
                  </p>
                  <Badge variant="secondary" className="font-body text-xs">
                    {movement.type === 'in' ? 'Masuk' : 'Keluar'}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProductList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddProductDialog, setShowAddProductDialog] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    sku: '',
    category: '',
    stock: '',
    minStock: '',
    price: '',
    unit: '',
  });

  const handleAddProduct = () => {
    // In a real app, this would save to database
    console.log('Adding product:', newProduct);
    setShowAddProductDialog(false);
    setNewProduct({
      name: '',
      sku: '',
      category: '',
      stock: '',
      minStock: '',
      price: '',
      unit: '',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C1C1E]">Daftar Produk</h1>
          <p className="text-muted-foreground font-body">Kelola katalog bahan baku bangunan</p>
        </div>
        <Dialog open={showAddProductDialog} onOpenChange={setShowAddProductDialog}>
          <DialogTrigger asChild>
            <Button className="bg-inventory hover:bg-inventory-dark font-body">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Produk
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-display">Tambah Produk Baru</DialogTitle>
              <DialogDescription className="font-body">
                Tambahkan bahan baku bangunan ke inventaris
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name2" className="font-body">Nama Produk</Label>
                <Input
                  id="name2"
                  placeholder="Contoh: Semen Portland 50kg"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  className="font-body"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="sku2" className="font-body">SKU</Label>
                  <Input
                    id="sku2"
                    placeholder="SMN-PRT-50"
                    value={newProduct.sku}
                    onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category2" className="font-body">Kategori</Label>
                  <Select
                    value={newProduct.category}
                    onValueChange={(value) => setNewProduct({ ...newProduct, category: value })}
                  >
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {productCategories.map((cat) => (
                        <SelectItem key={cat} value={cat} className="font-body">
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="stock2" className="font-body">Stok Awal</Label>
                  <Input
                    id="stock2"
                    type="number"
                    placeholder="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="minStock2" className="font-body">Stok Minimum</Label>
                  <Input
                    id="minStock2"
                    type="number"
                    placeholder="10"
                    value={newProduct.minStock}
                    onChange={(e) => setNewProduct({ ...newProduct, minStock: e.target.value })}
                    className="font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="price2" className="font-body">Harga (Rp)</Label>
                  <Input
                    id="price2"
                    type="number"
                    placeholder="75000"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="font-mono"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="unit2" className="font-body">Satuan</Label>
                  <Select
                    value={newProduct.unit}
                    onValueChange={(value) => setNewProduct({ ...newProduct, unit: value })}
                  >
                    <SelectTrigger className="font-body">
                      <SelectValue placeholder="Pilih satuan" />
                    </SelectTrigger>
                    <SelectContent>
                      {productUnits.map((unit) => (
                        <SelectItem key={unit} value={unit} className="font-body">
                          {unit}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowAddProductDialog(false)} className="font-body">
                Batal
              </Button>
              <Button onClick={handleAddProduct} className="bg-inventory hover:bg-inventory-dark font-body">
                Simpan Produk
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari produk..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 font-body"
          />
        </div>
        <Button variant="outline" className="font-body">
          <Filter className="w-4 h-4 mr-2" />
          Filter
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="font-body">
          <TabsTrigger value="all">Semua ({products.length})</TabsTrigger>
          <TabsTrigger value="in-stock">Tersedia</TabsTrigger>
          <TabsTrigger value="low-stock">Stok Rendah</TabsTrigger>
          <TabsTrigger value="out-of-stock">Habis</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <Card className="border-gray-200">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-body">Produk</TableHead>
                    <TableHead className="font-body">SKU</TableHead>
                    <TableHead className="font-body">Kategori</TableHead>
                    <TableHead className="font-body">Stok</TableHead>
                    <TableHead className="font-body">Harga</TableHead>
                    <TableHead className="font-body">Status</TableHead>
                    <TableHead className="font-body text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-body font-medium">{product.name}</TableCell>
                      <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                      <TableCell className="font-body">{product.category}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono">{product.stock}</span>
                          <Progress 
                            value={Math.min((product.stock / product.minStock) * 100, 100)} 
                            className="w-16 h-2"
                          />
                        </div>
                      </TableCell>
                      <TableCell className="font-mono">{formatCurrency(product.price)}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={product.status === 'in-stock' ? 'default' : product.status === 'out-of-stock' ? 'destructive' : 'secondary'}
                          className="font-body"
                        >
                          {product.status === 'in-stock' ? 'Tersedia' : product.status === 'out-of-stock' ? 'Habis' : 'Stok Rendah'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="font-body">Lihat Detail</DropdownMenuItem>
                            <DropdownMenuItem className="font-body">Edit</DropdownMenuItem>
                            <DropdownMenuItem className="font-body">Tambah Stok</DropdownMenuItem>
                            <DropdownMenuItem className="font-body text-destructive">Hapus</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="in-stock" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.filter(p => p.status === 'in-stock').map((product) => (
              <Card key={product.id} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-inventory/10 rounded-xl flex items-center justify-center">
                      <Package className="w-6 h-6 text-inventory" />
                    </div>
                    <Badge className="bg-green-100 text-green-700 font-body">Tersedia</Badge>
                  </div>
                  <h3 className="font-medium font-body text-[#1C1C1E] mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground font-mono mb-4">{product.sku}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-lg font-bold text-[#1C1C1E]">{product.stock} unit</span>
                    <span className="font-mono text-sm text-muted-foreground">{formatCurrency(product.price)}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="low-stock" className="mt-6">
          <div className="space-y-4">
            {products.filter(p => p.status === 'low-stock').map((product) => (
              <Card key={product.id} className="border-gray-200 border-l-4 border-l-orange-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <AlertTriangle className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-medium font-body text-[#1C1C1E]">{product.name}</h3>
                        <p className="text-sm text-muted-foreground font-mono">{product.sku}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-mono font-semibold text-orange-600">
                          {product.stock} / {product.minStock} unit
                        </p>
                        <p className="text-xs text-muted-foreground font-body">Min. stok: {product.minStock}</p>
                      </div>
                      <Button className="bg-inventory hover:bg-inventory-dark font-body">
                        Restok
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="out-of-stock" className="mt-6">
          <div className="space-y-4">
            {products.filter(p => p.status === 'out-of-stock').map((product) => (
              <Card key={product.id} className="border-gray-200 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-medium font-body text-[#1C1C1E]">{product.name}</h3>
                        <p className="text-sm text-muted-foreground font-mono">{product.sku}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="destructive" className="font-body">Stok Habis</Badge>
                      <Button className="bg-red-600 hover:bg-red-700 font-body">
                        Pesan Sekarang
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-center h-[60vh]">
      <div className="text-center">
        <div className="w-16 h-16 bg-inventory/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Warehouse className="w-8 h-8 text-inventory" />
        </div>
        <h2 className="font-display text-xl font-bold text-[#1C1C1E] mb-2">{title}</h2>
        <p className="text-muted-foreground font-body">Halaman ini sedang dalam pengembangan</p>
      </div>
    </div>
  );
}

export default function InventoryModule() {
  return (
    <ModuleLayout moduleId="inventory" title="Persediaan" navItems={navItems}>
      <Routes>
        <Route index element={<InventoryDashboard />} />
        <Route path="products" element={<ProductList />} />
        <Route path="stock-in" element={<PlaceholderPage title="Stok Masuk" />} />
        <Route path="stock-out" element={<PlaceholderPage title="Stok Keluar" />} />
        <Route path="warehouse" element={<PlaceholderPage title="Manajemen Gudang" />} />
        <Route path="reports" element={<PlaceholderPage title="Laporan Persediaan" />} />
      </Routes>
    </ModuleLayout>
  );
}
