import React, { useState } from 'react'
import { Search, Filter, Pin, Clock, AlertCircle, CheckCircle, Info } from 'lucide-react'

const Announcements = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')

  const announcements = [
    {
      id: 1,
      title: 'Spring 2025 Semester Registration',
      content: 'Registration for Spring 2025 semester is now open. Please complete your course selection by December 20th. Late registration will incur additional fees.',
      author: 'PPMK Admin',
      timestamp: '2 hours ago',
      priority: 'high',
      pinned: true,
      category: 'Academic',
      tags: ['registration', 'semester', 'deadline']
    },
    {
      id: 2,
      title: 'Malaysian Embassy Visit - SNU',
      content: 'The Malaysian Embassy will be visiting Seoul National University on December 18th from 10 AM to 4 PM. Services include passport renewal, document verification, and student consultation.',
      author: 'Embassy Liaison',
      timestamp: '5 hours ago',
      priority: 'medium',
      pinned: true,
      category: 'Official',
      tags: ['embassy', 'passport', 'documents']
    },
    {
      id: 3,
      title: 'Winter Break Activity Schedule',
      content: 'Join us for exciting winter break activities! Skiing trip to Pyeongchang (Dec 22-24), Seoul city tour (Dec 26), and New Year celebration party (Dec 31). Registration links in comments.',
      author: 'Events Committee',
      timestamp: '1 day ago',
      priority: 'medium',
      pinned: false,
      category: 'Events',
      tags: ['winter', 'activities', 'skiing', 'party']
    },
    {
      id: 4,
      title: 'TOPIK Exam Preparation Workshop',
      content: 'Free TOPIK preparation workshop every Saturday at Gangnam Library. Experienced seniors will guide you through practice tests and study strategies.',
      author: 'Study Group Leader',
      timestamp: '2 days ago',
      priority: 'low',
      pinned: false,
      category: 'Academic',
      tags: ['TOPIK', 'study', 'workshop']
    },
    {
      id: 5,
      title: 'Scholarship Application Deadline Reminder',
      content: 'Reminder: Korean Government Scholarship applications are due January 15th, 2025. Make sure to submit all required documents including recommendation letters.',
      author: 'Academic Advisor',
      timestamp: '3 days ago',
      priority: 'high',
      pinned: false,
      category: 'Academic',
      tags: ['scholarship', 'deadline', 'application']
    },
    {
      id: 6,
      title: 'Monthly Community Meetup',
      content: 'Join our monthly community meetup at Hongdae this Saturday 7 PM. Great opportunity to meet new friends and catch up with fellow Malaysians!',
      author: 'Community Manager',
      timestamp: '4 days ago',
      priority: 'low',
      pinned: false,
      category: 'Social',
      tags: ['meetup', 'community', 'hongdae']
    }
  ]

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'medium':
        return <Info className="w-4 h-4 text-yellow-500" />
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <Info className="w-4 h-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50/50'
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50/50'
      case 'low':
        return 'border-l-green-500 bg-green-50/50'
      default:
        return 'border-l-gray-500 bg-gray-50/50'
    }
  }

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = announcement.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         announcement.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = selectedFilter === 'all' || 
                         announcement.category.toLowerCase() === selectedFilter ||
                         announcement.priority === selectedFilter ||
                         (selectedFilter === 'pinned' && announcement.pinned)
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Announcements</h1>
        <p className="text-gray-600">Stay updated with the latest news and important information</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search announcements..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-3 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              <option value="all">All</option>
              <option value="pinned">Pinned</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
              <option value="academic">Academic</option>
              <option value="events">Events</option>
              <option value="social">Social</option>
              <option value="official">Official</option>
            </select>
          </div>
        </div>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {filteredAnnouncements.map((announcement) => (
          <div
            key={announcement.id}
            className={`bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl overflow-hidden ${getPriorityColor(announcement.priority)} border-l-4`}
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {announcement.pinned && (
                    <Pin className="w-5 h-5 text-blue-600 transform rotate-45" />
                  )}
                  {getPriorityIcon(announcement.priority)}
                  <h2 className="text-xl font-bold text-gray-800">{announcement.title}</h2>
                </div>
                <span className="px-3 py-1 bg-white/40 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700">
                  {announcement.category}
                </span>
              </div>

              <p className="text-gray-700 mb-4 leading-relaxed">{announcement.content}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {announcement.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-blue-100/60 backdrop-blur-sm text-blue-700 rounded-lg text-xs font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-4">
                  <span className="font-medium">{announcement.author}</span>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{announcement.timestamp}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-1 bg-white/40 backdrop-blur-sm rounded-lg hover:bg-white/50 transition-all duration-200">
                    Reply
                  </button>
                  <button className="px-3 py-1 bg-white/40 backdrop-blur-sm rounded-lg hover:bg-white/50 transition-all duration-200">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAnnouncements.length === 0 && (
        <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-12 text-center shadow-xl">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No announcements found</h3>
          <p className="text-gray-500">Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  )
}

export default Announcements
