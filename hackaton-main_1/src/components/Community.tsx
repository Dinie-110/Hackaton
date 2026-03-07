import React, { useState } from 'react'
import { MessageSquare, ThumbsUp, Eye, Clock, User, Search, Filter, Plus } from 'lucide-react'

const Community = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'questions', name: 'Questions' },
    { id: 'advice', name: 'Advice' },
    { id: 'experiences', name: 'Experiences' },
    { id: 'tips', name: 'Tips & Tricks' },
    { id: 'general', name: 'General Discussion' }
  ]

  const posts = [
    {
      id: 1,
      title: 'How to find part-time jobs as an international student?',
      content: 'I\'m looking for advice on finding part-time work while studying in Korea. What are the legal requirements and best places to look?',
      author: 'Anonymous Sonbae',
      isAnonymous: true,
      timestamp: '2 hours ago',
      category: 'questions',
      replies: 15,
      likes: 23,
      views: 156,
      tags: ['work', 'part-time', 'legal', 'advice']
    },
    {
      id: 2,
      title: 'My experience with Korean healthcare system',
      content: 'Just wanted to share my recent experience with the Korean healthcare system. Overall very positive, but here are some tips for fellow Malaysians...',
      author: 'Ahmad Rahman',
      isAnonymous: false,
      timestamp: '5 hours ago',
      category: 'experiences',
      replies: 8,
      likes: 34,
      views: 289,
      tags: ['healthcare', 'insurance', 'tips']
    },
    {
      id: 3,
      title: 'Best Korean language learning apps?',
      content: 'Can senior students recommend the best apps for learning Korean? I\'ve tried a few but looking for more comprehensive options.',
      author: 'New Student',
      isAnonymous: true,
      timestamp: '1 day ago',
      category: 'questions',
      replies: 22,
      likes: 18,
      views: 234,
      tags: ['korean', 'language', 'apps', 'study']
    },
    {
      id: 4,
      title: 'Tips for surviving Korean winter',
      content: 'For new students experiencing their first Korean winter, here are some essential tips from someone who\'s been through 3 winters here...',
      author: 'Winter Survivor',
      isAnonymous: false,
      timestamp: '2 days ago',
      category: 'tips',
      replies: 12,
      likes: 45,
      views: 378,
      tags: ['winter', 'clothing', 'heating', 'survival']
    },
    {
      id: 5,
      title: 'Homesickness and how I dealt with it',
      content: 'Sharing my journey of dealing with homesickness during my first year in Korea. Hope this helps other students going through the same thing.',
      author: 'Anonymous Helper',
      isAnonymous: true,
      timestamp: '3 days ago',
      category: 'experiences',
      replies: 28,
      likes: 67,
      views: 445,
      tags: ['mental-health', 'homesickness', 'support']
    },
    {
      id: 6,
      title: 'Best places to buy halal food in Seoul',
      content: 'Compiled a list of the best places to buy halal ingredients and ready-made food in Seoul. Updated for 2024!',
      author: 'Foodie Guide',
      isAnonymous: false,
      timestamp: '4 days ago',
      category: 'tips',
      replies: 19,
      likes: 52,
      views: 567,
      tags: ['halal', 'food', 'shopping', 'seoul']
    }
  ]

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getCategoryColor = (category: string) => {
    const colors = {
      questions: 'bg-blue-100/60 text-blue-700',
      advice: 'bg-green-100/60 text-green-700',
      experiences: 'bg-purple-100/60 text-purple-700',
      tips: 'bg-orange-100/60 text-orange-700',
      general: 'bg-gray-100/60 text-gray-700'
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100/60 text-gray-700'
  }

  const PostCard = ({ post }: { post: any }) => (
    <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            {post.isAnonymous ? (
              <User className="w-5 h-5 text-white" />
            ) : (
              <span className="text-white text-sm font-bold">{post.author.charAt(0)}</span>
            )}
          </div>
          <div>
            <p className="font-medium text-gray-800">
              {post.isAnonymous ? 'Anonymous' : post.author}
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="w-3 h-3" />
              <span>{post.timestamp}</span>
            </div>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(post.category)}`}>
          {categories.find(cat => cat.id === post.category)?.name}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag: string, index: number) => (
          <span
            key={index}
            className="px-2 py-1 bg-blue-100/60 backdrop-blur-sm text-blue-700 rounded-lg text-xs font-medium"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MessageSquare className="w-4 h-4" />
            <span>{post.replies} replies</span>
          </div>
          <div className="flex items-center space-x-1">
            <ThumbsUp className="w-4 h-4" />
            <span>{post.likes} likes</span>
          </div>
          <div className="flex items-center space-x-1">
            <Eye className="w-4 h-4" />
            <span>{post.views} views</span>
          </div>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 bg-white/40 backdrop-blur-sm rounded-lg hover:bg-white/50 transition-all duration-200 text-sm">
            Reply
          </button>
          <button className="px-3 py-1 bg-blue-500/80 backdrop-blur-sm text-white rounded-lg hover:bg-blue-600/80 transition-all duration-200 text-sm">
            Like
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">자유게시판 (Community Board)</h1>
            <p className="text-gray-600">Ask questions, share experiences, and connect with fellow Malaysian students</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500/80 backdrop-blur-sm text-white rounded-xl hover:bg-blue-600/80 transition-all duration-200">
            <Plus className="w-5 h-5" />
            <span>New Post</span>
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-6 shadow-xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400/50"
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Anonymous Posting Notice */}
      <div className="bg-gradient-to-r from-blue-50/50 to-purple-50/50 backdrop-blur-xl rounded-2xl border border-white/30 p-4 shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800">Anonymous posting available</p>
            <p className="text-xs text-gray-600">Feel free to ask sensitive questions anonymously</p>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="space-y-6">
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-12 text-center shadow-xl">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No posts found</h3>
          <p className="text-gray-500">Try adjusting your search terms or category filter</p>
        </div>
      )}
    </div>
  )
}

export default Community
