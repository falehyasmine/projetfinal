"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const prismaClient_1 = require("../../../../prismaClient");
async function handler(req, res) {
    if (req.method === 'GET') {
        const { machineId } = req.query;
        try {
            const machineData = await prismaClient_1.prisma.machine.findUnique({
                where: { id: machineId },
            });
            if (!machineData) {
                return res.status(404).json({ error: 'Machine not found' });
            }
            res.status(200).json(machineData);
        }
        catch (error) {
            console.error('Error fetching machine data:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }
    else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}
//# sourceMappingURL=%5BmachineId%5D.js.map