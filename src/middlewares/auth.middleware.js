const jwt = require('jsonwebtoken');

// ✅ Verify JWT Token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Save user info in request
        req.user = decoded; // { id, role }

        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
};

// ✅ Role-based Access Control
const allowRoles = (...roles) => {
    return (req, res, next) => {
        // Check if user exists
        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        // Check role
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden: Access denied" });
        }

        next();
    };
};

// ✅ EXPORT BOTH FUNCTIONS
module.exports = {
    verifyToken,
    allowRoles
};
