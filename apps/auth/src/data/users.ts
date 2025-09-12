import * as bcrypt from 'bcrypt';

export interface User {
  id: string;
  username: string;
  password: string;
  email?: string;
  name?: string;
  roles: string[];
}

// Trong thực tế, passwords đã được hashed trước khi lưu vào database
// Đây là ví dụ với bcrypt hashed passwords (salt rounds = 10)
export const users: User[] = [
  {
    id: '1',
    username: 'admin',
    // Hashed từ 'admin123'
    password: '$2b$10$UlHcpUMX.KzpDG9pbYnQv.GlJqo4U14seADLLIT.2lgl28E5YLJTq',
    email: 'admin@example.com',
    name: 'Admin User',
    roles: ['admin', 'user'],
  },
  {
    id: '2',
    username: 'user',
    // Hashed từ 'user123'
    password: '$2b$10$6VJhcQPxwnGXVGIEhfBRU.fpIUVzEyNg3t1a49t.fZcI08hfO.cra',
    email: 'user@example.com',
    name: 'Regular User',
    roles: ['user'],
  },
];

export const findUserByUsername = (username: string): User | undefined => {
  return users.find(user => user.username === username);
};

export const validateUser = async (
  username: string,
  password: string
): Promise<Omit<User, 'password'> | null> => {
  const user = findUserByUsername(username);

  if (!user) {
    return null;
  }

  // Kiểm tra password với bcrypt
  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (isPasswordValid) {
    // Không trả về password trong kết quả
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  return null;
};
