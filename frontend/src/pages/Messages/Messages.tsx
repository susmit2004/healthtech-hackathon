import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../../context/AuthContext'
import { messageAPI } from '../../utils/api'
import './Messages.css'

interface User {
  _id: string
  name: string
  email: string
  role: string
}

interface Message {
  _id: string
  sender: User
  receiver: User
  content: string
  read: boolean
  createdAt: string
}

interface Conversation {
  user: User
  lastMessage: Message
  unreadCount: number
}

const Messages = () => {
  const { user } = useAuth()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<User[]>([])
  const [showSearch, setShowSearch] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    if (selectedUser) {
      fetchMessages(selectedUser._id)
      // Poll for new messages every 3 seconds
      const interval = setInterval(() => {
        fetchMessages(selectedUser._id, true)
      }, 3000)
      return () => clearInterval(interval)
    }
  }, [selectedUser])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const fetchConversations = async () => {
    try {
      setLoading(true)
      const response = await messageAPI.getConversations()
      setConversations(response.data)
    } catch (error) {
      console.error('Error fetching conversations:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (otherUserId: string, silent = false) => {
    try {
      if (!silent) setLoading(true)
      const response = await messageAPI.getMessages(otherUserId)
      setMessages(response.data)
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      if (!silent) setLoading(false)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedUser) return

    try {
      setSending(true)
      await messageAPI.sendMessage(selectedUser._id, newMessage.trim())
      setNewMessage('')
      await fetchMessages(selectedUser._id, true)
      await fetchConversations()
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setSending(false)
    }
  }

  const handleSearchUsers = async (query: string) => {
    setSearchQuery(query)
    if (query.trim().length < 2) {
      setSearchResults([])
      return
    }

    try {
      const response = await messageAPI.searchUsers(query)
      setSearchResults(response.data)
    } catch (error) {
      console.error('Error searching users:', error)
    }
  }

  const handleSelectUser = (selectedUser: User) => {
    setSelectedUser(selectedUser)
    setShowSearch(false)
    setSearchQuery('')
    setSearchResults([])
  }

  const formatTime = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    } else if (diffInHours < 48) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  return (
    <div className="messages-page">
      <div className="messages-container">
        {/* Conversations List */}
        <div className="conversations-sidebar">
          <div className="conversations-header">
            <h2>Messages</h2>
            <button 
              className="btn-new-message"
              onClick={() => setShowSearch(!showSearch)}
              title="New Message"
            >
              ✏️
            </button>
          </div>

          {showSearch && (
            <div className="search-users">
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => handleSearchUsers(e.target.value)}
                className="search-input"
              />
              {searchResults.length > 0 && (
                <div className="search-results">
                  {searchResults.map(user => (
                    <div
                      key={user._id}
                      className="search-result-item"
                      onClick={() => handleSelectUser(user)}
                    >
                      <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                      <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-role">{user.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="conversations-list">
            {loading && conversations.length === 0 ? (
              <div className="loading-conversations">Loading...</div>
            ) : conversations.length === 0 ? (
              <div className="no-conversations">
                <span className="icon">💬</span>
                <p>No messages yet</p>
                <p className="hint">Click ✏️ to start a conversation</p>
              </div>
            ) : (
              conversations.map(conversation => (
                <div
                  key={conversation.user._id}
                  className={`conversation-item ${selectedUser?._id === conversation.user._id ? 'active' : ''}`}
                  onClick={() => handleSelectUser(conversation.user)}
                >
                  <div className="user-avatar">
                    {conversation.user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-header">
                      <span className="user-name">{conversation.user.name}</span>
                      <span className="message-time">
                        {formatTime(conversation.lastMessage.createdAt)}
                      </span>
                    </div>
                    <div className="last-message">
                      {conversation.lastMessage.sender._id === user?._id ? 'You: ' : ''}
                      {conversation.lastMessage.content}
                    </div>
                  </div>
                  {conversation.unreadCount > 0 && (
                    <div className="unread-badge">{conversation.unreadCount}</div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Messages Area */}
        <div className="messages-area">
          {selectedUser ? (
            <>
              <div className="messages-header">
                <div className="selected-user-info">
                  <div className="user-avatar large">
                    {selectedUser.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{selectedUser.name}</h3>
                    <p className="user-role">{selectedUser.role}</p>
                  </div>
                </div>
              </div>

              <div className="messages-list">
                {messages.map(message => (
                  <div
                    key={message._id}
                    className={`message-item ${message.sender._id === user?._id ? 'sent' : 'received'}`}
                  >
                    <div className="message-bubble">
                      <p>{message.content}</p>
                      <span className="message-time">{formatTime(message.createdAt)}</span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <form className="message-input-form" onSubmit={handleSendMessage}>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  disabled={sending}
                />
                <button type="submit" disabled={sending || !newMessage.trim()}>
                  {sending ? '⏳' : '📤'}
                </button>
              </form>
            </>
          ) : (
            <div className="no-conversation-selected">
              <span className="icon">💬</span>
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the list or start a new one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Messages
