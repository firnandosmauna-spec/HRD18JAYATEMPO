import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import ModuleLayout from '@/components/layout/ModuleLayout';
import { 
  Calculator, 
  FileText, 
  BookOpen, 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  CreditCard,
  PieChart,
  Search,
  Filter,
  Plus,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Receipt
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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

const navItems = [
  { label: 'Dashboard', href: '/accounting', icon: Calculator },
  { label: 'Jurnal Umum', href: '/accounting/journal', icon: BookOpen },
  { label: 'Invoice', href: '/accounting/invoices', icon: FileText },
  { label: 'Pengeluaran', href: '/accounting/expenses', icon: CreditCard },
  { label: 'Laporan', href: '/accounting/reports', icon: PieChart },
];

// Mock data
const transactions = [
  { id: 'TRX-001', date: '2024-01-28', description: 'Penjualan Produk A', type: 'income', amount: 5500000, category: 'Penjualan', status: 'completed' },
  { id: 'TRX-002', date: '2024-01-28', description: 'Pembelian Bahan Baku', type: 'expense', amount: 2300000, category: 'Pembelian', status: 'completed' },
  { id: 'TRX-003', date: '2024-01-27', description: 'Pembayaran Gaji', type: 'expense', amount: 45000000, category: 'Gaji', status: 'completed' },
  { id: 'TRX-004', date: '2024-01-27', description: 'Penjualan Jasa Konsultasi', type: 'income', amount: 15000000, category: 'Jasa', status: 'completed' },
  { id: 'TRX-005', date: '2024-01-26', description: 'Biaya Listrik', type: 'expense', amount: 3500000, category: 'Utilitas', status: 'pending' },
];

const invoices = [
  { id: 'INV-2024-001', client: 'PT Maju Bersama', amount: 25000000, dueDate: '2024-02-15', status: 'unpaid', createdAt: '2024-01-15' },
  { id: 'INV-2024-002', client: 'CV Sukses Selalu', amount: 12500000, dueDate: '2024-02-10', status: 'paid', createdAt: '2024-01-10' },
  { id: 'INV-2024-003', client: 'PT Jaya Abadi', amount: 8750000, dueDate: '2024-02-20', status: 'unpaid', createdAt: '2024-01-20' },
  { id: 'INV-2024-004', client: 'UD Makmur Sentosa', amount: 5000000, dueDate: '2024-01-30', status: 'overdue', createdAt: '2024-01-01' },
  { id: 'INV-2024-005', client: 'PT Global Tech', amount: 35000000, dueDate: '2024-02-28', status: 'unpaid', createdAt: '2024-01-28' },
];

const journalEntries = [
  { id: 'JE-001', date: '2024-01-28', description: 'Penjualan tunai', debit: 'Kas', credit: 'Pendapatan Penjualan', amount: 5500000 },
  { id: 'JE-002', date: '2024-01-28', description: 'Pembelian bahan baku', debit: 'Persediaan', credit: 'Kas', amount: 2300000 },
  { id: 'JE-003', date: '2024-01-27', description: 'Pembayaran gaji karyawan', debit: 'Beban Gaji', credit: 'Kas', amount: 45000000 },
  { id: 'JE-004', date: '2024-01-27', description: 'Pendapatan jasa', debit: 'Piutang Usaha', credit: 'Pendapatan Jasa', amount: 15000000 },
];

const stats = [
  { label: 'Pendapatan Bulan Ini', value: 125000000, icon: TrendingUp, change: '+12%', positive: true },
  { label: 'Pengeluaran Bulan Ini', value: 78000000, icon: TrendingDown, change: '+5%', positive: false },
  { label: 'Laba Bersih', value: 47000000, icon: DollarSign, change: '+18%', positive: true },
  { label: 'Invoice Pending', value: 12, icon: FileText, change: '-3', positive: true },
];

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function AccountingDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C1C1E]">Dashboard Akuntansi</h1>
          <p className="text-muted-foreground font-body">Kelola keuangan dan pembukuan perusahaan</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="font-body">
            <FileText className="w-4 h-4 mr-2" />
            Buat Invoice
          </Button>
          <Button className="bg-accounting hover:bg-accounting-dark font-body">
            <Plus className="w-4 h-4 mr-2" />
            Transaksi Baru
          </Button>
        </div>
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
            <Card className="border-gray-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-accounting/10 flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-accounting-light" />
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`font-mono text-xs ${stat.positive ? 'text-green-600' : 'text-red-600'}`}
                  >
                    {stat.change}
                  </Badge>
                </div>
                <div className="mt-4">
                  <p className="font-mono text-2xl font-bold text-[#1C1C1E]">
                    {typeof stat.value === 'number' && stat.label !== 'Invoice Pending' 
                      ? formatCurrency(stat.value) 
                      : stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground font-body">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent Transactions */}
      <Card className="border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-display text-lg">Transaksi Terbaru</CardTitle>
          <Button variant="ghost" size="sm" className="text-accounting-light font-body">
            Lihat Semua
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.slice(0, 5).map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'income' ? (
                      <ArrowUpRight className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium font-body text-[#1C1C1E]">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground font-body">
                      {transaction.category} • {transaction.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-mono font-semibold ${
                    transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                  </p>
                  <Badge variant="secondary" className="font-body text-xs">
                    {transaction.status === 'completed' ? 'Selesai' : 'Pending'}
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

function JournalPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C1C1E]">Jurnal Umum</h1>
          <p className="text-muted-foreground font-body">Catat semua transaksi keuangan</p>
        </div>
        <Button className="bg-accounting hover:bg-accounting-dark font-body">
          <Plus className="w-4 h-4 mr-2" />
          Entri Baru
        </Button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari jurnal..."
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

      {/* Journal Table */}
      <Card className="border-gray-200">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-body">No. Jurnal</TableHead>
                <TableHead className="font-body">Tanggal</TableHead>
                <TableHead className="font-body">Keterangan</TableHead>
                <TableHead className="font-body">Debit</TableHead>
                <TableHead className="font-body">Kredit</TableHead>
                <TableHead className="font-body text-right">Jumlah</TableHead>
                <TableHead className="font-body text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {journalEntries.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell className="font-mono text-sm">{entry.id}</TableCell>
                  <TableCell className="font-mono text-sm">{entry.date}</TableCell>
                  <TableCell className="font-body">{entry.description}</TableCell>
                  <TableCell className="font-body">{entry.debit}</TableCell>
                  <TableCell className="font-body">{entry.credit}</TableCell>
                  <TableCell className="font-mono text-right">{formatCurrency(entry.amount)}</TableCell>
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
    </div>
  );
}

function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1C1C1E]">Invoice</h1>
          <p className="text-muted-foreground font-body">Kelola tagihan dan pembayaran</p>
        </div>
        <Button className="bg-accounting hover:bg-accounting-dark font-body">
          <Plus className="w-4 h-4 mr-2" />
          Buat Invoice
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="font-body">
          <TabsTrigger value="all">Semua</TabsTrigger>
          <TabsTrigger value="unpaid">Belum Dibayar ({invoices.filter(i => i.status === 'unpaid').length})</TabsTrigger>
          <TabsTrigger value="paid">Lunas</TabsTrigger>
          <TabsTrigger value="overdue">Jatuh Tempo</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <Card className="border-gray-200">
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-body">No. Invoice</TableHead>
                    <TableHead className="font-body">Klien</TableHead>
                    <TableHead className="font-body">Jumlah</TableHead>
                    <TableHead className="font-body">Jatuh Tempo</TableHead>
                    <TableHead className="font-body">Status</TableHead>
                    <TableHead className="font-body text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-mono text-sm">{invoice.id}</TableCell>
                      <TableCell className="font-body font-medium">{invoice.client}</TableCell>
                      <TableCell className="font-mono">{formatCurrency(invoice.amount)}</TableCell>
                      <TableCell className="font-mono text-sm">{invoice.dueDate}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={invoice.status === 'paid' ? 'default' : invoice.status === 'overdue' ? 'destructive' : 'secondary'}
                          className="font-body"
                        >
                          {invoice.status === 'paid' ? 'Lunas' : invoice.status === 'overdue' ? 'Jatuh Tempo' : 'Belum Dibayar'}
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
                            <DropdownMenuItem className="font-body">Kirim Reminder</DropdownMenuItem>
                            <DropdownMenuItem className="font-body">Tandai Lunas</DropdownMenuItem>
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

        <TabsContent value="unpaid" className="mt-6">
          <div className="space-y-4">
            {invoices.filter(i => i.status === 'unpaid').map((invoice) => (
              <Card key={invoice.id} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-sm text-muted-foreground">{invoice.id}</span>
                        <Badge variant="secondary" className="font-body">Belum Dibayar</Badge>
                      </div>
                      <h3 className="font-medium font-body text-[#1C1C1E]">{invoice.client}</h3>
                      <p className="text-sm text-muted-foreground font-body">
                        Jatuh tempo: {invoice.dueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xl font-bold text-[#1C1C1E]">{formatCurrency(invoice.amount)}</p>
                      <div className="flex gap-2 mt-2">
                        <Button variant="outline" size="sm" className="font-body">
                          Kirim Reminder
                        </Button>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 font-body">
                          Tandai Lunas
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="paid" className="mt-6">
          <div className="space-y-4">
            {invoices.filter(i => i.status === 'paid').map((invoice) => (
              <Card key={invoice.id} className="border-gray-200">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-sm text-muted-foreground">{invoice.id}</span>
                        <Badge className="bg-green-100 text-green-700 font-body">Lunas</Badge>
                      </div>
                      <h3 className="font-medium font-body text-[#1C1C1E]">{invoice.client}</h3>
                    </div>
                    <p className="font-mono text-xl font-bold text-[#1C1C1E]">{formatCurrency(invoice.amount)}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="overdue" className="mt-6">
          <div className="space-y-4">
            {invoices.filter(i => i.status === 'overdue').map((invoice) => (
              <Card key={invoice.id} className="border-gray-200 border-l-4 border-l-red-500">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-mono text-sm text-muted-foreground">{invoice.id}</span>
                        <Badge variant="destructive" className="font-body">Jatuh Tempo</Badge>
                      </div>
                      <h3 className="font-medium font-body text-[#1C1C1E]">{invoice.client}</h3>
                      <p className="text-sm text-red-600 font-body">
                        Jatuh tempo: {invoice.dueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xl font-bold text-red-600">{formatCurrency(invoice.amount)}</p>
                      <Button size="sm" className="mt-2 bg-red-600 hover:bg-red-700 font-body">
                        Kirim Reminder Segera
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
        <div className="w-16 h-16 bg-accounting/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Receipt className="w-8 h-8 text-accounting-light" />
        </div>
        <h2 className="font-display text-xl font-bold text-[#1C1C1E] mb-2">{title}</h2>
        <p className="text-muted-foreground font-body">Halaman ini sedang dalam pengembangan</p>
      </div>
    </div>
  );
}

export default function AccountingModule() {
  return (
    <ModuleLayout moduleId="accounting" title="Akuntansi" navItems={navItems}>
      <Routes>
        <Route index element={<AccountingDashboard />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="invoices" element={<InvoicesPage />} />
        <Route path="expenses" element={<PlaceholderPage title="Pengeluaran" />} />
        <Route path="reports" element={<PlaceholderPage title="Laporan Keuangan" />} />
      </Routes>
    </ModuleLayout>
  );
}
