const Product = require("../models/productModel");
const SECRET = process.env.SECRET;

exports.createProduct = async(req, res) =>{
    try {
        const {title, price} = req.body;

        if(!title || !price){
            res.status(400).send({isSuccess: false, message: "All fields are required!"})
        }
        const newProduct = await Product.create({title, price})
        res.status(201).send({message: "Product created", newProduct})
    } catch (error) {
        res.status(500).send({error: error.message})
    }
}

exports.getProducts = async(req, res) =>{
    const products = await Product.find();
    res.json(products)
}

exports.getProductById = async(req, res) =>{
    const product = await Product.findById(req.params.id);
    res.json(product)
}

exports.deleteProduct = async(req, res) =>{
    await Product.findByIdAndDelete(req.params.id);
    res.json({message: "product deleted!"})
}