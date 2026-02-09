import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/src/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: NextRequest) {
  try {
    const { username, email, password, displayName } = await request.json()

    // Log non-sensitive signup info for debugging in dev
    try {
      console.debug('Signup payload:', {
        username,
        email,
        hasPassword: !!password
      })
    } catch {}

    if (!username || !email || !password) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const existingUsername = await prisma.user.findUnique({
      where: { username }
    })
    if (existingUsername) {
      return NextResponse.json(
        { error: 'Username already exists' },
        { status: 400 }
      )
    }

    const existingEmail = await prisma.user.findUnique({ where: { email } })
    if (existingEmail) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      )
    }

    const hashed = await bcrypt.hash(password, 10)

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashed,
        displayName: displayName || null
      }
    })

    const { password: _, ...userWithoutPassword } = newUser
    return NextResponse.json({ user: userWithoutPassword })
  } catch (error: any) {
    console.error('Signup error:', error)
    // Handle Prisma unique constraint error
    if (error && error.code === 'P2002') {
      const target = error.meta?.target || []
      return NextResponse.json(
        { error: 'Unique constraint failed', target },
        { status: 409 }
      )
    }

    const body: any = { error: 'Internal server error' }
    if (process.env.NODE_ENV !== 'production') {
      body.details = String(error)
      body.stack = error?.stack
    }
    return NextResponse.json(body, { status: 500 })
  }
}
