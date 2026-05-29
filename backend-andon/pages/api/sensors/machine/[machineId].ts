import { prisma } from '../../../../prismaClient';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { machineId } = req.query;

    try {
      // Récupérer les données de la machine depuis la base de données
      const machineData = await prisma.machine.findUnique({
        where: { id: machineId },
      });

      if (!machineData) {
        return res.status(404).json({ error: 'Machine not found' });
      }

      res.status(200).json(machineData);
    } catch (error) {
      console.error('Error fetching machine data:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}