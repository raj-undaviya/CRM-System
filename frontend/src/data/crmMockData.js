// Sample data for CRM application

export const users = [
  {
    id: '1',
    name: 'Super Admin',
    email: 'superadmin@vapiplastics.com',
    role: 'super_admin',
    password: 'superadmin123'
  },
  {
    id: '2',
    name: 'Admin User',
    email: 'admin@vapiplastics.com',
    role: 'admin',
    password: 'admin123'
  },
  {
    id: '3',
    name: 'Manager User',
    email: 'manager@vapiplastics.com',
    role: 'manager',
    password: 'manager123'
  },
  {
    id: '4',
    name: 'Salesman John',
    email: 'john@vapiplastics.com',
    role: 'staff',
    password: 'staff123'
  }
];

export const customers = [
  {
    id: '1',
    name: 'ABC Manufacturing Ltd',
    contactPerson: 'Rajesh Kumar',
    email: 'rajesh@abcmfg.com',
    phone: '+91 98765 12345',
    address: 'Vapi Industrial Estate, Gujarat',
    status: 'active',
    type: 'wholesale',
    creditLimit: 500000,
    outstandingAmount: 125000,
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'XYZ Plastics Co',
    contactPerson: 'Amit Patel',
    email: 'amit@xyzplastics.com',
    phone: '+91 98765 67890',
    address: 'Daman Industrial Area',
    status: 'active',
    type: 'retail',
    creditLimit: 250000,
    outstandingAmount: 0,
    createdAt: '2024-02-20'
  },
  {
    id: '3',
    name: 'PQR Industries',
    contactPerson: 'Suresh Shah',
    email: 'suresh@pqr.com',
    phone: '+91 98765 11111',
    address: 'Mumbai, Maharashtra',
    status: 'inactive',
    type: 'wholesale',
    creditLimit: 750000,
    outstandingAmount: 320000,
    createdAt: '2023-11-10'
  }
];

export const leads = [
  {
    id: '1',
    companyName: 'New Ventures Pvt Ltd',
    contactPerson: 'Vikram Singh',
    email: 'vikram@newventures.com',
    phone: '+91 98765 22222',
    source: 'Website',
    status: 'new',
    priority: 'high',
    assignedTo: 'Salesman John',
    expectedValue: 350000,
    notes: 'Interested in bulk plastic containers',
    nextFollowUp: '2025-01-10',
    createdAt: '2025-01-05'
  },
  {
    id: '2',
    companyName: 'Global Traders',
    contactPerson: 'Priya Sharma',
    email: 'priya@globaltraders.com',
    phone: '+91 98765 33333',
    source: 'Referral',
    status: 'contacted',
    priority: 'medium',
    assignedTo: 'Salesman John',
    expectedValue: 180000,
    notes: 'Follow up next week',
    nextFollowUp: '2025-01-12',
    createdAt: '2025-01-03'
  }
];

export const sales = [
  {
    id: '1',
    invoiceNo: 'INV-2025-001',
    customer: 'ABC Manufacturing Ltd',
    customerId: '1',
    date: '2025-01-05',
    items: [
      { product: 'Plastic Container 50L', quantity: 100, rate: 450, amount: 45000 },
      { product: 'Plastic Drum 200L', quantity: 50, rate: 1200, amount: 60000 }
    ],
    subtotal: 105000,
    tax: 18900,
    total: 123900,
    paymentStatus: 'paid',
    paymentMethod: 'Bank Transfer',
    salesman: 'Salesman John',
    salesmanId: '4'
  },
  {
    id: '2',
    invoiceNo: 'INV-2025-002',
    customer: 'XYZ Plastics Co',
    customerId: '2',
    date: '2025-01-06',
    items: [
      { product: 'Plastic Crate', quantity: 200, rate: 180, amount: 36000 },
      { product: 'Storage Box', quantity: 150, rate: 220, amount: 33000 }
    ],
    subtotal: 69000,
    tax: 12420,
    total: 81420,
    paymentStatus: 'pending',
    paymentMethod: 'Credit',
    salesman: 'Salesman John',
    salesmanId: '4'
  }
];

export const inventory = [
  {
    id: '1',
    productName: 'Plastic Container 50L',
    sku: 'PC-50L-001',
    category: 'Containers',
    currentStock: 450,
    minStock: 200,
    maxStock: 1000,
    unit: 'Pieces',
    costPrice: 380,
    sellingPrice: 450,
    supplier: 'Polymer Suppliers Ltd',
    lastRestocked: '2025-01-01',
    status: 'in_stock'
  },
  {
    id: '2',
    productName: 'Plastic Drum 200L',
    sku: 'PD-200L-002',
    category: 'Drums',
    currentStock: 120,
    minStock: 100,
    maxStock: 500,
    unit: 'Pieces',
    costPrice: 980,
    sellingPrice: 1200,
    supplier: 'Polymer Suppliers Ltd',
    lastRestocked: '2024-12-28',
    status: 'in_stock'
  },
  {
    id: '3',
    productName: 'Plastic Crate',
    sku: 'PCR-001',
    category: 'Crates',
    currentStock: 75,
    minStock: 150,
    maxStock: 800,
    unit: 'Pieces',
    costPrice: 145,
    sellingPrice: 180,
    supplier: 'Industrial Plastics Co',
    lastRestocked: '2024-12-15',
    status: 'low_stock'
  },
  {
    id: '4',
    productName: 'Storage Box',
    sku: 'SB-001',
    category: 'Boxes',
    currentStock: 0,
    minStock: 100,
    maxStock: 600,
    unit: 'Pieces',
    costPrice: 175,
    sellingPrice: 220,
    supplier: 'Industrial Plastics Co',
    lastRestocked: '2024-11-20',
    status: 'out_of_stock'
  }
];

export const campaigns = [
  {
    id: '1',
    name: 'January Sale Campaign',
    type: 'Email',
    status: 'active',
    startDate: '2025-01-01',
    endDate: '2025-01-31',
    budget: 50000,
    spent: 32000,
    targetAudience: 'All Active Customers',
    assignedTo: 'Marketing Team',
    leads: 45,
    conversions: 12,
    roi: '145%'
  },
  {
    id: '2',
    name: 'New Product Launch',
    type: 'Social Media',
    status: 'planned',
    startDate: '2025-02-01',
    endDate: '2025-02-28',
    budget: 75000,
    spent: 0,
    targetAudience: 'Wholesale Buyers',
    assignedTo: 'Marketing Team',
    leads: 0,
    conversions: 0,
    roi: '0%'
  }
];

export const projects = [
  {
    id: '1',
    projectName: 'Custom Container Order - ABC Mfg',
    customer: 'ABC Manufacturing Ltd',
    customerId: '1',
    description: 'Custom 75L containers with logo printing',
    status: 'in_progress',
    startDate: '2025-01-01',
    expectedDelivery: '2025-01-25',
    actualDelivery: null,
    quantity: 500,
    unitPrice: 520,
    totalValue: 260000,
    advancePaid: 130000,
    milestones: [
      { name: 'Design Approval', status: 'completed', date: '2025-01-03' },
      { name: 'Production Started', status: 'completed', date: '2025-01-05' },
      { name: 'Quality Check', status: 'in_progress', date: null },
      { name: 'Delivery', status: 'pending', date: null }
    ]
  },
  {
    id: '2',
    projectName: 'Bulk Order - XYZ Plastics',
    customer: 'XYZ Plastics Co',
    customerId: '2',
    description: 'Standard product bulk order',
    status: 'completed',
    startDate: '2024-12-15',
    expectedDelivery: '2025-01-05',
    actualDelivery: '2025-01-04',
    quantity: 1000,
    unitPrice: 195,
    totalValue: 195000,
    advancePaid: 195000,
    milestones: [
      { name: 'Order Confirmed', status: 'completed', date: '2024-12-15' },
      { name: 'Production', status: 'completed', date: '2024-12-20' },
      { name: 'Quality Check', status: 'completed', date: '2025-01-02' },
      { name: 'Delivery', status: 'completed', date: '2025-01-04' }
    ]
  }
];

export const commissions = [
  {
    id: '1',
    salesman: 'Salesman John',
    salesmanId: '4',
    month: 'January 2025',
    totalSales: 205320,
    commissionRate: 3,
    commissionAmount: 6159.6,
    status: 'pending',
    salesCount: 2
  }
];

export const staffReports = [
  {
    id: '1',
    staff: 'Salesman John',
    staffId: '4',
    date: '2025-01-06',
    activities: [
      { time: '09:30', activity: 'Customer visit - ABC Manufacturing', type: 'meeting' },
      { time: '11:00', activity: 'Follow-up call with Global Traders lead', type: 'call' },
      { time: '14:00', activity: 'Sales order processing - INV-2025-002', type: 'order' },
      { time: '16:30', activity: 'Market survey - Daman area', type: 'fieldwork' }
    ],
    summary: 'Completed 2 sales, 1 customer meeting, 1 lead follow-up',
    submittedAt: '2025-01-06 18:00'
  }
];

export const notifications = [
  {
    id: '1',
    type: 'alert',
    title: 'Low Stock Alert',
    message: 'Plastic Crate stock is below minimum level (75/150)',
    priority: 'high',
    isRead: false,
    createdAt: '2025-01-06 10:30'
  },
  {
    id: '2',
    type: 'alert',
    title: 'Out of Stock',
    message: 'Storage Box is out of stock',
    priority: 'high',
    isRead: false,
    createdAt: '2025-01-06 09:15'
  },
  {
    id: '3',
    type: 'reminder',
    title: 'Follow-up Due',
    message: 'Follow-up with New Ventures Pvt Ltd due today',
    priority: 'medium',
    isRead: false,
    createdAt: '2025-01-06 08:00'
  },
  {
    id: '4',
    type: 'info',
    title: 'New Lead Assigned',
    message: 'New lead Global Traders has been assigned to you',
    priority: 'low',
    isRead: true,
    createdAt: '2025-01-05 16:45'
  }
];

export const dashboardStats = {
  totalCustomers: 3,
  activeCustomers: 2,
  totalLeads: 2,
  hotLeads: 1,
  todaySales: 81420,
  monthSales: 205320,
  pendingOrders: 1,
  lowStockItems: 2,
  outOfStockItems: 1,
  activeProjects: 1,
  pendingCommissions: 6159.6,
  unreadNotifications: 3
};