/**
 * Auth Context
 * Global authentication state management with real API integration
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  User,
  AuthState,
  LoginCredentials,
  SignupData,
} from "@/types/user.types";
import { api, ApiError } from "@/utils/api";
import { API_ENDPOINTS } from "@/utils/constants";

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Transform backend user data to frontend format
  const transformUser = (backendUser: any): User => {
    return {
      id: backendUser.id,
      email: backendUser.email,
      fullName: backendUser.name, // Backend: name → Frontend: fullName
      role: backendUser.role === "TAKER" ? "quest_taker" : "quest_creator",
      age: backendUser.age,
      profilePicture: backendUser.profilePicture,
      bio: backendUser.bio,
      rating: Number(backendUser.rating) || 0,
      memberSince: backendUser.createdAt,
      isActive: backendUser.isActive,
      skillLevel: backendUser.skillLevel?.toLowerCase() as any,
      occupation: backendUser.occupation,
      organizationType: backendUser.organizationType?.toLowerCase() as any,
      totalEarnings: Number(backendUser.totalEarnings) || 0,
      completedQuests: backendUser.questsCompleted || 0,
      questsPosted: backendUser.questsPosted || 0,
    };
  };

  // Check for existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          // Fetch current user from backend
          const response = await api.get<{
            success: boolean;
            data: { user: any };
          }>(API_ENDPOINTS.AUTH.ME);
          const transformedUser = transformUser(response.data.user);
          setUser(transformedUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        // Clear invalid token
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await api.post<{
        success: boolean;
        data: { token: string; user: any };
      }>(API_ENDPOINTS.AUTH.LOGIN, credentials);

      const { token, user: userData } = response.data; // response.data contains { token, user }

      // Transform backend user to frontend format
      const transformedUser = transformUser(userData);

      // Store token
      localStorage.setItem("token", token);

      if (credentials.rememberMe) {
        localStorage.setItem("user", JSON.stringify(transformedUser));
      }

      setUser(transformedUser);
      setIsAuthenticated(true);
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(
        apiError.message || "Login failed. Please check your credentials.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupData) => {
    setIsLoading(true);
    try {
      // Transform data to match backend schema (all enums must be uppercase)
      const backendData: any = {
        email: data.email,
        password: data.password,
        name: data.fullName, // Backend expects "name" not "fullName"
        role: data.role === "quest_taker" ? "TAKER" : "CREATOR",
      };

      // Only add optional fields if they have values (not empty strings)
      if (data.organizationType) {
        backendData.organizationType = data.organizationType.toUpperCase(); // INDIVIDUAL, NGO, BUSINESS
      }

      if (data.occupation && data.occupation.trim()) {
        backendData.occupation = data.occupation.trim();
      }

      // Use single register endpoint (backend expects role in body)
      const response = await api.post<{
        success: boolean;
        data: { token: string; user: any };
      }>(API_ENDPOINTS.AUTH.REGISTER, backendData);

      const { token, user: userData } = response.data; // response.data contains { token, user }

      // Transform backend user to frontend format
      const transformedUser = transformUser(userData);

      // Store token and user
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(transformedUser));

      setUser(transformedUser);
      setIsAuthenticated(true);
    } catch (error) {
      const apiError = error as ApiError;
      throw new Error(apiError.message || "Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
