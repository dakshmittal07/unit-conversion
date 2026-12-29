const express=require('express')
const { convertLength, convertWeight, convertTemperature } = require('./utils/converter');
const app=express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
  res.render('index')  
})
app.get('/length', (req, res) => {
    res.render('length');
});

app.get('/weight ', (req, res) => {
    res.render('weight');
});

app.get('/temperature', (req, res) => {
    res.render('temperature');
});

app.post('/convert-length', (req, res) => {
    const { value, from, to } = req.body;
    const convertedValue = convertLength(value, from, to);
    res.render('length', { result: convertedValue });
});

app.post('/convert-weight', (req, res) => {
    const { value, from, to } = req.body;
    const convertedValue = convertWeight(value, from, to);
    res.render('weight', { result: convertedValue });
});

app.post('/convert-temperature', (req, res) => {
    const { value, from, to } = req.body;
    const convertedValue = convertTemperature(value, from, to);
    res.render('temperature', { result: convertedValue });
});

app.listen(3000,()=>{});