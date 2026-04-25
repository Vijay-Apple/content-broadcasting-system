const express = require('express');
const router = express.Router();

const {
    uploadContent,
    getPendingContent,
    approveContent,
    rejectContent,
    getLiveContent
} = require('../controllers/content.controller');

const upload = require('../middlewares/upload.middleware');
const { verifyToken, allowRoles } = require('../middlewares/auth.middleware');


// ===================== TEACHER =====================

// ✅ Upload content (Teacher only)
router.post(
    '/upload',
    verifyToken,
    allowRoles('teacher'),
    upload.single('file'),
    uploadContent
);


// ===================== PRINCIPAL =====================

// ✅ View all pending content
router.get(
    '/pending',
    verifyToken,
    allowRoles('principal'),
    getPendingContent
);

// ✅ Approve content
router.patch(
    '/:id/approve',
    verifyToken,
    allowRoles('principal'),
    approveContent
);

// ✅ Reject content
router.patch(
    '/:id/reject',
    verifyToken,
    allowRoles('principal'),
    rejectContent
);


// ===================== PUBLIC (NO AUTH) =====================

// ✅ Get live content (Scheduling + Rotation)
router.get(
    '/live/:teacherId',
    getLiveContent
);


module.exports = router;
