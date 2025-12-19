const User = require("../models/user");
const bcrypt = require("bcrypt.js");

//register 
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const userExists = await User.findOne({ email }); 
        if (userExists) {
            return res.status(400).json({ error: "User already exists" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "User registered successfully",
            user: newUser,
        });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

//login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(isMatch)
            return res.status(200).json({ message: "Invalid credentials" });

        res.json({ message: "Login successful", user });
    } catch(err){
        res.status(500).json({ error: err.message });
    }
    } ;  

    exports