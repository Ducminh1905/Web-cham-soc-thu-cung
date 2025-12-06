const express = require('express')
const router = express.Router()
const Booking = require('../models/Booking')

router.get('/', (req, res) => {
  res.render('home')
})

router.get('/book', (req, res) => {
  res.render('book')
})

router.post('/book', async (req, res) => {
  await Booking.create(req.body)
  res.redirect('/')
})

module.exports = router
