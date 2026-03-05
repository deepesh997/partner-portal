import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { ThemeProvider } from '@/app/system/theme/ThemeProvider';
import { AuthProvider } from '@/app/system/auth/AuthProvider';
import { ChatLayout } from '@/app/system/layout/ChatLayout';
import { ProtectedRoute } from '@/app/system/navigation/guards/ProtectedRoute';
import { LoginPage } from '@/app/system/pages/LoginPage';
import { DashboardPage } from '@/app/system/pages/DashboardPage';

// Import existing pages
import { Products } from './components/pages/Products';
import { Operations } from './components/pages/Operations';
import { Projects } from './components/pages/Projects';
import { Communication } from './components/pages/Communication';
import { UserManagement } from './components/pages/UserManagement';
import { Settings } from './components/pages/Settings';
import { PartnerOnboarding } from './components/pages/PartnerOnboarding';
import { TierManagement } from './components/pages/TierManagement';
import { RegionManagement } from './components/pages/RegionManagement';

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected routes with ChatLayout */}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <ChatLayout>
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      
                      {/* Product Module */}
                      <Route 
                        path="/products" 
                        element={
                          <ProtectedRoute requiredPermission="products.view">
                            <Products />
                          </ProtectedRoute>
                        } 
                      />
                      
                      {/* Operations */}
                      <Route 
                        path="/operations" 
                        element={
                          <ProtectedRoute requiredPermission="leads.view">
                            <Operations />
                          </ProtectedRoute>
                        } 
                      />
                      
                      {/* Projects */}
                      <Route 
                        path="/projects" 
                        element={
                          <ProtectedRoute requiredPermission="projects.view">
                            <Projects />
                          </ProtectedRoute>
                        } 
                      />
                      
                      {/* Communication */}
                      <Route path="/communication" element={<Communication />} />
                      
                      {/* Partner Management */}
                      <Route 
                        path="/partner-onboarding" 
                        element={
                          <ProtectedRoute requiredPermission="partners.manage">
                            <PartnerOnboarding />
                          </ProtectedRoute>
                        } 
                      />
                      <Route 
                        path="/tier-management" 
                        element={
                          <ProtectedRoute requiredPermission="partners.manage">
                            <TierManagement />
                          </ProtectedRoute>
                        } 
                      />
                      <Route 
                        path="/region-management" 
                        element={
                          <ProtectedRoute requiredPermission="partners.manage">
                            <RegionManagement />
                          </ProtectedRoute>
                        } 
                      />
                      
                      {/* User Management */}
                      <Route 
                        path="/user-management" 
                        element={
                          <ProtectedRoute requiredPermission="users.manage">
                            <UserManagement />
                          </ProtectedRoute>
                        } 
                      />
                      
                      {/* Settings */}
                      <Route 
                        path="/settings" 
                        element={
                          <ProtectedRoute requiredPermission="settings.view">
                            <Settings />
                          </ProtectedRoute>
                        } 
                      />

                      {/* 404 */}
                      <Route path="*" element={<div className="p-6">Page not found</div>} />
                    </Routes>
                  </ChatLayout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}