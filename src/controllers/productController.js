import prisma from "../config/prisma.js"; // Import the Prisma client

// productsControllers

export const getProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.status(200).json(products);
  } catch (err) {
    console.error("Error fetching products: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
    });
    if (!product) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    console.error("Error fetching user: ", err);
    res.status(200).json({ message: "Internal Server Error" });
  }
};

export const insertProduct = async (req, res) => {
  console.log(" Requête reçue :", req.body); // <-- log ici
  const { titre, description, prix, qStock, sku } = req.body;
  try {
    const newProduct = await prisma.product.create({
      data: { titre, description, prix, qStock, sku },
    });
    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { titre, description, prix, qStock, sku } = req.body;
  try {
    const updatedProduct = await prisma.product.update({
      where: { id: parseInt(id) },
      data: { titre, description, prix, qStock, sku },
    });
    res.status(200).json(updatedProduct);
  } catch (err) {
    console.error("Error updating user: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const insertManyProduct = async (req, res) => {
  const { productsList } = req.body;

  console.log("productsList");
  console.log(productsList);
  console.log("productsList");

  try {
    const newProductsList = await prisma.product.createManyAndReturn({
      data: productsList,
    });
    res.status(201).json(newProductsList);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedProduct = await prisma.user.delete({
      where: { id: parseInt(id) },
    });

    console.log(deletedProduct);

    if (!deletedProduct) {
      res.send("404 User not found !");
    } else {
      console.log(deletedProduct);

      res.send("Deleted Successfully!");
    }
  } catch (err) {
    console.error("Error deleting user: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
