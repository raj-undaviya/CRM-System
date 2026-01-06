import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { sales as initialSales } from '../data/crmMockData';
import { Plus, Search, Eye, Download } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const Sales = () => {
  const { toast } = useToast();
  const [sales, setSales] = useState(initialSales);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [selectedSale, setSelectedSale] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  const filteredSales = sales.filter(sale =>
    sale.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sale.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
  const paidSales = sales.filter(s => s.paymentStatus === 'paid').reduce((sum, sale) => sum + sale.total, 0);
  const pendingSales = sales.filter(s => s.paymentStatus === 'pending').reduce((sum, sale) => sum + sale.total, 0);

  const handleAddSale = (e) => {
    e.preventDefault();
    toast({ title: "Sale added successfully!" });
    setIsAddOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sales Management</h1>
          <p className="text-gray-600 mt-1">Track daily sales and invoices</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus size={18} className="mr-2" />
              New Sale
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Create New Sale</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddSale} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Customer *</label>
                  <select className="w-full h-10 px-3 rounded-md border border-gray-300" required>
                    <option value="">Select Customer</option>
                    <option>ABC Manufacturing Ltd</option>
                    <option>XYZ Plastics Co</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date *</label>
                  <Input type="date" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Payment Method *</label>
                <select className="w-full h-10 px-3 rounded-md border border-gray-300" required>
                  <option>Cash</option>
                  <option>Bank Transfer</option>
                  <option>Credit</option>
                  <option>Cheque</option>
                </select>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Create Sale</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-1">Total Sales</p>
            <p className="text-3xl font-bold text-gray-900">₹{totalSales.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-1">Paid</p>
            <p className="text-3xl font-bold text-green-600">₹{paidSales.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-md">
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 mb-1">Pending</p>
            <p className="text-3xl font-bold text-orange-600">₹{pendingSales.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-md">
        <CardHeader>
          <div className="flex items-center space-x-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                placeholder="Search sales..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Invoice No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Customer</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Salesman</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSales.map((sale) => (
                  <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4 font-medium text-gray-900">{sale.invoiceNo}</td>
                    <td className="py-4 px-4 text-gray-700">{sale.customer}</td>
                    <td className="py-4 px-4 text-gray-700">{sale.date}</td>
                    <td className="py-4 px-4 text-gray-700">{sale.salesman}</td>
                    <td className="py-4 px-4 font-semibold text-gray-900">₹{sale.total.toLocaleString()}</td>
                    <td className="py-4 px-4">
                      <Badge className={sale.paymentStatus === 'paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}>
                        {sale.paymentStatus}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button size="sm" variant="ghost" onClick={() => { setSelectedSale(sale); setIsViewOpen(true); }}>
                          <Eye size={16} />
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Download size={16} />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* View Sale Dialog */}
      <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Sale Details</DialogTitle>
          </DialogHeader>
          {selectedSale && (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Invoice No</p>
                  <p className="font-semibold text-gray-900 mt-1">{selectedSale.invoiceNo}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-semibold text-gray-900 mt-1">{selectedSale.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Salesman</p>
                  <p className="font-semibold text-gray-900 mt-1">{selectedSale.salesman}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 mb-2">Items</p>
                <table className="w-full border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left py-2 px-3 text-sm font-semibold">Product</th>
                      <th className="text-right py-2 px-3 text-sm font-semibold">Qty</th>
                      <th className="text-right py-2 px-3 text-sm font-semibold">Rate</th>
                      <th className="text-right py-2 px-3 text-sm font-semibold">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedSale.items.map((item, idx) => (
                      <tr key={idx} className="border-t border-gray-200">
                        <td className="py-2 px-3 text-sm">{item.product}</td>
                        <td className="py-2 px-3 text-sm text-right">{item.quantity}</td>
                        <td className="py-2 px-3 text-sm text-right">₹{item.rate}</td>
                        <td className="py-2 px-3 text-sm text-right font-semibold">₹{item.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-700">Subtotal:</span>
                  <span className="font-semibold">₹{selectedSale.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Tax (18%):</span>
                  <span className="font-semibold">₹{selectedSale.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>₹{selectedSale.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Sales;