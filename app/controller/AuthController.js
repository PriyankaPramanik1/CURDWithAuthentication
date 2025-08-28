const hashedPassword = require('../helper/hashPassword');
const comparePassword = require('../helper/ComparePassword');
const statusCode = require('../helper/statusCode');
const UserModel = require('../model/user')
const bcrypt = require('bcryptjs');
const jwt=require('jsonwebtoken')

class AuthController {

   async registerUser (req, res) {
    try {
      const {name, email, phone, password} = req.body;
      // Validate input
      if (!name || !email || !phone || !password) {
        return res
          .status (statusCode.BAD_REQUEST)
          .json ({message: 'All Fields Are Required'});
      }

      // Check if user already exists
      const existingUser = await UserModel.findOne ({email});
      if (existingUser) {
        return res
          .status (statusCode.BAD_REQUEST)
          .json ({message: 'User Already Exists'});
      }
      // Hash the password
      const encryptedPassword = await hashedPassword (password);

      // Create a new user
      const newUser = new UserModel ({
        name,
        email,
        phone,
        password: encryptedPassword,
      });

      // Save the user to the database
      const data = await newUser.save ();

      res.status (statusCode.CREATED).json ({
        message: 'User Successfully Registered',
        data: data,
      });
    } catch (error) {
      res
        .status (statusCode.SERVER_ERROR)
        .json ({error: 'Internal Server Error'});
    }
  }
  async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validate input
      if (!email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
      }

      const user = await UserModel.findOne({ email });
      //console.log('user',user);

      if (!user) {
        return res.status(400).json({
          status: false,
          message: 'User not exist'
        })
      }
      // if (!user.is_verified) {
      //     return res.status(401).json({ status: false, message: "Your account is not verified" });
      // }

      const isMatchPassword = await comparePassword(password, user.password)
      if (!isMatchPassword) {
        return res.status(400).json({
          status: false,
          message: 'Invalid password'
        })
      }

      const token = jwt.sign({
        id: user._id,
        name: user.name,
        email: user.email,
      }, process.env.JWT_SECRET || "hellowelcometowebskittersacademy123456", { expiresIn: '60m' });
      return res.status(200).json({
        message: 'Login successful',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
        token: token

      });

    } catch (err) {
      console.error(err)
      res.status(500).json({ message: 'Internal Server Error' })
    }
  }


  // async dashboard(req, res) {
  //   try {
  //     return res.status(200).json({
  //       "message": "Welcome to the dashboard",
  //       data: req.user
  //     })

  //   } catch (err) {
  //     console.error(err)
  //     res.status(500).json({ message: 'Internal Server Error' })
  //   }

  // }

};




module.exports = new AuthController();