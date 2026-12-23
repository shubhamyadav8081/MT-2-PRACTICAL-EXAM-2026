

\# Campus Canteen Ordering Application



\## Project Description

This project is a Campus Canteen Ordering Application developed using Node.js, Express.js and MongoDB.



It provides REST API operations to manage canteen dishes and MongoDB queries to perform database operations.



\## Technologies Used

\- Node.js

\- Express.js

\- MongoDB

\- MongoDB Shell (mongosh)

\- JavaScript

\- PowerShell



\## Project Features



\### Part A: Express REST API

1\. GET / - Display welcome message.

2\. GET /timings - Display canteen timings.

3\. GET /dishes - Display all dishes.

4\. GET /dishes?category=Snacks - Filter dishes by category.

5\. GET /dishes/:id - Search dish by ID.

6\. POST /dishes - Add a new dish.

7\. PUT /dishes/:id - Update dish details.

8\. DELETE /dishes/:id - Delete a dish.

9\. Error handling and request logging.



\### Part B: MongoDB Operations

1\. Insert a new dish and display Snacks category.

2\. Find dishes with price between 70 and 110.

3\. Find Breakfast and Beverages dishes with available quantity.

4\. Update Snacks prices and add a chef-special tag.

5\. Perform bulkWrite operations using insert, update, upsert and delete.



\## Project Files

\- expressApp.js

\- canteen.mongodb.js

\- package.json

\- package-lock.json

\- .gitignore

\- README.md

\- screenshots/



\## Installation and Execution



\### Step 1: Install dependencies

```bash

npm install

```



\### Step 2: Start Express server

```bash

node expressApp.js

```



\### Step 3: Open API

http://localhost:5000



\### Step 4: MongoDB

Start MongoDB and open mongosh.



Select database:

```javascript

use canteenDB

```



Run MongoDB queries from canteen.mongodb.js using mongosh.



\## Conclusion

The Campus Canteen Ordering Application demonstrates REST API development, CRUD operations, database querying and bulk database operations using Express.js and MongoDB.



