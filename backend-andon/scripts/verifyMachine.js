import { prisma } from '../dist/prismaClient.js';

async function verifyMachine() {
  try {
    const machine = await prisma.machine.findUnique({
      where: { id: 'Machine_01' },
    });

    if (machine) {
      console.log('Machine found:', machine);
    } else {
      console.log('Machine not found');
    }
  } catch (error) {
    console.error('Error verifying machine:', error);
  } finally {
    await prisma.$disconnect();
  }
}

verifyMachine();