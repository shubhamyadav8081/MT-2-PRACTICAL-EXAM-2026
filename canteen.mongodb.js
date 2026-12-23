
db = db.getSiblingDB("canteenDB");

// Q5: Insert a new dish
db.dishes.insertOne({
    id: 7,
    name: "Aloo Tikki Burger",
    cuisine: "Indian",
    category: "Snacks",
    price: 80,
    quantityAvailable: 20
});

// Display Snacks category
db.dishes.find({ category: "Snacks" });

// Q6: Display name and price between 70 and 110
db.dishes.find(
    { price: { $gte: 70, $lte: 110 } },
    { _id: 0, name: 1, price: 1 }
);

// Q7: Find Breakfast and Beverages with available quantity
db.dishes.find({
    category: { $in: ["Breakfast", "Beverages"] },
    quantityAvailable: { $gt: 0 }
}).sort({ price: 1 });

// Q8: Increase Snacks prices by 10
db.dishes.updateMany(
    { category: "Snacks" },
    { $inc: { price: 10 } }
);

// Add chef-special tag to dish id 3
db.dishes.updateOne(
    { id: 3 },
    { $addToSet: { tags: "chef-special" } }
);

// Q9: Perform bulkWrite operations
db.dishes.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Veg Sandwich",
                cuisine: "Indian",
                category: "Snacks",
                price: 90,
                quantityAvailable: 15
            }
        }
    },
    {
        updateOne: {
            filter: { id: 5 },
            update: { $inc: { quantityAvailable: -5 } }
        }
    },
    {
        updateOne: {
            filter: { id: 15 },
            update: {
                $set: {
                    id: 15,
                    name: "Special Pasta",
                    cuisine: "Italian",
                    category: "Lunch",
                    quantityAvailable: 10
                },
                $setOnInsert: { price: 99 }
            },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: { quantityAvailable: 0 }
        }
    }
]);

// Display final collection
db.dishes.find().sort({ id: 1 });
