const express=require('express');
const app=express();
const PORT=3000;
app.use(express.json());
const userRoutes=require('./users');
const productRoutes=require('./products');
app.use('/users',userRoutes);
app.use('/products',productRoutes);
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});