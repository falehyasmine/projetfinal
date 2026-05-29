// Test script to verify chat context endpoint
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function testChatContext() {
  console.log('\n🧪 TESTING CHAT CONTEXT ENDPOINT\n');
  console.log('='.repeat(60));
  
  try {
    // Simulate what the backend endpoint does
    console.log('\n1️⃣  Querying active alerts (DECLENCHEE or EN_COURS)...');
    
    const alerts = await prisma.alert.findMany({
      where: {
        statut: {
          in: ['DECLENCHEE', 'EN_COURS'],
        },
      },
      take: 10,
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
        technicien: {
          select: {
            nom: true,
            prenom: true,
          },
        },
      },
    });

    console.log(`✅ Found ${alerts.length} active alerts\n`);

    if (alerts.length === 0) {
      console.log('❌ NO ALERTS FOUND!');
      console.log('   Run: node seed-test-alerts.js');
      return;
    }

    // Show what will be sent to the AI
    console.log('2️⃣  Building AI context prompt...\n');
    console.log('─'.repeat(60));
    console.log('CONTEXT THAT WILL BE SENT TO AI:');
    console.log('─'.repeat(60));
    
    let contextPrompt = '\nActive Alerts (' + alerts.length + '):\n';
    
    alerts.slice(0, 5).forEach((a) => {
      const priorityLabel = a.priority === 'CRITIQUE' ? 'CRITICAL' : 
                           a.priority === 'ASSISTANCE' ? 'NEEDS ASSISTANCE' : 
                           'NORMAL';
      const statusLabel = a.statut === 'DECLENCHEE' ? 'TRIGGERED' : 
                         a.statut === 'EN_COURS' ? 'IN PROGRESS' : 
                         a.statut;
      contextPrompt += `- [${priorityLabel}] ${a.description} on ${a.machineName} - ${a.ligneProduction} (Status: ${statusLabel})\n`;
    });
    
    console.log(contextPrompt);
    console.log('─'.repeat(60));

    console.log('\n3️⃣  Sample alert details:\n');
    
    const sample = alerts[0];
    console.log('First Alert:');
    console.log(`  Machine: ${sample.machineName}`);
    console.log(`  Line: ${sample.ligneProduction}`);
    console.log(`  Priority: ${sample.priority} (${sample.priority === 'CRITIQUE' ? 'CRITICAL' : sample.priority})`);
    console.log(`  Status: ${sample.statut} (${sample.statut === 'DECLENCHEE' ? 'TRIGGERED' : 'IN PROGRESS'})`);
    console.log(`  Description: ${sample.description}`);
    console.log(`  Created: ${sample.createdAt.toLocaleString()}`);
    
    console.log('\n✅ SUCCESS! The chat should now see these alerts.');
    console.log('\n📝 To test:');
    console.log('   1. Go to the assistant page');
    console.log('   2. Ask: "Show me the active alerts"');
    console.log('   3. The AI should respond with the alerts listed above');
    
    console.log('\n💡 Check Next.js console for these logs:');
    console.log('   • "📊 Active alerts count: ' + alerts.length + '"');
    console.log('   • "📢 Adding ' + alerts.length + ' alerts to context"');
    
  } catch (error) {
    console.error('\n❌ Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
  
  console.log('\n' + '='.repeat(60) + '\n');
}

testChatContext();
