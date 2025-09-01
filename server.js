const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const cors = require('cors'); 
const app = express();

//configuraciones
if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}

//Middlewares
app.use(morgan('dev'));
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

 app.use(cors({
  origin: '*', // o pon aquí tu dominio del front si quieres restringir
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
   allowedHeaders: ['Content-Type', 'Authorization']
 }));


app.get('/', (req, resp) => {
    resp.send({message: 'API Bienestar SENA'})
})

app.set('PORT', process.env.PORT || 4000);


//Routes
app.use('/api/v1/categories', require('./api/v1/routes/categories.routes'));
app.use('/api/v1/events', require('./api/v1/routes/events.routes'));
app.use('/api/v1/users', require('./api/v1/routes/users.routes'));
app.use('/api/v1/rols', require('./api/v1/routes/rols.routes'));


app.listen(app.get('PORT'), () => {
    console.log(`server running on port ${app.get('PORT')}`);
});