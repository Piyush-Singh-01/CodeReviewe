//Ai.Routes.js
const express = require('express');
const getResponse = require('../controllers/Ai.Controllers');

const router = express.Router();

router.post("/get-res", getResponse);

module.exports = router;