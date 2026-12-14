import { createServer } from 'node:http';
import { createYoga, createSchema } from 'graphql-yoga';

const details = {
  '1': {
    caloriesBurned: 300,
    exercises: [
      { name: 'Calentamiento caminando', sets: 1, reps: 1 },
      { name: 'Trote continuo', sets: 1, reps: 1 },
      { name: 'Enfriamiento', sets: 1, reps: 1 },
    ],
  },
  '2': {
    caloriesBurned: 350,
    exercises: [
      { name: 'Press de banca', sets: 4, reps: 10 },
      { name: 'Remo con barra', sets: 4, reps: 10 },
      { name: 'Flexiones', sets: 3, reps: 15 },
    ],
  },
  '3': {
    caloriesBurned: 280,
    exercises: [
      { name: 'Sprint en el lugar', sets: 8, reps: 1 },
      { name: 'Burpees', sets: 4, reps: 12 },
      { name: 'Saltos de tijera', sets: 4, reps: 20 },
    ],
  },
  '4': {
    caloriesBurned: 400,
    exercises: [
      { name: 'Sentadillas', sets: 4, reps: 12 },
      { name: 'Zancadas', sets: 3, reps: 12 },
      { name: 'Puente de glúteos', sets: 3, reps: 15 },
    ],
  },
  '5': {
    caloriesBurned: 120,
    exercises: [
      { name: 'Saludo al sol', sets: 3, reps: 5 },
      { name: 'Perro boca abajo', sets: 3, reps: 8 },
      { name: 'Postura del guerrero', sets: 2, reps: 6 },
    ],
  },
  '6': {
    caloriesBurned: 320,
    exercises: [
      { name: 'Remo a ritmo suave', sets: 1, reps: 1 },
      { name: 'Remo por intervalos', sets: 5, reps: 1 },
      { name: 'Remo de enfriamiento', sets: 1, reps: 1 },
    ],
  },
};

const typeDefs = /* GraphQL */ `
  type Exercise {
    name: String!
    sets: Int!
    reps: Int!
  }

  type WorkoutDetail {
    id: ID!
    caloriesBurned: Int!
    exercises: [Exercise!]!
  }

  type Query {
    workoutDetail(id: ID!): WorkoutDetail
  }
`;

const resolvers = {
  Query: {
    workoutDetail: (_parent, { id }) => {
      const detail = details[id];
      return detail ? { id, ...detail } : null;
    },
  },
};

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  cors: { origin: '*' },
});

const server = createServer(yoga);

server.listen(4000, () => {
  console.log('GraphQL mock listo en http://localhost:4000/graphql');
});