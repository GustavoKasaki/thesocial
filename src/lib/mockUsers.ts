export interface MockUser {
  id: string
  username: string
  name: string
  email: string
  password: string // In production, this would be hashed
}

export const mockUsers: MockUser[] = [
  {
    id: '1',
    username: 'gustavo.kasaki',
    name: 'Gustavo Kasaki',
    email: 'gustavo@example.com',
    password: '123456'
  },
  {
    id: '2',
    username: 'jane_smith',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password456'
  },
  {
    id: '3',
    username: 'admin',
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123'
  }
  // Add more users as needed
]
