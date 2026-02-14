import express from 'express';
import {createPost, getMyPost, updatePost, deletePost } from '../controllers/postController.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const route = express.Router();

route.post('/', authMiddleware, createPost);
route.get('/myposts', authMiddleware, getMyPost);
route.put('/:id', authMiddleware, updatePost);
route.delete('/:id', authMiddleware, deletePost);

export default route;