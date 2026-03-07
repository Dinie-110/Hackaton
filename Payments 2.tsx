import React, { useState } from 'react'
import { CreditCard, Clock, CheckCircle, AlertTriangle, Filter, Calendar, User, ArrowLeft, Building, MessageCircle, Upload, Plus } from 'lucide-react'
import CreatePaymentModal from './CreatePaymentModal'

const Payments = () => {
  const [filter, setFilter] = useState('all')
  const [selectedMember, setSelectedMember] = useState<number | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [payments, setPayments] = useState([
    {
      id: 1,
      member: 'Ahmad Rahman',
      item: 'Monthly Membership Fee',
      amount: 50000,
      dueDate: '2024-12-15',
      status: 'pending',
      type: 'membership',
      bankAccount: 'KB Kookmin Bank - 1234-56-789012',
      kakaoId: 'ahmad_rahman_my'
    },
    {
      id: 2,
      member: 'Siti Nurhaliza',
      item: 'Event Registration - Cultural Night',
      amount: 25000,
      dueDate: '2024-12-10',
      status: 'paid',
      type: 'event',
      paidDate: '2024-12-08',
      bankAccount: 'Shinhan Bank - 9876-54-321098',
      kakaoId: 'siti_nurhaliza'
    },
    {
      id: 3,
      member: 'Muhammad Faiz',
      item: 'Study Group Materials',
      amount: 15000,
      dueDate: '2024-12-05',
      status: 'overdue',
      type: 'materials',
      bankAccount: 'Woori Bank - 5555-66-777888',
      kakaoId: 'faiz_muhammad'
    },
    {
      id: 4,
      member: 'Nurul Aina',
      item: 'Language Exchange Program',
      amount: 30000,
      dueDate: '2024-12-20',
      status: 'pending',
      type: 'program',
      bankAccount: 'Hana Bank - 1111-22-333444',
      kakaoId: 'nurul_aina_my'
    },
    {
      id: 5,
      member: 'Zulkifli Hassan',
      item: 'Annual Membership Renewal',
      amount: 100000,
      dueDate: '2024-12-25',
      status: 'paid',
      type: 'membership',
      paidDate: '2024-12-01',
      bankAccount: 'KB Kookmin Bank - 7777-88-999000',
      kakaoId: 'zulkifli_hassan'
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
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm border"
    switch (status) {
      case 'paid':
        return `${baseClasses} bg-green-500/80 text-white border-white/30`
      case 'pending':
        return `${baseClasses} bg-yellow-500/80 text-white border-white/30`
      case 'overdue':
        return `${baseClasses} bg-red-500/80 text-white border-white/30`
      default:
        return `${baseClasses} bg-gray-500/80 text-white border-white/30`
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
        {/* Header */}
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSelectedMember(null)}
              className="p-2 bg-white/40 backdrop-blur-sm border border-white/50 rounded-lg hover:bg-white/50 transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <h2 className="text-3xl font-bold text-gray-800">Payment Details</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Member Information */}
          <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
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

              <div className="space-y-3 pt-4 border-t border-white/30">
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
          <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center space-x-2">
              <CreditCard className="w-5 h-5" />
              <span>Payment Information</span>
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Item</p>
                <p className="text-lg font-semibold text-gray-800">{selectedPayment.item}</p>
                <p className="text-sm text-gray-600 capitalize">{selectedPayment.type}</p>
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
                <div className="pt-4 border-t border-white/30 space-y-3">
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 font-medium">
                    Mark as Paid
                  </button>
                  <button className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 font-medium flex items-center justify-center space-x-2">
                    <Upload className="w-4 h-4" />
                    <span>Upload Receipt</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Payment Management</h1>
            <p className="text-gray-600">Track and manage community payments</p>
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
            <span>Add Payment</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Paid</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">{formatCurrency(totalPending)}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
        <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl p-6 shadow-xl">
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
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-xl">
        <div className="flex items-center space-x-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'all'
                  ? 'bg-blue-500/80 text-white'
                  : 'bg-white/40 text-gray-700 hover:bg-white/40'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'pending'
                  ? 'bg-blue-500/80 text-white'
                  : 'bg-white/40 text-gray-700 hover:bg-white/40'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('paid')}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                filter === 'paid'
                  ? 'bg-blue-500/80 text-white'
                  : 'bg-white/40 text-gray-700 hover:bg-white/40'
              }`}
            >
              Completed
            </button>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white/30 backdrop-blur-xl border border-white/40 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/20 border-b border-white/30">
              <tr>
                <th className="px-6 py-4 text-left text-lg font-semibold text-gray-700">Item Name</th>
                <th className="px-6 py-4 text-left text-lg font-semibold text-gray-700">Amount</th>
                <th className="px-6 py-4 text-left text-lg font-semibold text-gray-700">Due Date</th>
                <th className="px-6 py-4 text-left text-lg font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-white/20 transition-colors duration-200">
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      <div>
                        <button 
                          onClick={() => setSelectedMember(payment.id)}
                          className="text-left hover:text-blue-600 transition-colors duration-200"
                        >
                          <p className="text-gray-700 font-medium hover:underline">{payment.item}</p>
                        </button>
                        <p className="text-gray-600 text-sm">{payment.member}</p>
                        <p className="text-gray-500 text-xs capitalize">{payment.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-700 font-semibold">{formatCurrency(payment.amount)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className={`text-sm ${isOverdue(payment.dueDate, payment.status) ? 'text-red-600 font-medium' : 'text-gray-600'}`}>
                        {formatDate(payment.dueDate)}
                      </span>
                    </div>
                    {payment.status === 'overdue' && (
                      <p className="text-xs text-red-600 mt-1">Overdue</p>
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
                      <p className="text-xs text-gray-600 mt-1">Paid: {formatDate(payment.paidDate)}</p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
