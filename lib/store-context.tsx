'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { CartItem, Product, CustomerInfo, User } from './types'

interface StoreContextType {
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  cartTotal: number
  cartTotalWithDiscount: number
  itemCount: number
  coupon: string
  setCoupon: (coupon: string) => void
  discount: number
  applyCoupon: (code: string) => boolean
  customerInfo: CustomerInfo | null
  setCustomerInfo: (info: CustomerInfo) => void
  user: User | null
  login: (email: string, password: string) => boolean
  register: (email: string, password: string, name: string, phone: string, address: string) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const savedCart = localStorage.getItem('fortecell-cart')
    const savedUser = localStorage.getItem('fortecell-user')
    const savedCoupon = localStorage.getItem('fortecell-coupon')
    
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedCoupon) {
      setCoupon(savedCoupon)
      setDiscount(15)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('fortecell-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    if (user) {
      localStorage.setItem('fortecell-user', JSON.stringify(user))
    } else {
      localStorage.removeItem('fortecell-user')
    }
  }, [user])

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId))
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const cartTotalWithDiscount = cartTotal * (1 - discount / 100)

  const itemCount = cart.reduce((count, item) => count + item.quantity, 0)

  const applyCoupon = (code: string) => {
    if (code.toLowerCase() === 'fortecellsg') {
      setDiscount(15)
      setCoupon(code)
      localStorage.setItem('fortecell-coupon', code)
      return true
    }
    return false
  }

  const login = (email: string, password: string): boolean => {
    const savedUsers = localStorage.getItem('fortecell-users')
    if (savedUsers) {
      const users = JSON.parse(savedUsers)
      const foundUser = users.find(
        (u: { email: string; password: string }) => 
          u.email === email && u.password === password
      )
      if (foundUser) {
        const { password: _, ...userWithoutPassword } = foundUser
        setUser(userWithoutPassword)
        setCustomerInfo({
          name: foundUser.name,
          phone: foundUser.phone,
          address: foundUser.address,
        })
        return true
      }
    }
    return false
  }

  const register = (
    email: string,
    password: string,
    name: string,
    phone: string,
    address: string
  ): boolean => {
    const savedUsers = localStorage.getItem('fortecell-users')
    const users = savedUsers ? JSON.parse(savedUsers) : []
    
    const existingUser = users.find((u: { email: string }) => u.email === email)
    if (existingUser) {
      return false
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
      phone,
      address,
    }
    
    users.push(newUser)
    localStorage.setItem('fortecell-users', JSON.stringify(users))
    
    const { password: _, ...userWithoutPassword } = newUser
    setUser(userWithoutPassword)
    setCustomerInfo({ name, phone, address })
    
    return true
  }

  const logout = () => {
    setUser(null)
    setCustomerInfo(null)
    localStorage.removeItem('fortecell-user')
  }

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartTotalWithDiscount,
        itemCount,
        coupon,
        setCoupon,
        discount,
        applyCoupon,
        customerInfo,
        setCustomerInfo,
        user,
        login,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider')
  }
  return context
}
