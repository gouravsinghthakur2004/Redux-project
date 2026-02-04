const express = require('express')
require("./Database/Connection")

const app = express()

const products = require("./Model/Add")
const data = require("./Default/Default")
const cors = require('cors')
const authRoutes = require("./Routes/Auth")
app.use(express.json())
app.use(cors())

const port = 9000

data()

// Auth routes
app.use('/auth', authRoutes)

app.get('/', (req, res) => {
    res.send("hello world")

})
app.get("/getProducts", async (req, res) => {
    try {
        const data = await products.find({})
        res.json(data)
    } catch (err) {
        res.json(err)
    }
})
// ✅ Add Product (Admin)
app.post('/addProduct', async (req, res) => {
    try {
        const product = new products(req.body);
        await product.save();
        res.json({ success: true, message: "Product added successfully", product });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});




// ✅ Update Product by ID
app.put('/updateProduct/:id', async (req, res) => {
    try {
        const updated = await products.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, message: "Product updated", updated });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ✅ Delete Product by ID
app.delete('/deleteProduct/:id', async (req, res) => {
    try {
        await products.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});


app.listen(port, () => {

    console.log(`example app listing on port ${port}`)

})

