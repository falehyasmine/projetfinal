// Simple diagnostic script - no external dependencies
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function quickCheck() {
  console.log('\n🔍 QUICK ALERTS CHECK\n');
  console.log('='.repeat(50));
  
  try {
    // Check total alerts
    const total = await prisma.alert.count();
    console.log(`\n📊 Total alerts: ${total}`);
    
    // Check active alerts
    const active = await prisma.alert.count({
      where: { statut: { in: ['DECLENCHEE', 'EN_COURS'] } }
    });
    console.log(`🚨 Active alerts: ${active}`);
    
    if (active === 0) {
      console.log('\n❌ PROBLEM FOUND: No active alerts!');
      console.log('   This is why the chat doesn\'t see them.\n');
      console.log('   SOLUTION: Run this command:');
      console.log('   node seed-test-alerts.js');
      console.log('\n   This will create 5 test alerts.');
    } else {
      console.log('\n✅ Active alerts found! Showing samples:\n');
      
      const samples = await prisma.alert.findMany({
        where: { statut: { in: ['DECLENCHEE', 'EN_COURS'] } },
        take: 3,
        select: {
          machineName: true,
          ligneProduction: true,
          priority: true,
          statut: true,
          description: true,
          createdAt: true,
        },
      });
      
      samples.forEach((alert, i) => {
        console.log(`${i + 1}. ${alert.machineName} - ${alert.ligneProduction}`);
        console.log(`   [${alert.priority}] ${alert.statut}`);
        console.log(`   ${alert.description}`);
        console.log(`   Created: ${new Date(alert.createdAt).toLocaleString()}\n`);
      });
      
      console.log('✅ Database looks good!');
      console.log('\nIf chat still doesn\'t see alerts:');
      console.log('1. Make sure backend is running (npm run start:dev)');
      console.log('2. Check Next.js console logs when asking about alerts');
      console.log('3. Make sure you\'re logged in');
    }
    
    console.log('\n' + '='.repeat(50) + '\n');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

quickCheck();
