<template>
  <div class="products">
    <h2>Products</h2>
    <div class="products-grid">
      <div v-for="product in products" :key="product.id" class="product-card">
        <img :src="product.image" :alt="product.name" class="product-image" />
        <h3>{{ product.name }}</h3>
        <p class="price">${{ product.price }}</p>
        <p class="description">{{ product.description }}</p>
        <button @click="addToCart(product)" class="add-to-cart">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import "./Products.css";

export default {
  name: "Products",
  data() {
    return {
      products: [
        {
          id: 1,
          name: "Laptop",
          price: 999,
          description: "High-performance laptop for professionals",
          image: "https://via.placeholder.com/200x150/2563eb/ffffff?text=Laptop",
        },
        {
          id: 2,
          name: "Smartphone",
          price: 699,
          description: "Latest smartphone with advanced features",
          image: "https://via.placeholder.com/200x150/10b981/ffffff?text=Phone",
        },
        {
          id: 3,
          name: "Headphones",
          price: 199,
          description: "Wireless headphones with noise cancellation",
          image: "https://via.placeholder.com/200x150/f59e0b/ffffff?text=Audio",
        },
        {
          id: 4,
          name: "Tablet",
          price: 499,
          description: "Portable tablet for work and entertainment",
          image: "https://via.placeholder.com/200x150/ef4444/ffffff?text=Tablet",
        },
      ],
    };
  },
  methods: {
    addToCart(product) {
      console.log(`Added ${product.name} to cart`);
      // Emit event to shell for cart management
      window.dispatchEvent(new CustomEvent('addToCart', { detail: product }));
    },
  },
};
</script>
