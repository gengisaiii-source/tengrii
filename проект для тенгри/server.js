// Бэкенд на Node.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const stripe = require('stripe')('sk_test_你的_STRIPE_KEY'); // Замени на свой ключ Stripe
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('database.db');
db.run('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, password TEXT)');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your.email@gmail.com',
        pass: 'your_password' 
    }
});

// Регистрация
app.post('/register', (req, res) => {
    const {name, email, password} = req.body;
    bcrypt.hash(password, 10, (err, hash) => {
        db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, hash], (err) => {
            if (err) return res.json({success: false, message: 'Ошибка регистрации'});
            res.json({success: true, message: 'Регистрация успешна!'});
        });
    });
});


app.post('/add-to-cart', (req, res) => {
 
    if (!global.cart) global.cart = [];
    global.cart.push(req.body);
    global.total = global.cart.reduce((sum, item) => sum + item.price, 0);
    res.json({cart: global.cart, total: global.total});
});


app.post('/create-payment-session', async (req, res) => {
    const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: req.body.cart.map(item => ({
            price_data: {currency: 'usd', product_data: {name: item.name}, unit_amount: item.price * 100},
            quantity: 1
        })),
        mode: 'payment',
        success_url: 'http://localhost:3000/success',
        cancel_url: 'http://localhost:3000/cancel'
    });
    res.json({url: session.url});
});


app.post('/send-newsletter', (req, res) => {
    const {email} = req.body;
    transporter.sendMail({
        from: 'your.email@gmail.com',
        to: email,
        subject: 'Добро пожаловать в Tengri!',
        text: 'Спасибо за регистрацию! Вот ваш первый эксклюзив: скидка 10% на следующий дроп.'
    }, (err) => {
        if (err) return res.json({success: false});
        res.json({success: true});
    });
});

app.listen(3000, () => console.log('Server running on port 3000'));