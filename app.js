const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const bodyParser = require('body-parser')

const Booking = require('./models/Booking')

const app = express()

// Middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))

// EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// ✅ Kết nối MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/petcare')
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.log(err))

// Trang chủ
app.get('/', (req, res) => {
  res.render('home')
})

// Trang dịch vụ
app.get('/services', (req, res) => {
  res.render('services')
})

// Trang liên hệ
app.get('/contact', (req, res) => {
  res.render('contact')
})


// Trang đặt lịch
app.get('/book', (req, res) => {
  res.render('book')
})

// Xử lý form đặt lịch
app.post('/book', async (req, res) => {
  try {
    const booking = new Booking({
      ownerName: req.body.ownerName,
      phone: req.body.phone,
      petName: req.body.petName,
      service: req.body.service,
      date: req.body.date,
      note: req.body.note
    })

    await booking.save()

      res.render("success")

      } catch (error) {
    res.send("❌ Lỗi khi đặt lịch: " + error.message)
  }
})

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000")
})
