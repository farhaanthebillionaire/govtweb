'use client'

import React from 'react'
import Stories from './Stories'
import Post from './Post'

const Feed = () => {
  const posts = [
    {
      id: '1',
      username: 'emma_wilson',
      userAvatar: 'https://picsum.photos/seed/emma/100/100.jpg',
      image: 'https://picsum.photos/seed/post1/600/600.jpg',
      likes: 1234,
      caption: 'Beautiful sunset at the beach 🌅 Living my best life!',
      timestamp: '2 HOURS AGO',
      comments: [
        { id: '1', username: 'alex_chen', text: 'Amazing view! 😍' },
        { id: '2', username: 'sarah_jones', text: 'So jealous! Where is this?' }
      ]
    },
    {
      id: '2',
      username: 'alex_chen',
      userAvatar: 'https://picsum.photos/seed/alex/100/100.jpg',
      image: 'https://picsum.photos/seed/post2/600/600.jpg',
      likes: 5678,
      caption: 'Coffee and code ☕ Perfect morning routine',
      timestamp: '4 HOURS AGO',
      comments: [
        { id: '1', username: 'emma_wilson', text: 'Love your setup!' },
        { id: '2', username: 'mike_brown', text: 'What laptop is that?' }
      ]
    },
    {
      id: '3',
      username: 'sarah_jones',
      userAvatar: 'https://picsum.photos/seed/sarah/100/100.jpg',
      image: 'https://picsum.photos/seed/post3/600/600.jpg',
      likes: 8901,
      caption: 'Weekend vibes with my favorite people 🎉',
      timestamp: '6 HOURS AGO',
      comments: [
        { id: '1', username: 'lisa_rose', text: 'Looks like so much fun!' },
        { id: '2', username: 'david_kim', text: 'Great group photo!' }
      ]
    },
    {
      id: '4',
      username: 'mike_brown',
      userAvatar: 'https://picsum.photos/seed/mike/100/100.jpg',
      image: 'https://picsum.photos/seed/post4/600/600.jpg',
      likes: 3456,
      caption: 'New recipe success! 🍕 Homemade pizza from scratch',
      timestamp: '8 HOURS AGO',
      comments: [
        { id: '1', username: 'anna_taylor', text: 'Yum! Recipe please?' },
        { id: '2', username: 'emma_wilson', text: 'Looks delicious!' }
      ]
    }
  ]

  return (
    <div className="max-w-2xl mx-auto">
      <Stories />
      {posts.map((post) => (
        <Post key={post.id} {...post} />
      ))}
    </div>
  )
}

export default Feed
