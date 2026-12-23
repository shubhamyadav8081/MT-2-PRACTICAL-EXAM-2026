import express from "express";

const app = express();
const PORT = 5000;

app.use(express.json());

// Logging Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Initial Dishes
let dishes = [
    {
        id: 1,
        name: "Veg Burger",
        cuisine: "Western",
        category: "Snacks",
        price: 90,
        quantityAvailable: 20
    },
    {
        id: 2,
        name: "Paneer Wrap",
        cuisine: "Indian",
        category: "Snacks",
        price: 120,
        quantityAvailable: 15
    },
    {
        id: 3,
        name: "Masala Dosa",
        cuisine: "South Indian",
        category: "Breakfast",
        price: 80,
        quantityAvailable: 10
    }
];

// Q1: Welcome Page
app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Canteen</h1>");
});

// Q1: Timings
app.get("/timings", (req, res) => {
    res.status(200).send(`
        <h1>Campus Canteen</h1>
        <p>Monday to Saturday: 8 AM to 6 PM</p>
    `);
});
// Q2: Get All Dishes
app.get("/dishes", (req, res) => {
    const { category } = req.query;

    if (category) {
        const filteredDishes = dishes.filter(
            dish => dish.category.toLowerCase() === category.toLowerCase()
        );

        return res.status(200).json(filteredDishes);
    }

    res.status(200).json(dishes);
});

// Q2: Get Dish By ID
app.get("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const dish = dishes.find(dish => dish.id === id);

    if (!dish) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    res.status(200).json(dish);
});
// Q3: Add New Dish
app.post("/dishes", (req, res) => {
    const { id, name, cuisine, category, price, quantityAvailable } = req.body;

    if (!id || !name || !cuisine || !category ||
        price === undefined || quantityAvailable === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (dishes.find(dish => dish.id === Number(id))) {
        return res.status(409).json({
            message: "Dish ID already exists"
        });
    }

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return res.status(400).json({
            message: "Price must be positive"
        });
    }

    const newDish = {
        id: Number(id),
        name,
        cuisine,
        category,
        price: Number(price),
        quantityAvailable: Number(quantityAvailable)
    };

    dishes.push(newDish);

    res.status(201).json({
        message: "Dish added successfully",
        data: newDish
    });
});
// Q4: Update Dish using PUT
app.put("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const dishIndex = dishes.findIndex(dish => dish.id === id);

    if (dishIndex === -1) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const { name, cuisine, category, price, quantityAvailable } = req.body;

    if (!name || !cuisine || !category ||
        price === undefined || quantityAvailable === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
        return res.status(400).json({
            message: "Price must be positive"
        });
    }

    dishes[dishIndex] = {
        id,
        name,
        cuisine,
        category,
        price: Number(price),
        quantityAvailable: Number(quantityAvailable)
    };

    res.status(200).json({
        message: "Dish updated successfully",
        data: dishes[dishIndex]
    });
});

// Q4: Delete Dish
app.delete("/dishes/:id", (req, res) => {
    const id = Number(req.params.id);

    const dishIndex = dishes.findIndex(dish => dish.id === id);

    if (dishIndex === -1) {
        return res.status(404).json({
            message: "Dish not found"
        });
    }

    const deletedDish = dishes.splice(dishIndex, 1);

    res.status(200).json({
        message: "Dish deleted successfully",
        data: deletedDish[0]
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
