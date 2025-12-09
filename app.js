const express = require('express')
const fs = require('fs')
const path = require('path')
const bodyParser = require('body-parser')

const app = express()

// Middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))

// EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// ------------------------------
//  JSON DATABASE (không dùng MongoDB)
// ------------------------------
const bookingFile = path.join(__dirname, 'data', 'bookings.json')

// đọc file JSON nếu tồn tại
let bookings = []
try {
    bookings = JSON.parse(fs.readFileSync(bookingFile, 'utf8'))
} catch (err) {
    bookings = []
}

// ------------------------------
//  ROUTES
// ------------------------------

// Trang chủ
app.get('/', (req, res) => {
  res.render('home', { page: 'home' })
})

// Trang dịch vụ
app.get('/services', (req, res) => {
  res.render('services', { page: 'services' })
})

// Trang liên hệ
app.get('/contact', (req, res) => {
  res.render('contact', { page: 'contact' })
})

// Trang đặt lịch
app.get('/book', (req, res) => {
  res.render('book', { page: 'book' })
})

// Xử lý form đặt lịch
app.post('/book', (req, res) => {
  const newBooking = {
    ownerName: req.body.ownerName,
    phone: req.body.phone,
    petName: req.body.petName,
    service: req.body.service,
    date: req.body.date,
    note: req.body.note,
    createdAt: new Date().toLocaleString()
  }

  bookings.push(newBooking)

  // lưu lại file JSON
  fs.writeFileSync(bookingFile, JSON.stringify(bookings, null, 2))

  res.render("success", { name: req.body.ownerName, page: 'success' })
})

// Trang admin xem danh sách booking
app.get('/admin', (req, res) => {
  res.render('admin', { bookings, page: 'admin' })
})

// ------------------------------

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000")
})
