import express from 'express'
import { logIn, signUp } from '../controllers/authController.js';

const route = express.Router();

//signup
route.post('/signup', signUp);
//login 
route.post('/login', logIn)

export default route;
