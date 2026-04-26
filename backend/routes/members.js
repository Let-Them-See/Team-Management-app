const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Member = require('../models/Member');

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// @route   POST /api/members
// @desc    Add a new team member
// @access  Public
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { 
            name, 
            rollNumber, 
            year, 
            degree, 
            email, 
            aboutProject, 
            hobbies, 
            certificate, 
            internship, 
            aboutYourAim 
        } = req.body;

        const image = req.file ? req.file.filename : '';

        const newMember = new Member({
            name,
            rollNumber,
            year,
            degree,
            email,
            aboutProject,
            hobbies,
            certificate,
            internship,
            aboutYourAim,
            image
        });

        const savedMember = await newMember.save();
        res.status(201).json({ success: true, member: savedMember });
    } catch (error) {
        console.error('Error creating member:', error);
        res.status(500).json({ success: false, message: 'Server error while adding member', error: error.message });
    }
});

// @route   GET /api/members
// @desc    Get all members
// @access  Public
router.get('/', async (req, res) => {
    try {
        const members = await Member.find().sort({ createdAt: -1 });
        res.status(200).json(members);
    } catch (error) {
        console.error('Error fetching members:', error);
        res.status(500).json({ success: false, message: 'Server error while fetching members', error: error.message });
    }
});

// @route   GET /api/members/:id
// @desc    Get member by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const member = await Member.findById(req.params.id);
        if (!member) {
            return res.status(404).json({ success: false, message: 'Member not found' });
        }
        res.status(200).json(member);
    } catch (error) {
        console.error('Error fetching member details:', error);
        res.status(500).json({ success: false, message: 'Server error while fetching member', error: error.message });
    }
});

module.exports = router;
