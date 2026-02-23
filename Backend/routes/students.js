import { Router } from 'express';
import { Student } from '../models/Student.js';
import { adminAuth } from '../middleware/adminAuth.js';

const router = Router();

router.get('/', adminAuth, async (req, res) => {
  try {
    const students = await Student.find({}).sort({ createdAt: -1 }).lean();
    const list = students.map((s) => ({
      id: s._id.toString(),
      email: s.email,
      name: s.name || '',
      createdAt: s.createdAt,
    }));
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', adminAuth, async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email || typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ error: 'Email is required' });
    }
    const student = await Student.create({
      email: email.trim().toLowerCase(),
      name: (name || '').trim(),
    });
    res.status(201).json({
      id: student._id.toString(),
      email: student.email,
      name: student.name || '',
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'This email is already added' });
    }
    res.status(500).json({ error: err.message });
  }
});

export default router;
