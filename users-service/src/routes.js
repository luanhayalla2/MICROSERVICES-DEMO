import express from 'express';
const router = express.Router();
import { createUser, listUsers, getUser, deleteUser } from './controllers/userControllers.js';

router.post('/', createUser);
router.get('/', listUsers);
router.get('/:id', getUser);
router.delete('/:id', deleteUser);

export default router;

