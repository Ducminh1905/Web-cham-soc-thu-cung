const express = require('express')
const router = express.Router()
const Booking = require('../models/Booking')

router.get('/dashboard', async (req, res) => {
  const bookings = await Booking.find()
  res.render('dashboard', { bookings })
})

router.post('/update/:id', async (req, res) => {
  await Booking.findByIdAndUpdate(req.params.id, {
    status: req.body.status
  })
  res.redirect('/admin/dashboard')
})

module.exports = router
