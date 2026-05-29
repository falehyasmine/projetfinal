const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedTestAlerts() {
  try {
    console.log('🚀 Starting alert seeding process...\n');

    // Check if alerts already exist
    const existingAlerts = await prisma.alert.count();
    console.log(`📊 Existing alerts in database: ${existingAlerts}`);

    // Check active alerts
    const activeAlerts = await prisma.alert.count({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
    });
    console.log(`🚨 Active alerts (DECLENCHEE or EN_COURS): ${activeAlerts}\n`);

    // Get machines to use for alerts
    const machines = await prisma.machine.findMany({
      include: {
        ligne: true,
      },
      take: 5,
    });

    if (machines.length === 0) {
      console.log('❌ No machines found in database. Please seed machines first.');
      return;
    }

    console.log(`✅ Found ${machines.length} machines to use for alerts\n`);

    // Create test alerts
    const testAlerts = [
      {
        machineName: machines[0]?.nom || 'Machine 1',
        ligneProduction: machines[0]?.ligne?.nom || 'Ligne A',
        priority: 'CRITIQUE',
        statut: 'DECLENCHEE',
        description: 'Pressure sensor malfunction detected - requires immediate attention',
      },
      {
        machineName: machines[1]?.nom || 'Machine 2',
        ligneProduction: machines[1]?.ligne?.nom || 'Ligne A',
        priority: 'CRITIQUE',
        statut: 'EN_COURS',
        description: 'Motor temperature exceeding safety threshold',
      },
      {
        machineName: machines[2]?.nom || 'Machine 3',
        ligneProduction: machines[2]?.ligne?.nom || 'Ligne B',
        priority: 'NORMAL',
        statut: 'DECLENCHEE',
        description: 'Conveyor belt speed inconsistency',
      },
      {
        machineName: machines[3]?.nom || 'Machine 4',
        ligneProduction: machines[3]?.ligne?.nom || 'Ligne B',
        priority: 'ASSISTANCE',
        statut: 'EN_COURS',
        description: 'Hydraulic system leak detected',
      },
      {
        machineName: machines[4]?.nom || 'Machine 5',
        ligneProduction: machines[4]?.ligne?.nom || 'Ligne C',
        priority: 'CRITIQUE',
        statut: 'DECLENCHEE',
        description: 'Emergency stop activated - electrical fault suspected',
      },
    ];

    console.log('📝 Creating test alerts...\n');

    for (const alertData of testAlerts) {
      const alert = await prisma.alert.create({
        data: alertData,
      });
      console.log(`✅ Created alert: [${alert.priority}] ${alert.description.substring(0, 50)}...`);
      console.log(`   Machine: ${alert.machineName} | Status: ${alert.statut}`);
    }

    console.log('\n🎉 Successfully created test alerts!');

    // Verify
    const newActiveCount = await prisma.alert.count({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
    });
    console.log(`\n📊 Total active alerts now: ${newActiveCount}`);

    // Show sample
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
    });

    console.log('\n📋 Sample active alerts:');
    sampleAlerts.forEach((alert, idx) => {
      console.log(`\n${idx + 1}. ${alert.machineName} - ${alert.ligneProduction}`);
      console.log(`   Priority: ${alert.priority} | Status: ${alert.statut}`);
      console.log(`   Description: ${alert.description}`);
      console.log(`   Created: ${alert.createdAt.toLocaleString()}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seedTestAlerts();
