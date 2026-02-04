import { NextRequest, NextResponse } from 'next/server'
import { mockUsers, MockUser } from '@/src/lib/mockUsers'

export async function POST(request: NextRequest) {
  try {
    const { username, email, password, name } = await request.json()

    // Check if username already exists
    const existingUsername = mockUsers.find((u) => u.username === username)
    if (existingUsername) {
      return NextResponse.json(
        { error: 'Username already exists' },
        { status: 400 }
      )
    }

    // Check if email already exists
    const existingEmail = mockUsers.find((u) => u.email === email)
    if (existingEmail) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      )
    }

    // Create new user
    const newUser: MockUser = {
      id: (mockUsers.length + 1).toString(),
      username,
      name,
      email,
      password // In production, hash this
    }

    // Add to mock users (in production, save to database)
    mockUsers.push(newUser)

    // Return user data (excluding password)
    const { password: _, ...userWithoutPassword } = newUser
    return NextResponse.json({ user: userWithoutPassword })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
