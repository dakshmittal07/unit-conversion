const express=require('express')
const app=express();
app.set('view engine', 'ejs');
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res)=>{
  res.render('index')  
})
app.get('/length', (req, res) => {
    res.render('length');
});

app.get('/weight', (req, res) => {
    res.render('weight');
});

app.get('/temperature', (req, res) => {
    res.render('temperature');
});
app.listen(3000,()=>{});