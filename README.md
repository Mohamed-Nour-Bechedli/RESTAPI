# REST API with Express & Mongoose

This project is a simple REST API built using Node.js, Express, and Mongoose.  
It demonstrates how to create, read, update, and delete users in a MongoDB database.  

---

## Project Structure
- config/.env  
- models/User.js  
- server.js  
- package.json  

---

## Steps to Run
1. Start a new Node.js project.  
2. Install Express, Mongoose, and dotenv.  
3. Create a `.env` file inside the config folder to store environment variables.  
4. Launch the server with Express in `server.js`.  
5. Connect to your MongoDB database (local or Atlas).  
6. Create a `models` folder with a `User.js` file where you define the schema.  
7. In `server.js`, set up routes to:  
   - Get all users  
   - Add a new user  
   - Edit a user by ID  
   - Delete a user by ID  

---

## Notes
- Comment your code before submitting.  
- Do not commit your `.env` file — keep it private.  
- You can create a `.env.example` file to share variable names safely.  

---

## Technologies Used
- Node.js  
- Express  
- Mongoose  
- dotenv  