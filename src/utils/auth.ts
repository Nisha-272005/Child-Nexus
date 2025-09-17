
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// User roles
export type Role = 'user' | 'advocate' | 'admin';

// User interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  profileImg?: string;
}

// Auth state interface
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: Role) => Promise<boolean>;
  logout: () => void;
  registerUser: (name: string, email: string, password: string, role: Role) => Promise<boolean>;
  // Mock users for development
  mockUsers: Record<string, { password: string; user: User }>;
}

// Create auth store with persistence
export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      // Mock users for development (will be replaced with real auth later)
      mockUsers: {
        'user@example.com': {
          password: 'password',
          user: {
            id: '1',
            name: 'John Doe',
            email: 'user@example.com',
            role: 'user'
          }
        },
        'advocate@example.com': {
          password: 'password',
          user: {
            id: '2',
            name: 'Jane Smith',
            email: 'advocate@example.com',
            role: 'advocate',
            profileImg: 'https://randomuser.me/api/portraits/women/44.jpg'
          }
        },
        'admin@example.com': {
          password: 'password',
          user: {
            id: '3',
            name: 'Admin User',
            email: 'admin@example.com',
            role: 'admin'
          }
        },
        'karnashaiva81@gmail.com': {
          password: 'Chethukarna@143',
          user: {
            id: '4',
            name: 'Karna',
            email: 'karnashaiva81@gmail.com',
            role: 'user',
            profileImg: '/lovable-uploads/9367c98b-f03d-4ddd-baed-f22e9bb3ba4a.png'
          }
        }
      },

      // Mock login function with improved debugging
      login: async (email: string, password: string, role: Role) => {
        console.log(`Login attempt: ${email}, role: ${role}`);
        return new Promise<boolean>((resolve) => {
          setTimeout(() => {
            const mockUsers = get().mockUsers;
            const foundUser = mockUsers[email];
            
            console.log("Found user:", foundUser);
            
            if (foundUser) {
              // Check if the password is correct
              if (foundUser.password === password) {
                console.log("Login successful, setting user");
                set({ user: foundUser.user, isAuthenticated: true });
                resolve(true);
              } else {
                console.log("Login failed - password doesn't match");
                resolve(false);
              }
            } else {
              console.log("Login failed - user not found");
              resolve(false);
            }
          }, 500); // Simulate network delay
        });
      },
      
      // Register new user - updated to actually save the user
      registerUser: async (name: string, email: string, password: string, role: Role) => {
        console.log(`Register attempt: ${name}, ${email}, role: ${role}`);
        return new Promise<boolean>((resolve) => {
          setTimeout(() => {
            const mockUsers = get().mockUsers;
            
            // Check if user already exists
            if (mockUsers[email]) {
              console.log("User already exists");
              resolve(false);
              return;
            }
            
            // Create new user
            const newUser = {
              id: `${Object.keys(mockUsers).length + 1}`,
              name,
              email,
              role
            };
            
            // Add to mock users
            const updatedMockUsers = {
              ...mockUsers,
              [email]: {
                password,
                user: newUser
              }
            };
            
            // Update state
            set({ mockUsers: updatedMockUsers });
            console.log("User registered successfully:", newUser);
            resolve(true);
          }, 500);
        });
      },
      
      // Logout function
      logout: () => {
        console.log("Logging out user");
        set({ user: null, isAuthenticated: false });
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

// Helper function to check if user has specific role
export const userHasRole = (user: User | null, role: Role): boolean => {
  if (!user) return false;
  return user.role === role;
};

// Helper function for protected routes
export const isAuthorized = (user: User | null, allowedRoles: Role[]): boolean => {
  if (!user) return false;
  return allowedRoles.includes(user.role);
};
