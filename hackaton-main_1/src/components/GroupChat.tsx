import React, { useState } from 'react'
import { Send, Pin, Hash, Users, Search, MoreVertical, Smile } from 'lucide-react'

const GroupChat = () => {
  const [selectedChat, setSelectedChat] = useState('general')
  const [message, setMessage] = useState('')

  const chatRooms = [
    { id: 'general', name: 'General Discussion', members: 247, unread: 3, pinned: true },
    { id: 'academic', name: 'Academic Help', members: 156, unread: 0, pinned: true },
    { id: 'events', name: 'Events & Activities', members: 189, unread: 7, pinned: false },
    { id: 'marketplace', name: 'Buy & Sell', members: 134, unread: 2, pinned: false },
    { id: 'housing', name: 'Housing & Accommodation', members: 98, unread: 0, pinned: false },
    { id: 'food', name: 'Food & Restaurants', members: 167, unread: 1, pinned: false },
    { id: 'batch2023', name: 'Batch 2023', members: 89, unread: 0, pinned: false },
    { id: 'batch2022', name: 'Batch 2022', members: 76, unread: 0, pinned: false },
  ]

  const messages = [
    {
      id: 1,
      user: 'Ahmad Rahman',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      message: 'Hey everyone! Just wanted to share that the Korean Language Exchange event was amazing yesterday. Thanks to everyone who joined!',
      timestamp: '10:30 AM',
      pinned: false
    },
    {
      id: 2,
      user: 'Siti Nurhaliza',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
      message: 'Agreed! Met so many nice Korean students. Already planning to meet up again next week 😊',
      timestamp: '10:32 AM',
      pinned: false
    },
    {
      id: 3,
      user: 'PPMK Admin',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      message: '📌 REMINDER: Malaysian Food Festival registration closes tomorrow! Don\'t miss out on showcasing your cooking skills.',
      timestamp: '11:15 AM',
      pinned: true,
      isAdmin: true
    },
    {
      id: 4,
      user: 'Lim Wei Ming',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
      message: 'Can someone help me with TOPIK Level 4 grammar? Struggling with some advanced patterns 😅',
      timestamp: '11:45 AM',
      pinned: false
    },
    {
      id: 5,
      user: 'Fatimah Ali',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      message: '@Lim Wei Ming I can help! I passed TOPIK 5 last year. Let\'s meet at the library this weekend?',
      timestamp: '11:47 AM',
      pinned: false
    },
    {
      id: 6,
      user: 'Raj Kumar',
      avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=40&h=40&fit=crop&crop=face',
      message: 'Looking for a roommate near Hongik University. Clean, quiet, and responsible. DM me if interested!',
      timestamp: '12:20 PM',
      pinned: false
    }
  ]

  const currentRoom = chatRooms.find(room => room.id === selectedChat)

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle sending message
      setMessage('')
    }
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] space-x-6">
      {/* Chat Rooms Sidebar */}
      <div className="w-80 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl">
        <div className="p-6 border-b border-white/20">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Chat Rooms</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search rooms..."
              className="w-full pl-10 pr-4 py-2 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            />
          </div>
        </div>

        <div className="p-4 space-y-2 overflow-y-auto">
          {chatRooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setSelectedChat(room.id)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                selectedChat === room.id
                  ? 'bg-white/40 backdrop-blur-sm border border-white/50'
                  : 'hover:bg-white/20'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {room.pinned && <Pin className="w-4 h-4 text-blue-600" />}
                  <Hash className="w-4 h-4 text-gray-600" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-800">{room.name}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Users className="w-3 h-3" />
                    <span>{room.members}</span>
                  </div>
                </div>
              </div>
              {room.unread > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {room.unread}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl flex flex-col">
        {/* Chat Header */}
        <div className="p-6 border-b border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Hash className="w-6 h-6 text-gray-600" />
              <div>
                <h3 className="text-xl font-bold text-gray-800">{currentRoom?.name}</h3>
                <p className="text-sm text-gray-600">{currentRoom?.members} members</p>
              </div>
            </div>
            <button className="p-2 bg-white/30 backdrop-blur-sm rounded-xl border border-white/40 hover:bg-white/40 transition-all duration-200">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex space-x-3 ${msg.pinned ? 'bg-yellow-50/30 backdrop-blur-sm rounded-xl p-3 border border-yellow-200/50' : ''}`}>
              <img
                src={msg.avatar}
                alt={msg.user}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className={`font-semibold ${msg.isAdmin ? 'text-blue-600' : 'text-gray-800'}`}>
                    {msg.user}
                  </span>
                  {msg.isAdmin && (
                    <span className="px-2 py-0.5 bg-blue-100/60 text-blue-700 text-xs font-medium rounded-full">
                      Admin
                    </span>
                  )}
                  <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  {msg.pinned && <Pin className="w-3 h-3 text-yellow-600" />}
                </div>
                <p className="text-gray-700 leading-relaxed">{msg.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-white/20">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Message #${currentRoom?.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="w-full pl-4 pr-12 py-3 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <Smile className="w-5 h-5" />
              </button>
            </div>
            <button
              onClick={handleSendMessage}
              className="p-3 bg-blue-500/80 backdrop-blur-sm text-white rounded-xl hover:bg-blue-600/80 transition-all duration-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GroupChat
