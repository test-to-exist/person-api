import express from 'express';
import personRoutes from './routes/person';
import { swaggerUi, swaggerSpec } from './swagger';

const app = express();
const PORT = 3000;

app.use('/person', personRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`);
});
