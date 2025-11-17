import { v4 as uuidv4 } from 'uuid';

let gateways = [];

// POST /gateways
export const createGateway = (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });
  const gateway = { id: uuidv4(), name, email, createdAt: new Date().toISOString() };
  gateways.push(gateway);
  res.status(201).json(gateway);
};

// GET /gateways
export const listGateways = (req, res) => {
  res.json(gateways);
};

// GET /gateways/:id
export const getGateway = (req, res) => {
  const gateway = gateways.find(g => g.id === req.params.id);
  if (!gateway) return res.status(404).json({ error: 'Gateway not found' });
  res.json(gateway);
};

// DELETE /gateways/:id
export const deleteGateway = (req, res) => {
  const index = gateways.findIndex(g => g.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Gateway not found' });
  gateways.splice(index, 1);
  res.sendStatus(204);
};






