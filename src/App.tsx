import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import Announcements from './components/Announcements'
import Events from './components/Events'
import GroupChat from './components/GroupChat'
import Marketplace from './components/Marketplace'
import Community from './components/Community'
import Payments from './components/Payments'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'announcements':
        return <Announcements />
      case 'events':
        return <Events />
      case 'chat':
        return <GroupChat />
      case 'marketplace':
        return <Marketplace />
      case 'community':
        return <Community />
      case 'payments':
        return <Payments />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 font-inter">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 via-cyan-400/20 to-teal-400/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-1 h-1 bg-cyan-300/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <div className="flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 p-6 ml-64">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
