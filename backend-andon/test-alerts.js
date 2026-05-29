const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testAlerts() {
  try {
    console.log('🔍 Testing alerts query...\n');

    // Test 1: Count all alerts
    const totalAlerts = await prisma.alert.count();
    console.log(`📊 Total alerts in database: ${totalAlerts}`);

    // Test 2: Count alerts with specific statuses
    const activeAlerts = await prisma.alert.count({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
    });
    console.log(`🚨 Active alerts (DECLENCHEE or EN_COURS): ${activeAlerts}`);

    // Test 3: Get all alert statuses
    const allStatuses = await prisma.alert.groupBy({
      by: ['statut'],
      _count: {
        statut: true,
      },
    });
    console.log('\n📋 Alerts by status:');
    allStatuses.forEach(s => {
      console.log(`  - ${s.statut}: ${s._count.statut}`);
    });

    // Test 4: Get sample active alerts
    const sampleAlerts = await prisma.alert.findMany({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
      take: 3,
      orderBy: {
        createdAt: 'desc',
      },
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

    console.log('\n🔍 Sample active alerts:');
    sampleAlerts.forEach((alert, idx) => {
      console.log(`\nAlert ${idx + 1}:`);
      console.log(`  ID: ${alert.id}`);
      console.log(`  Machine: ${alert.machineName}`);
      console.log(`  Line: ${alert.ligneProduction}`);
      console.log(`  Priority: ${alert.priority}`);
      console.log(`  Status: ${alert.statut}`);
      console.log(`  Description: ${alert.description || 'N/A'}`);
      console.log(`  Created: ${alert.createdAt}`);
    });

    // Test 5: Get recent alerts (any status)
    const recentAlerts = await prisma.alert.findMany({
      take: 5,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        machineName: true,
        statut: true,
        createdAt: true,
      },
    });

    console.log('\n📅 5 most recent alerts (any status):');
    recentAlerts.forEach((alert, idx) => {
      console.log(`  ${idx + 1}. ${alert.machineName} - ${alert.statut} (${alert.createdAt.toISOString()})`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testAlerts();
