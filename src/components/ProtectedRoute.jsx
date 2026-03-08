import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ allowedRoles }) => {
    const { token, role, loading } = useAuth();

    // 1. Show a loading spinner during initial context check
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    // 2. Redirect unauthenticated users to login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // 3. Role-based routing check
    if (allowedRoles && !allowedRoles.includes(role)) {
        // Redirect to a base dashboard or an "unauthorized" page
        return <Navigate to="/" replace />;
    }

    // If valid, render child routes
    return <Outlet />;
};

export default ProtectedRoute;
