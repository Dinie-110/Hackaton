import React, { useState } from 'react'
import { Search, Filter, Plus, Heart, MessageCircle, MapPin, Clock, Star } from 'lucide-react'

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'electronics', name: 'Electronics' },
    { id: 'furniture', name: 'Furniture' },
    { id: 'books', name: 'Books' },
    { id: 'clothing', name: 'Clothing' },
    { id: 'kitchen', name: 'Kitchen' },
    { id: 'sports', name: 'Sports' },
    { id: 'other', name: 'Other' }
  ]

  const items = [
    {
      id: 1,
      title: 'MacBook Pro 13" 2021',
      description: 'Excellent condition MacBook Pro with M1 chip. Perfect for students. Includes original charger and box.',
      price: '₩1,200,000',
      originalPrice: '₩1,500,000',
      seller: 'Ahmad Rahman',
      sellerRating: 4.9,
      location: 'Hongdae',
      timePosted: '2 hours ago',
      category: 'electronics',
      condition: 'Like New',
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'],
      likes: 12,
      messages: 8,
      featured: true
    },
    {
      id: 2,
      title: 'IKEA Study Desk',
      description: 'White IKEA desk in good condition. Perfect for studying. Easy to assemble and disassemble for moving.',
      price: '₩80,000',
      originalPrice: '₩120,000',
      seller: 'Siti Nurhaliza',
      sellerRating: 4.7,
      location: 'Gangnam',
      timePosted: '5 hours ago',
      category: 'furniture',
      condition: 'Good',
      images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop'],
      likes: 6,
      messages: 3,
      featured: false
    },
    {
      id: 3,
      title: 'Korean Language Textbooks Set',
      description: 'Complete set of Korean language textbooks from beginner to advanced level. Includes workbooks and audio CDs.',
      price: '₩150,000',
      originalPrice: '₩250,000',
      seller: 'Lim Wei Ming',
      sellerRating: 4.8,
      location: 'Sinchon',
      timePosted: '1 day ago',
      category: 'books',
      condition: 'Good',
      images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop'],
      likes: 15,
      messages: 12,
      featured: false
    },
    {
      id: 4,
      title: 'Winter Jacket - North Face',
      description: 'Authentic North Face winter jacket, size M. Perfect for Korean winter. Warm and waterproof.',
      price: '₩200,000',
      originalPrice: '₩350,000',
      seller: 'Fatimah Ali',
      sellerRating: 4.6,
      location: 'Myeongdong',
      timePosted: '2 days ago',
      category: 'clothing',
      condition: 'Very Good',
      images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop'],
      likes: 8,
      messages: 5,
      featured: true
    },
    {
      id: 5,
      title: 'Rice Cooker - Cuckoo',
      description: 'Korean brand rice cooker in excellent condition. Perfect for cooking Malaysian-style rice dishes.',
      price: '₩120,000',
      originalPrice: '₩180,000',
      seller: 'Raj Kumar',
      sellerRating: 4.9,
      location: 'Itaewon',
      timePosted: '3 days ago',
      category: 'kitchen',
      condition: 'Excellent',
      images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop'],
      likes: 10,
      messages: 7,
      featured: false
    },
    {
      id: 6,
      title: 'Badminton Racket Set',
      description: 'Professional badminton racket set with shuttlecocks and carrying bag. Great for weekend sports.',
      price: '₩90,000',
      originalPrice: '₩140,000',
      seller: 'Chen Li Hua',
      sellerRating: 4.5,
      location: 'Jamsil',
      timePosted: '4 days ago',
      category: 'sports',
      condition: 'Good',
      images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&h=300&fit=crop'],
      likes: 4,
      messages: 2,
      featured: false
    }
  ]

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const ItemCard = ({ item }: { item: any }) => (
    <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 shadow-xl overflow-hidden">
      {item.featured && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 px-4 py-2">
          <p className="text-white text-sm font-medium text-center">⭐ Featured Item</p>
        </div>
      )}
      
      <div className="relative">
        <img 
          src={item.images[0]} 
          alt={item.title}
          className="w-full h-48 object-cover"
        />
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-200">
          <Heart className="w-4 h-4 text-gray-600" />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="px-2 py-1 bg-green-500/80 backdrop-blur-sm text-white text-xs font-medium rounded-full">
            {item.condition}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-2xl font-bold text-blue-600">{item.price}</p>
            {item.originalPrice && (
              <p className="text-sm text-gray-500 line-through">{item.originalPrice}</p>
            )}
          </div>
          <span className="px-2 py-1 bg-blue-100/60 backdrop-blur-sm text-blue-700 text-xs font-medium rounded-lg">
            {categories.find(cat => cat.id === item.category)?.name}
          </span>
        </div>

        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center space-x-1">
            <MapPin className="w-3 h-3" />
            <span>{item.location}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{item.timePosted}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">{item.seller.charAt(0)}</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">{item.seller}</p>
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-500 fill-current" />
                <span className="text-xs text-gray-600">{item.sellerRating}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Heart className="w-4 h-4" />
              <span>{item.likes}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MessageCircle className="w-4 h-4" />
              <span>{item.messages}</span>
            </div>
          </div>
        </div>

        <div className="flex space-x-2">
          <button className="flex-1 px-4 py-2 bg-blue-500/80 backdrop-blur-sm text-white rounded-xl hover:bg-blue-600/80 transition-all duration-200">
            Contact Seller
          </button>
          <button className="px-4 py-2 bg-white/40 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-white/50 transition-all duration-200">
            Save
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
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Marketplace</h1>
            <p className="text-gray-600">Buy and sell items within the Malaysian student community</p>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2 bg-green-500/80 backdrop-blur-sm text-white rounded-xl hover:bg-green-600/80 transition-all duration-200">
            <Plus className="w-5 h-5" />
            <span>Sell Item</span>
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
                placeholder="Search items..."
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

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="bg-white/20 backdrop-blur-xl rounded-2xl border border-white/30 p-12 text-center shadow-xl">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No items found</h3>
          <p className="text-gray-500">Try adjusting your search terms or category filter</p>
        </div>
      )}
    </div>
  )
}

export default Marketplace
