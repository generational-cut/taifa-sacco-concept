import { createContext, useContext } from 'react'

export const ChatContext = createContext<{ open: () => void }>({ open: () => {} })
export const useChat = () => useContext(ChatContext)
