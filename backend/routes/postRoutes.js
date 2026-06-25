import express from 'express';
import { 
  createPost, 
  getPosts, 
  getPostById, 
  updatePost, 
  deletePost 
} from '../controllers/postController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getPosts);
router.get('/:id', getPostById); 
router.post('/', protect, adminOnly, createPost);
router.put('/:id', protect, adminOnly, updatePost); 
router.delete('/:id', protect, adminOnly, deletePost); 

export default router;