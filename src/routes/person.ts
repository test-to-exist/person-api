import express from 'express';
import persons from '../data/persons.json';

const router = express.Router();

/**
 * @swagger
 * /person:
 *   get:
 *     summary: Get all persons (with optional filters)
 *     parameters:
 *       - in: query
 *         name: age
 *         schema:
 *           type: integer
 *         description: Filter by age
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *         description: Filter by gender (male/female)
 *     responses:
 *       200:
 *         description: List of persons
 */
router.get('/', (req, res) => {
  const { age, gender } = req.query;
  let result = persons;

  if (age) result = result.filter(p => p.age === Number(age));
  if (gender) result = result.filter(p => p.gender === gender);

  res.json(result);
});

/**
 * @swagger
 * /person/{id}:
 *   get:
 *     summary: Get person by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Person found
 *       404:
 *         description: Person not found
 */
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const person = persons.find(p => p.id === id);

  if (!person) return res.status(404).json({ message: 'Person not found' });
  res.json(person);
});

export default router;
