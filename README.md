# MT2-LABEXAM – Neighbourhood Grocery Store Application

**Subject:** Full Stack Development: Web Designing Workshop-3  
**Technology:** Node.js, Express.js and MongoDB

## Project description
This practical contains two independent parts:
- **Part A:** An Express.js REST API that manages grocery items using a JavaScript array.
- **Part B:** MongoDB queries to insert, search, update and delete grocery stock records.

## Project structure
```text
MT2-LABEXAM/
├── package.json
├── package-lock.json          (created after npm install)
├── .gitignore
├── README.md
├── expressApp.js
├── grocery.mongodb.js
└── screenshots/
    └── SCREENSHOT-GUIDE.md
```

## Requirements
- Node.js and npm
- MongoDB Community Server with `mongosh`, or MongoDB Compass
- Postman (for testing API routes)

## Part A – Run the Express API
Open a terminal in this project folder and run:

```bash
npm install
npm start
```

Expected terminal message:

```text
Express Server running at http://localhost:4000
```

Open these pages in a browser:
- http://localhost:4000/
- http://localhost:4000/timings
- http://localhost:4000/items
- http://localhost:4000/items/low-stock
- http://localhost:4000/items/1

### API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Store welcome page (HTML) |
| GET | `/timings` | Store timings page (HTML) |
| GET | `/items` | Get all items |
| GET | `/items/low-stock` | Get items with stock below 10 |
| GET | `/items/:id` | Get one item by ID |
| POST | `/items` | Add an item |
| PUT | `/items/:id` | Update an item |
| DELETE | `/items/:id` | Delete an item |

### Sample POST body
In Postman, choose **Body → raw → JSON** and send:

```json
{
  "id": 4,
  "name": "Mustard Oil",
  "category": "Staples",
  "unit": "1 litre",
  "price": 150,
  "stock": 20
}
```

Expected successful status: **201 Created**. Use a new ID that is not already present in the array.

For PUT, send fields to update in the JSON body. The ID in the URL identifies the item and is not changed. For DELETE, use the item's ID in the URL.

## Part B – Run MongoDB queries
Start MongoDB, open `mongosh`, and run the commands in `grocery.mongodb.js` in order. Run the initial `insertMany()` setup only once; if you need a fresh test, clear the collection first with `db.items.drop()` and rerun the file.

The file includes solutions for:
- Q5: Insert Paneer and display Dairy items.
- Q6: Find items priced from 50 to 130 inclusive, showing only name and price.
- Q7: Find in-stock Grains and Staples, sorted by ascending price.
- Q8: Increase Dairy prices by 3 and add the `fresh` tag to item 4 without duplicates.
- Q9: Execute four stock operations using one `bulkWrite()` call.

## Screenshots to capture for submission
See `screenshots/SCREENSHOT-GUIDE.md`. Capture genuine screenshots from your own running server, browser, Postman and MongoDB environment and save them in the `screenshots` folder.

## GitHub submission
Create an empty GitHub repository named `MT2-LABEXAM`, then run these commands from this folder:

```bash
git init
git add .gitignore package.json expressApp.js
git commit -m "Initial project setup and Express API"
git add grocery.mongodb.js
git commit -m "Add MongoDB queries"
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/MT2-LABEXAM.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If Git reports that a remote named `origin` already exists, update it using `git remote set-url origin https://github.com/YOUR-USERNAME/MT2-LABEXAM.git`.
