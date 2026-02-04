import { NextRequest, NextResponse } from 'next/server'
import { mockUsers } from '@/src/lib/mockUsers'

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Find user by username
    const user = mockUsers.find((u) => u.username === username)

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      )
    }

    // Check password (in production, use bcrypt)
    if (user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid username or password' },
        { status: 401 }
      )
    }

    // Return user data (excluding password)
    const { password: _, ...userWithoutPassword } = user
    return NextResponse.json({ user: userWithoutPassword })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
