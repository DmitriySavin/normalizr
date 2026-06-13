const state = {
  cart: [
    {
      id: 1,
      title: "Banana",
      price: 1000,
    },
  ],
  favorites: [
    {
      id: 1,
      title: "Banana",
      price: 1000,
    },
  ],
};

const state = {
  products: {
    byId: {
      1: {
        id: 1,
        title: "Banana",
        price: 1000,
      },
      2: {
        id: 2,
        title: "pomidor",
        price: 1100,
      },
    },
  },
  cart: [1 , 2 ],
  favorites: [1 , 2],
};

const productId = 1;

const product = state.products.byId[productId];