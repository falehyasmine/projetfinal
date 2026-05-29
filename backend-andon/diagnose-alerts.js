const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Use built-in fetch (Node 18+) or skip if not available
const hasFetch = typeof fetch !== 'undefined';

async function fullDiagnostic() {
  console.log('═══════════════════════════════════════════════════════');
  console.log('  CHAT ALERTS DIAGNOSTIC TOOL');
  console.log('═══════════════════════════════════════════════════════\n');

  try {
    // ═══ PART 1: DATABASE CHECK ═══
    console.log('📊 PART 1: CHECKING DATABASE\n');
    console.log('─'.repeat(55));

    const totalAlerts = await prisma.alert.count();
    console.log(`Total alerts in database: ${totalAlerts}`);

    const activeAlerts = await prisma.alert.count({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
    });
    console.log(`Active alerts (DECLENCHEE/EN_COURS): ${activeAlerts}`);

    // Get alert status distribution
    const statusDistribution = await prisma.alert.groupBy({
      by: ['statut'],
      _count: { statut: true },
    });

    console.log('\nAlert distribution by status:');
    statusDistribution.forEach(s => {
      console.log(`  • ${s.statut}: ${s._count.statut}`);
    });

    // Get sample alerts
    if (activeAlerts > 0) {
      console.log('\n✅ ACTIVE ALERTS FOUND! Sample:');
      const samples = await prisma.alert.findMany({
        where: {
          statut: { in: ['DECLENCHEE', 'EN_COURS'] },
        },
        take: 2,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          machineName: true,
          ligneProduction: true,
          priority: true,
          statut: true,
          description: true,
          createdAt: true,
        },
      });

      samples.forEach((alert, idx) => {
        console.log(`\nAlert ${idx + 1}:`);
        console.log(`  Machine: ${alert.machineName}`);
        console.log(`  Line: ${alert.ligneProduction}`);
        console.log(`  Priority: ${alert.priority}`);
        console.log(`  Status: ${alert.statut}`);
        console.log(`  Description: ${alert.description}`);
      });
    } else {
      console.log('\n⚠️  NO ACTIVE ALERTS FOUND');
      console.log('   This is likely why the chat doesn\'t see them!');
      console.log('\n   SOLUTION: Run "node seed-test-alerts.js" to create test alerts');
    }

    // ═══ PART 2: BACKEND ENDPOINT CHECK ═══
    console.log('\n\n📡 PART 2: CHECKING BACKEND ENDPOINT\n');
    console.log('─'.repeat(55));

    if (!hasFetch) {
      console.log('⚠️  Fetch not available (Node < 18)');
      console.log('   Skipping backend endpoint test');
      console.log('   To test manually, use curl or a browser:');
      console.log('   http://localhost:4000/api/v1/chat/context');
    } else {
      try {
        const response = await fetch('http://localhost:4000/api/v1/chat/context', {
          headers: { 'Content-Type': 'application/json' },
        });

        if (response.ok) {
          const data = await response.json();
          console.log('✅ Backend endpoint responding successfully');
          console.log(`   Machines count: ${data.machinesCount || 0}`);
          console.log(`   Recent machines: ${data.recentMachines?.length || 0}`);
          console.log(`   Active alerts: ${data.activeAlerts?.length || 0}`);
          console.log(`   Team members: ${data.teamMembers?.length || 0}`);

          if (data.activeAlerts && data.activeAlerts.length > 0) {
            console.log('\n   ✅ Backend IS returning alerts!');
            console.log('   First alert from backend:');
            const alert = data.activeAlerts[0];
            console.log(`     Machine: ${alert.machineName}`);
            console.log(`     Priority: ${alert.priority}`);
            console.log(`     Status: ${alert.statut}`);
            console.log(`     Description: ${alert.description?.substring(0, 60)}...`);
          } else {
            console.log('\n   ⚠️  Backend returns NO alerts');
            console.log('   Check:');
            console.log('   1. Are there alerts with status DECLENCHEE or EN_COURS?');
            console.log('   2. Is the Prisma query correct in chat.controller.ts?');
          }
        } else {
          console.log(`❌ Backend endpoint error: ${response.status} ${response.statusText}`);
          console.log('   Make sure backend is running: npm run start:dev');
        }
      } catch (error) {
        console.log('❌ Cannot reach backend endpoint');
        console.log(`   Error: ${error.message}`);
        console.log('\n   SOLUTION: Start the backend server:');
        console.log('   cd backend-andon && npm run start:dev');
      }
    }

    // ═══ PART 3: SUMMARY & RECOMMENDATIONS ═══
    console.log('\n\n📋 PART 3: DIAGNOSTIC SUMMARY\n');
    console.log('─'.repeat(55));

    if (activeAlerts === 0) {
      console.log('❌ ISSUE IDENTIFIED: No active alerts in database');
      console.log('\n   SOLUTION:');
      console.log('   node seed-test-alerts.js');
      console.log('\n   This will create 5 test alerts with different priorities.');
    } else {
      console.log('✅ Database has active alerts');
      console.log('\n   Next steps:');
      console.log('   1. Check browser console when asking chat about alerts');
      console.log('   2. Check Next.js terminal for logs like:');
      console.log('      • "✅ Context data received from backend"');
      console.log('      • "📊 Active alerts count: X"');
      console.log('      • "📢 Adding X alerts to context"');
      console.log('   3. Look for "PROMPT_TO_AI" log showing alerts in context');
    }

    console.log('\n   If chat still doesn\'t see alerts after fixing database:');
    console.log('   • Verify user is logged in (JWT token present)');
    console.log('   • Check Next.js console logs for errors');
    console.log('   • Verify GROQ_API_KEY is configured');

  } catch (error) {
    console.error('\n❌ DIAGNOSTIC ERROR:', error);
  } finally {
    await prisma.$disconnect();
  }

  console.log('\n═══════════════════════════════════════════════════════\n');
}

fullDiagnostic();
