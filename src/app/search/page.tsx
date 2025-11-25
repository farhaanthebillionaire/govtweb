'use client'

import React, { useState } from 'react'
import { Search, User, Tag, MapPin } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import Header from '@/components/Header'
import Sidebar from '@/components/Sidebar'
import MobileNavigation from '@/components/MobileNavigation'

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')

  const recentSearches = [
    { id: 1, type: 'user', name: 'emma_wilson', avatar: 'https://picsum.photos/seed/emma/100/100.jpg' },
    { id: 2, type: 'user', name: 'alex_chen', avatar: 'https://picsum.photos/seed/alex/100/100.jpg' },
    { id: 3, type: 'tag', name: 'nature' },
    { id: 4, type: 'location', name: 'New York' },
    { id: 5, type: 'user', name: 'sarah_jones', avatar: 'https://picsum.photos/seed/sarah/100/100.jpg' },
  ]

  const suggestedAccounts = [
    { id: 1, name: 'emma_wilson', avatar: 'https://picsum.photos/seed/emma/100/100.jpg', followers: '1.2K' },
    { id: 2, name: 'alex_chen', avatar: 'https://picsum.photos/seed/alex/100/100.jpg', followers: '856' },
    { id: 3, name: 'sarah_jones', avatar: 'https://picsum.photos/seed/sarah/100/100.jpg', followers: '2.1K' },
    { id: 4, name: 'mike_brown', avatar: 'https://picsum.photos/seed/mike/100/100.jpg', followers: '543' },
  ]

  const searchResults = [
    { id: 1, type: 'user', name: 'emma_wilson', avatar: 'https://picsum.photos/seed/emma/100/100.jpg', followers: '1.2K' },
    { id: 2, type: 'tag', name: 'nature', posts: '12.3M' },
    { id: 3, type: 'location', name: 'New York', posts: '45.6M' },
  ]

  const tabs = [
    { id: 'all', label: 'All' },
    { id: 'accounts', label: 'Accounts' },
    { id: 'tags', label: 'Tags' },
    { id: 'places', label: 'Places' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex pt-12">
        <Sidebar />
        <main className="flex-1 lg:ml-64 pb-14 lg:pb-0">
          <div className="max-w-md mx-auto py-6 px-4">
            {/* Search Input */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300"
                />
              </div>
            </div>

            {!searchQuery ? (
              <>
                {/* Recent Searches */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Recent</h2>
                    <Button variant="ghost" className="text-xs font-medium">Clear all</Button>
                  </div>
                  <div className="space-y-3">
                    {recentSearches.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          {item.type === 'user' ? (
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={item.avatar} alt={item.name} />
                              <AvatarFallback>{item.name[0].toUpperCase()}</AvatarFallback>
                            </Avatar>
                          ) : item.type === 'tag' ? (
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                              <Tag className="h-5 w-5 text-gray-600" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                              <MapPin className="h-5 w-5 text-gray-600" />
                            </div>
                          )}
                          <div>
                            <p className="text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-gray-500">
                              {item.type === 'user' ? 'User' : item.type === 'tag' ? 'Tag' : 'Location'}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-xs text-gray-500">
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Suggested Accounts */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Suggested for you</h2>
                  <div className="space-y-3">
                    {suggestedAccounts.map((account) => (
                      <div key={account.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={account.avatar} alt={account.name} />
                            <AvatarFallback>{account.name[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium">{account.name}</p>
                            <p className="text-xs text-gray-500">{account.followers} followers</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-blue-500 font-medium text-sm">
                          Follow
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* Search Tabs */}
                <div className="flex space-x-6 mb-6 border-b border-gray-200">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`pb-3 px-1 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === tab.id
                          ? 'text-black border-black'
                          : 'text-gray-500 border-transparent hover:text-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Search Results */}
                <div className="space-y-3">
                  {searchResults.map((result) => (
                    <div key={result.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3">
                        {result.type === 'user' ? (
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={result.avatar} alt={result.name} />
                            <AvatarFallback>{result.name[0].toUpperCase()}</AvatarFallback>
                          </Avatar>
                        ) : result.type === 'tag' ? (
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <Tag className="h-5 w-5 text-gray-600" />
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-gray-600" />
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium">{result.name}</p>
                          <p className="text-xs text-gray-500">
                            {result.type === 'user' ? `${result.followers} followers` : `${result.posts} posts`}
                          </p>
                        </div>
                      </div>
                      {result.type === 'user' && (
                        <Button variant="ghost" size="sm" className="text-blue-500 font-medium text-sm">
                          Follow
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
      <MobileNavigation />
    </div>
  )
}
