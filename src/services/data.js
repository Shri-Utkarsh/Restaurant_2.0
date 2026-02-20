
export const categories = [
    { id: 'all', name: 'All' },
    { id: 'starters', name: 'Starters' },
    { id: 'main', name: 'Main Course' },
    { id: 'dessert', name: 'Desserts' },
    { id: 'drinks', name: 'Drinks' }
];

export const menuItems = [
    {
        id: 1,
        title: "Cheesy Burger",
        price: 12.99,
        category: "main",
        isVeg: false,
        desc: "Juicy beef patty with melted cheddar, fresh lettuce, and our secret sauce.",
        ingredients: ["Beef Patty", "Cheddar Cheese", "Lettuce", "Tomato", "Brioche Bun"],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Margherita Pizza",
        price: 14.50,
        category: "main",
        isVeg: true,
        desc: "Classic wood-fired pizza with fresh basil, mozzarella, and tomato sauce.",
        ingredients: ["Pizza Dough", "Tomato Sauce", "Mozzarella", "Fresh Basil"],
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Spicy Tacos",
        price: 9.99,
        category: "starters",
        isVeg: false,
        desc: "Three soft shell tacos filled with spicy chicken, salsa, and guacamole.",
        ingredients: ["Soft Taco Shells", "Spicy Chicken", "Salsa", "Guacamole", "Cilantro"],
        image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Fresh Salad Bowl",
        price: 8.99,
        category: "starters",
        isVeg: true,
        desc: "Healthy mix of greens, avocado, cherry tomatoes, and balsamic dressing.",
        ingredients: ["Mixed Greens", "Avocado", "Cherry Tomatoes", "Cucumber", "Balsamic Vinaigrette"],
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Chocolate Lava Cake",
        price: 7.50,
        category: "dessert",
        isVeg: true,
        desc: "Decadent chocolate cake with a molten center, served with vanilla ice cream.",
        ingredients: ["Dark Chocolate", "Butter", "Eggs", "Sugar", "Flour", "Vanilla Ice Cream"],
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        title: "Strawberry Mojito",
        price: 5.99,
        category: "drinks",
        isVeg: true,
        desc: "Refreshing cocktail with fresh strawberries, mint, lime, and soda.",
        ingredients: ["Fresh Strawberries", "Mint Leaves", "Lime Juice", "Soda Water", "Sugar Syrup"],
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        title: "Grilled Salmon",
        price: 18.99,
        category: "main",
        isVeg: false,
        desc: "Perfectly grilled salmon fillet served with asparagus and lemon butter sauce.",
        ingredients: ["Salmon Fillet", "Asparagus", "Lemon", "Butter", "Garlic"],
        image: "https://images.unsplash.com/photo-1467003909585-2f8a7270028d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        title: "Chicken Wings",
        price: 10.99,
        category: "starters",
        isVeg: false,
        desc: "Crispy fried chicken wings tossed in your choice of BBQ or Buffalo sauce.",
        ingredients: ["Chicken Wings", "BBQ Sauce", "Spices", "Celery"],
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=80"
    }
];
