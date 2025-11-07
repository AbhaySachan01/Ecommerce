// This function will get all the mock products with images
export const getProducts = (req, res) => {
  try {
    const products = [
      { 
        id: '1', 
        name: 'Wireless Mouse', 
        price: 25.00,
        imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=400'
      },
      { 
        id: '2', 
        name: 'Mechanical Keyboard', 
        price: 75.00,
        imageUrl: 'https://images.unsplash.com/photo-1626958390898-162d3577f293?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=400'
      },
      { 
        id: '3', 
        name: 'USB-C Hub', 
        price: 40.00,
        imageUrl: 'https://images.unsplash.com/photo-1572721546624-05bf65ad7679?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=400'
      },
      { 
        id: '4', 
        name: '1TB External SSD', 
        price: 120.00,
        imageUrl: 'https://images.unsplash.com/photo-1674303440321-707bb3047ec8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=400'
      },
      { 
        id: '5', 
        name: 'Noise Cancelling Headphones', 
        price: 150.00,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400'
      },
      { 
        id: '6', 
        name: 'Webcam with Ring Light', 
        price: 60.00,
        imageUrl: 'https://plus.unsplash.com/premium_photo-1684611913202-479ff05703da?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=400'
      },
      { 
        id: '7', 
        name: 'Ergonomic Chair', 
        price: 250.00,
        imageUrl: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=400'
      },
    ];
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error: error.message });
  }
};