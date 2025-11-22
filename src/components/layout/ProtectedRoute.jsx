import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to appropriate dashboard based on role
        if (user.role === 'student') return <Navigate to="/student" replace />;
        if (user.role === 'tnp') return <Navigate to="/tnp" replace />;
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
