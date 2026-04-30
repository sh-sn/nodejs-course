const express = require('express');
const { eq } = require('drizzle-orm');
const db = require('../db');
const { users, products } = require('../db/schema');

const router = express.Router();

//create user
router.post('/users', async (request, response) => {
    const { body } = request;
    await db.insert(users).values(body);
    return response.sendStatus(201);
});

//get users
router.get('/users', async (request, response) => {
    const users = await db.query.users.findMany();
    return response.json(users);
});

module.exports = router;
