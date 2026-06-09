import { prisma } from './src/lib/prisma.js';

async function test() {
  try {
    console.log('Testing User + Settings query...');
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { settings: true }
    });
    console.log('User + Settings query successful:', !!user);
  } catch (error) {
    console.error('Error in User + Settings query:', error);
  }

  try {
    console.log('Testing Tasks query...');
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { tasks: true }
    });
    console.log('Tasks query successful:', user?.tasks?.length);
  } catch (error) {
    console.error('Error in Tasks query:', error);
  }

  try {
    console.log('Testing Wins query...');
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { wins: { orderBy: { date: 'desc' } } }
    });
    console.log('Wins query successful:', user?.wins?.length);
  } catch (error) {
    console.error('Error in Wins query:', error);
  }

  try {
    console.log('Testing Habits query...');
    const user = await prisma.user.findUnique({
      where: { username: 'lawvic' },
      include: { habits: true }
    });
    console.log('Habits query successful:', user?.habits?.length);
  } catch (error) {
    console.error('Error in Habits query:', error);
  }

  await prisma.$disconnect();
}

test();
