const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
  ownerName: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  petName: {
    type: String,
    required: true
  },
  service: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  note: {
    type: String
  }
})

module.exports = mongoose.model("Booking", bookingSchema)
