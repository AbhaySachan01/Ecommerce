// In-memory array to act as our mock cart database
let cartItems = [];

// GET /api/cart - Get all items in the cart and the total
export const getCart = (req, res) => {
  try {
    const total = cartItems.reduce((sum, item) => {
      const mockPrice = parseInt(item.productId, 10) * 20 + 10;
      return sum + (item.qty * mockPrice);
    }, 0);
    res.status(200).json({ cartItems, total });
  } catch (error) {
    res.status(500).json({ message: "Error getting cart", error: error.message });
  }
};

// POST /api/cart - Add an item to the cart
export const addToCart = (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) {
      return res.status(400).json({ message: "productId and qty are required." });
    }

    const existingItem = cartItems.find(item => item.productId === productId);

    if (existingItem) {
      existingItem.qty += qty;
    } else {
      cartItems.push({ productId, qty });
    }

    res.status(201).json({ message: "Item added to cart successfully.", cart: cartItems });
  } catch (error) {
    res.status(500).json({ message: "Error adding to cart", error: error.message });
  }
};

// DELETE /api/cart/:id - Remove an item from the cart
export const removeFromCart = (req, res) => {
  try {
    const { id } = req.params;
    const initialLength = cartItems.length;
    cartItems = cartItems.filter(item => item.productId !== id);

    if (cartItems.length === initialLength) {
        return res.status(404).json({ message: "Item not found in cart." });
    }

    res.status(200).json({ message: "Item removed from cart successfully." });
  } catch (error) {
    res.status(500).json({ message: "Error removing from cart", error: error.message });
  }
};

// POST /api/checkout - Process the checkout
export const checkout = (req, res) => {
  try {
    const { cartItems: itemsFromRequest } = req.body;

    if (!itemsFromRequest || itemsFromRequest.length === 0) {
        return res.status(400).json({ message: "Cannot checkout with an empty cart." });
    }

    const total = itemsFromRequest.reduce((sum, item) => {
        const mockPrice = parseInt(item.productId, 10) * 20 + 10;
        return sum + (item.qty * mockPrice);
    }, 0);

    const receipt = {
      total,
      timestamp: new Date().toISOString(),
      items: itemsFromRequest,
    };

    cartItems = []; // Clear the cart

    res.status(200).json(receipt);
  } catch (error) {
    res.status(500).json({ message: "Error during checkout", error: error.message });
  }
};