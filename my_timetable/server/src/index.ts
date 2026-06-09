import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { prisma } from './lib/prisma.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

// Get all tasks for a user (default to 'lawvic' for now)
app.get('/api/tasks', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { tasks: true }
    });
    res.json(user?.tasks || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Update task details
app.patch('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  const { completed, day, time, title, type, category, energy, priority } = req.body;
  try {
    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(completed !== undefined && { completed }),
        ...(day && { day }),
        ...(time && { time }),
        ...(title && { title }),
        ...(type && { type }),
        ...(category && { category }),
        ...(energy && { energy }),
        ...(priority && { priority }),
      }
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Create new task
app.post('/api/tasks', async (req, res) => {
  const { day, time, title, type, category, energy, priority } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { username: 'lawvic' } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const task = await prisma.task.create({
      data: {
        userId: user.id,
        day,
        time,
        title,
        type,
        category,
        energy,
        priority: priority || 'Q4'
      }
    });
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.task.delete({ where: { id } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Get user XP and Levels
app.get('/api/user', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { settings: true }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Add award XP endpoint
app.post('/api/xp', async (req, res) => {
  const { category, amount } = req.body;
  const xpField = `${category.toLowerCase()}XP` as keyof any;
  
  try {
    const user = await prisma.user.update({
      where: { username: 'lawvic' },
      data: {
        [xpField]: { increment: amount }
      }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to award XP' });
  }
});

// Wins/Journal
app.get('/api/wins', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { wins: { orderBy: { date: 'desc' } } }
    });
    res.json(user?.wins || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wins' });
  }
});

// Habits
app.get('/api/habits', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { habits: true }
    });
    res.json(user?.habits || []);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch habits' });
  }
});

app.post('/api/habits', async (req, res) => {
  const { title, frequency } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { username: 'lawvic' } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const habit = await prisma.habit.create({
      data: { userId: user.id, title, frequency }
    });
    res.json(habit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create habit' });
  }
});

app.post('/api/habits/:id/done', async (req, res) => {
  const { id } = req.params;
  try {
    const habit = await prisma.habit.findUnique({ where: { id } });
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    
    const updatedHabit = await prisma.habit.update({
      where: { id },
      data: {
        streak: { increment: 1 },
        lastDone: new Date()
      }
    });
    res.json(updatedHabit);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update habit' });
  }
});

app.post('/api/wins', async (req, res) => {
  const { text } = req.body;
  try {
    const user = await prisma.user.findUnique({ where: { username: 'lawvic' } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const win = await prisma.win.create({
      data: {
        userId: user.id,
        text
      }
    });
    res.json(win);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save win' });
  }
});

app.listen(PORT, () => {
  console.log(`LAW-VIC Mission Control Server running on port ${PORT}`);
});
