import prisma from "../config/prisma.js"; // Import the Prisma client

// orderControllers

export const getOrders = async (req, res) => {
  try {
    const orders = await prisma.orders.findMany();
    res.status(200).json(orders);
  } catch (err) {
    console.error("Error fetching orders: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await prisma.orders.findUnique({
      where: { id: parseInt(id) },
    });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(200).json(order);
  } catch (err) {
    console.error("Error fetching order: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

// export const insertOrder = async (req, res) => {
//   console.log("Start insertOrder");

//   const { idUtilisateur } = req.body;
//   console.log("idUtilisateur: ", { idUtilisateur });

//   try {
//     const newOrder = await prisma.orders.create({
//       data: { idUtilisateur: parseInt(idUtilisateur), prixTotal: 0 },
//     });

//     res.status(200).json(newOrder);
//   } catch (err) {
//     console.log(`Error while Creating the Order ${err}`);
//     res.status(500).json(err);
//   }
// };

export const updateOrder = async (req, res) => {
  const { id } = req.params;
  const { idUtilisateur, dateCommande, statut, prixTotal } = req.body;
  try {
    const updatedOrder = await prisma.orders.update({
      where: { id: parseInt(id) },
      data: { idUtilisateur, dateCommande, statut, prixTotal },
    });
    res.status(200).json(updatedOrder);
  } catch (err) {
    console.error("Error updating order: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const insertManyOrder = async (req, res) => {
  const ordersList = req.body;
  try {
    const newOrdersList = await prisma.orders.createManyAndReturn({
      data: ordersList,
    });
    res.status(201).json(newOrdersList);
  } catch (err) {
    console.error("Error creating order:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const deleteOrder = async (req, res) => {
  const { id: orderId } = req.params;
  try {
    await prisma.orderItem.deleteMany({
      where: { orderId: +orderId },
    });

    const deletedOrder = await prisma.orders.delete({
      where: { id: parseInt(orderId) },
    });

    console.log("deletedOrder: ", deletedOrder);
    if (!deletedOrder) {
      res.send("404 Order not found !");
    } else {
      console.log(deleteOrder);
      res.send("Deleted Successfully!");
    }
  } catch (err) {
    console.error("Error deleting order: ", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

//Ajouter un Produit à Ordre
export const addProductsToOrder = async (req, res) => {
  try {
    //productsList : [{productId: 2, quantite: 6}] (exemple)
    const { userId, productsList, statut } = req.body;

    if (!userId || !productsList?.length) {
      return res
        .status(400)
        .json({ message: "Données manquantes (userId / productsList)" });
    }

    const userObject = await prisma.user.findUnique({
      where: { id: +userId },
    });

    if (!userObject) {
      return res.status(404).json({
        message: `No user found with ID : ${userId}`,
      });
    }

    const productsObjectsList = await Promise.all(
      productsList.map(async (item) => {
        const productObject = await prisma.product.findUnique({
          where: { id: item.productId },
        });
        return { productObject, quantite: item.quantite };
      })
    );

    const createdOrder = await prisma.orders.create({
      data: {
        idUtilisateur: +userId,
        statut,
        prixTotal: productsObjectsList.reduce((total, current) => {
          return total + (current.productObject?.prix || 0) * current.quantite;
        }, 0),
        orderItems: {
          create: productsObjectsList.map((p) => ({
            productId: p.productObject.id,
            quantite: p.quantite,
          })),
        },
      },
      include: { orderItems: true },
    });

    return res.status(201).json({
      message: "Order created successfully",
      data: createdOrder,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({ message: "Error creating Order" });
  }
};

/* cartController
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
-
*/
// /* ################################# */

// // ***************cartControllers********************

// // export const getCarts = async (req, res) => {
// //   try {
// //     const carts = await prisma.cart.findMany();
// //     res.status(200).json(carts);
// //   } catch (err) {
// //     console.error("Error fetching carts: ", err);
// //     res.status(500).json({ message: "Internal Server Error" });
// //   }
// // };

// export const getCartById = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const product = await prisma.product.findUnique({
//       where: { id: parseInt(id) },
//     });
//     if (!product) {
//       return res.status(404).json({ message: "User not found" });
//     }
//     res.status(200).json(product);
//   } catch (err) {
//     console.error("Error fetching user: ", err);
//     res.status(200).json({ message: "Internal Server Error" });
//   }
// };

// export const insertCart = async (req, res) => {
//   console.log("Start insertCart");

//   const { idUtilisateur } = req.body;
//   console.log({ idUtilisateur });

//   try {
//     const createdCart = await prisma.cart.create({
//       data: { idUtilisateur: parseInt(idUtilisateur), prixTotal: 0 },
//     });

//     res.status(200).json(createdCart);
//   } catch (err) {
//     console.log(`Error While Creating The Cart ${err}`);
//     res.status(500).json(err);
//   }
// };

// export const updateCart = async (req, res) => {
//   const { id } = req.params;
//   const { titre, description, prix, qStock, sku } = req.body;
//   try {
//     const updatedProduct = await prisma.user.update({
//       where: { id: parseInt(id) },
//       data: { titre, description, prix, qStock, sku },
//     });
//     res.status(200).json(updatedProduct);
//   } catch (err) {
//     console.error("Error updating user: ", err);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// export const insertManyCart = async (req, res) => {
//   const productsList = req.body;

//   try {
//     const newProductsList = await prisma.product.createManyAndReturn({
//       data: productsList,
//     });
//     res.status(201).json(newProductsList);
//   } catch (err) {
//     console.error("Error creating user:", err);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// export const deleteCart = async (req, res) => {
//   const { id } = req.params;
//   try {
//     const deletedProduct = await prisma.user.delete({
//       where: { id: parseInt(id) },
//     });

//     console.log(deletedProduct);

//     if (!deletedProduct) {
//       res.send("404 User not found !");
//     } else {
//       console.log(deletedProduct);

//       res.send("Deleted Successfully!");
//     }
//   } catch (err) {
//     console.error("Error deleting user: ", err);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };

// // Ajouter un produit au panier
// export const addProductToCart = async (req, res) => {
//   const { cartId, productId, quantite, idUtilisateur } = req.body;

//   if (!cartId || !productId || !quantite) {
//     return res.status(400).json({ message: "Données manquantes" });
//   }

//   try {
//     // Vérifier si le panier existe pour l'utilisateur
//     let cart = await prisma.cart.findUnique({
//       where: { id: parseInt(cartId) },
//     });

//     if (!cart) {
//       // Créer un nouveau panier si inexistant
//       cart = await prisma.cart.create({
//         data: { idUtilisateur, prixTotal: 0 },
//       });
//     }

//     // Ajouter le produit dans cartItem
//     const cartItem = await prisma.cartItem.create({
//       data: {
//         cartId: cart.id,
//         productId,
//         quantite,
//       },
//     });

//     res.status(201).json(cartItem);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Erreur serveur" });
//   }
// };

// // Voir tous les produits dans le panier
// export const getCartProducts = async (req, res) => {
//   const { utilisateurId } = req.params;

//   try {
//     const cart = await prisma.cart.findUnique({
//       where: { utilisateurId: Number(utilisateurId) },
//       include: {
//         cartItems: {
//           include: { product: true },
//         },
//       },
//     });

//     if (!cart) return res.status(404).json({ message: "Panier non trouvé" });

//     res.json(cart.cartItems);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Erreur serveur" });
//   }
// };
