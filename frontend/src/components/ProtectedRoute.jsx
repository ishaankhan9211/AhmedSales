import React from 'react';
import { Navigate } from 'react-router-dom';
import { adminApi } from '../services/api';

export const ProtectedRoute = ({ children }) => {
  const isAuthenticated = adminApi.isAuthenticated();

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};
