const jwt = require('jsonwebtoken');

// Verifies the user has a valid, non-expired JWT token
exports.verifyToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extracts token from "Bearer <token>"

    if (!token) {
        return res.status(401).json({ status: "fail", message: "Access denied. Token missing." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Attaches { id, role } payload to request object
        next();
    } catch (error) {
        return res.status(403).json({ status: "fail", message: "Invalid or expired token." });
    }
};

// Enforces Role-Based Access Control restrictions
exports.checkRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                status: "fail", 
                message: "Unauthorized. You do not have permissions to access this feature." 
            });
        }
        next();
    };
};