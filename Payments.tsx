import React, { useState } from 'react'
import { CreditCard, Clock, CheckCircle, AlertTriangle, Filter, Calendar, User, ArrowLeft, Building, MessageCircle, Upload } from 'lucide-react'
import CreatePaymentModal from './CreatePaymentModal'

const Payments = () => {
  const [filter, setFilter] = useState('all')
  const [selectedMember, setSelectedMember] = useState<number | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [payments, setPayments] = useState([
    {
      id: 1,
      member: 'Kim Min-jun',
      item: 'Annual Membership Fee',
      amount: 30000,
      status: 'paid',
      dueDate: '2024-01-15',
      paidDate: '2024-01-10',
      type: 'membership',
      bankAccount: 'KB국민은행 123-456-789012',
      kakaoId: '@kimmin_jun'
    },
    {
      id: 2,
      member: 'Lee So-young',
      item: 'PPMK HSNN Shirt',
      amount: 9000,
      status: 'overdue',
      dueDate: '2024-01-20',
      paidDate: null,
      type: 'merchandise',
      bankAccount: '신한은행 987-654-321098',
      kakaoId: '@lee_soyoung'
    },
    {
      id: 3,
      member: 'Park Ji-hoon',
      item: 'MAD Event Ticket',
      amount: 40000,
      status: 'pending',
      dueDate: '2024-02-05',
      paidDate: null,
      type: 'event',
      bankAccount: '우리은행 555-777-888999',
      kakaoId: '@park_jihoon'
    },
    {
      id: 4,
      member: 'Choi Ye-jin',
      item: 'Badminton Club Subscription',
      amount: 15000,
      status: 'paid',
      dueDate: '2024-01-01',
      paidDate: '2023-12-28',
      type: 'subscription',
      bankAccount: 'NH농협은행 111-222-333444',
      kakaoId: '@choi_yejin'
    },
    {
      id: 5,
      member: 'Jung Woo-jin',
      item: 'Workshop Fee',
      amount: 5000,
      status: 'pending',
      dueDate: '2024-02-10',
      paidDate: null,
      type: 'event',
      bankAccount: '하나은행 666-888-999000',
      kakaoId: '@jung_woojin'
    },
    {
      id: 6,
      member: 'Han Su-bin',
      item: 'Community T-Shirt',
      amount: 12000,
      status: 'overdue',
      dueDate: '2024-01-25',
      paidDate: null,
      type: 'merchandise',
      bankAccount: 'IBK기업은행 444-555-666777',
      kakaoId: '@han_subin'
    }
  ])

  const handleCreatePayment = (paymentData: any) => {
    setPayments(prev => [...prev, paymentData])
  }

  const filteredPayments = payments.filter(payment => {
    if (filter === 'all') return true
    if (filter === 'pending') return payment.status === 'pending' || payment.status === 'overdue'
    if (filter === 'paid') return payment.status === 'paid'
    return true
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />
      case 'overdue':
        return <AlertTriangle className="w-5 h-5 text-red-500" />
      default:
        return <Clock className="w-5 h-5 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
    switch (status) {
      case 'paid':
        return `${baseClasses} bg-green-100/70 text-green-700 border border-green-200/50`
      case 'pending':
        return `${baseClasses} bg-yellow-100/70 text-yellow-700 border border-yellow-200/50`
      case 'overdue':
        return `${baseClasses} bg-red-100/70 text-red-700 border border-red-200/50`
      default:
        return `${baseClasses} bg-gray-100/70 text-gray-700 border border-gray-200/50`
    }
  }

  const isOverdue = (dueDate: string, status: string) => {
    if (status === 'paid') return false
    const due = new Date(dueDate)
    const today = new Date()
    return due < today
  }

  const formatCurrency = (amount: number) => {
    return `₩${amount.toLocaleString()}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR')
  }

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const totalPending = payments.filter(p => p.status === 'pending' || p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0)
  const totalOverdue = payments.filter(p => p.status === 'overdue').reduce((sum, p) => sum + p.amount, 0)

  const selectedPayment = selectedMember ? payments.find(p => p.id === selectedMember) : null

  if (selectedPayment) {
    return (
      <div className="space-y-6">
        <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-4 mb-6">
            <button 
              onClick={() => setSelectedMember(null)}
              className="p-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg hover:bg-white/30 transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h2 className="text-2xl font-bold text-gray-800">Payment Details</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Member Information */}
            <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Member Information</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-lg font-medium">
                      {selectedPayment.member.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-gray-800">{selectedPayment.member}</h4>
                    <p className="text-gray-600">Community Member</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-white/20">
                  <div className="flex items-center space-x-3">
                    <Building className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">Bank Account</p>
                      <p className="font-medium text-gray-800">{selectedPayment.bankAccount}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <MessageCircle className="w-5 h-5 text-gray-600" />
                    <div>
                      <p className="text-sm text-gray-600">KakaoTalk ID</p>
                      <p className="font-medium text-gray-800">{selectedPayment.kakaoId}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <CreditCard className="w-5 h-5" />
                <span>Payment Information</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Item</p>
                  <p className="text-lg font-semibold text-gray-800">{selectedPayment.item}</p>
                  <p className="text-sm text-gray-500 capitalize">{selectedPayment.type}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Amount</p>
                  <p className="text-2xl font-bold text-gray-800">{formatCurrency(selectedPayment.amount)}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Due Date</p>
                    <p className={`font-medium ${isOverdue(selectedPayment.dueDate, selectedPayment.status) ? 'text-red-600' : 'text-gray-800'}`}>
                      {formatDate(selectedPayment.dueDate)}
                    </p>
                  </div>
                  
                  {selectedPayment.paidDate && (
                    <div>
                      <p className="text-sm text-gray-600">Paid Date</p>
                      <p className="font-medium text-green-600">{formatDate(selectedPayment.paidDate)}</p>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Status</p>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(selectedPayment.status)}
                    <span className={getStatusBadge(selectedPayment.status)}>
                      {selectedPayment.status.charAt(0).toUpperCase() + selectedPayment.status.slice(1)}
                    </span>
                  </div>
                </div>

                {selectedPayment.status !== 'paid' && (
                  <div className="pt-4 border-t border-white/20 space-y-3">
                    <button className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium">
                      Mark as Paid
                    </button>
                    <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium flex items-center justify-center space-x-2">
                      <Upload className="w-4 h-4" />
                      <span>Upload Receipt</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Payment Management</h2>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 shadow-lg backdrop-blur-sm"
          >
            Add Payment
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Paid</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pending</p>
                <p className="text-2xl font-bold text-yellow-600">{formatCurrency(totalPending)}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{formatCurrency(totalOverdue)}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl p-2 inline-flex items-center space-x-1">
            <Filter className="w-5 h-5 text-gray-600 ml-2" />
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-white/40 text-gray-800 shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'pending'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('paid')}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'paid'
                  ? 'bg-white/40 text-gray-800 shadow-lg'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Completed
            </button>
          </div>
        </div>

        {/* Payments Table */}
        <div className="backdrop-blur-sm bg-white/20 border border-white/30 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10 border-b border-white/20">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Item & Member</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Due Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-white/10 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="space-y-2">
                        <div>
                          <button 
                            onClick={() => setSelectedMember(payment.id)}
                            className="text-left hover:text-blue-600 transition-colors duration-200"
                          >
                            <p className="text-gray-700 font-medium hover:underline">{payment.item}</p>
                          </button>
                          <p className="text-gray-500 text-sm">{payment.member}</p>
                          <p className="text-gray-400 text-xs capitalize">{payment.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700 font-semibold">{formatCurrency(payment.amount)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span className={`text-sm ${isOverdue(payment.dueDate, payment.status) ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                          {formatDate(payment.dueDate)}
                        </span>
                      </div>
                      {payment.status === 'overdue' && (
                        <p className="text-xs text-red-500 mt-1">Overdue</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(payment.status)}
                        <span className={getStatusBadge(payment.status)}>
                          {payment.status.charAt(0).toUpperCase() + payment.status.slice(1)}
                        </span>
                      </div>
                      {payment.paidDate && (
                        <p className="text-xs text-gray-500 mt-1">Paid: {formatDate(payment.paidDate)}</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create Payment Modal */}
      <CreatePaymentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreatePayment}
      />
    </div>
  )
}

export default Payments
