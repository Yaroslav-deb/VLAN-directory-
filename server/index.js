import Fastify from 'fastify';
import cors from '@fastify/cors';

const fastify = Fastify({ logger: false });

await fastify.register(cors, { origin: true });

let vlans = [
  { id: 1, number: 10, description: 'Management_Net' },
  { id: 2, number: 20, description: 'WiFi_Guest' }
];

fastify.get('/vlans', async (request, reply) => {
  return vlans;
});

fastify.post('/vlans', {
  schema: {
    body: {
      type: 'object',
      required: ['number', 'description'],
      properties: {
        number: { type: 'integer', minimum: 1, maximum: 4094 },
        description: { type: 'string', minLength: 3 }
      }
    }
  }
}, async (request, reply) => {
  const { number, description } = request.body;

  const maxId = vlans.length > 0 ? Math.max(...vlans.map(v => v.id)) : 0;
  
  const newVlan = {
    id: maxId + 1,
    number,
    description
  };

  vlans.push(newVlan);
  return reply.code(201).send(newVlan);
});

const start = async () => {
  try {
    await fastify.listen({ port: 5000 });
    console.log('🚀 Server running at http://localhost:5000');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
start();