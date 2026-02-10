import { asyncHandler } from "../Utils/AsyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { TeamMember } from "../Models/TeamMember.model.js";
import { CompanyProfile } from "../Models/CompanyProfile.js";
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';


let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD

    }
});


const generateAccessTokenandRefreshToken = async (userID) => {

    try {

        const user = await TeamMember.findById(userID);

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save();

        return { accessToken, refreshToken };
    }
    catch (error) {
        throw new Error(error.message);
    }
}
export const signUp_SendEmail = asyncHandler(async (req, res) => {

    const { email } = req.body;
    console.log(email);

    try {

        if (!email) {
            return res.status(400).json(new ApiError(400, "Email is required"));
        }

        const existingUser = await TeamMember.findOne({ email });
        if (existingUser) {
            //  throw new ApiError(400, 'User already exists!');


            return res.status(400).json(new ApiError(400, 'User already exists!'));
        }

        const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "30m" });
        const activationLink = `http://localhost:3000/register/${token}`;
        console.log("Activation link:", activationLink);



        const mailOptions = {
            from: "mzhassan980@gmail.com",
            to: email,
            subject: `Activate your Account`,
            html: `
        <div style="font-family: Arial, sans-serif; background-color: #f0f4f8; padding: 30px;">
          <div style="max-width: 600px; margin: auto; background: white; padding: 25px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
            
            <h2 style="color: #007bff; text-align: center;">Activate Your Account</h2>
            
           <p style="font-size: 15px; color: #555; line-height: 1.6;">
  Welcome to <strong>SIMPLIFY</strong>!<br>
 Please confirm your email with SIMPLIFY to activate your account.<br>
Once your account will be activated, you can register your company to make it simplified.
</p>

            <div style="text-align: center; margin: 30px 0;">
              <a href="${activationLink}"
                 style="display:inline-block;background:#007bff;color:white;
                        padding:12px 22px;border-radius:5px;text-decoration:none;
                        font-size:16px;font-weight:500;">
                 Activate Now!
              </a>
            </div>
          </div>
        </div>
      `,
        };



        transporter.sendMail(mailOptions, function (error, info) {

            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        })

        return res.status(200).json(new ApiResponse(
            {
                data: null,
                message: 'Email Send successfully!'
            }


        ));

    }
    catch (error) {
        return res.status(500).json(new ApiError(500, error.message));

    }

})
export const Login = asyncHandler(async (req, res) => {

    const { email, password } = req.body;
    console.log(email, password);

    try {

        if (!email || !password) {
            return res.status(400).json(
                new ApiError(400, "Email and Password are required")
            );
        }


        const user = await TeamMember.findOne({ email: email });

        console.log(user);

        if (!user) {
            return res.status(404).json(
                new ApiError(404, "User not found")
            );
        }

        const isPasswordCorrect = await user.isPasswordCorrect(password);

        console.log(isPasswordCorrect);

        if (!isPasswordCorrect) {
            return res.status(401).json(
                new ApiError(401, "Invalid password")
            );
        }

        const { accessToken, refreshToken } = await generateAccessTokenandRefreshToken(user._id);

        const loginUserData = await TeamMember.findById(user._id).select("-password -refreshToken");
        console.log(loginUserData);

        const options = {
            httpOnly: true,
            secure: false, // use HTTPS in prod
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        };

        res.status(200).
            cookie("accessToken", accessToken, options).
            cookie("refreshToken", refreshToken, options).
            json(new ApiResponse(200, { accessToken, loginUserData }));


    }
    catch (error) {
        return res.status(500).json(new ApiError(500, error.message));

    }


});


export const Logout = asyncHandler(async (req, res) => {

    console.log(req.user);
    try {

        await TeamMember.findByIdAndUpdate(req.user._id, { $set: { refreshToken: null } }, { new: true });

        const options = {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/",
        };

        res.clearCookie("accessToken", options);
        res.clearCookie("refreshToken", options);

        return res.status(200).json(new ApiResponse(200, "Logged Out Successfully"));

    }
    catch (error) {
        return res.status(500).json(new ApiError(500, error.message));

    }

});

export const resetPasswordLink = asyncHandler(async (req, res) => {

    try {
        const { email } = req.body;
        console.log("email", email);

        if (!email) {

            return res.status(400).json(new ApiResponse(400, "Email is required"));
        }


        const checkUser = await TeamMember.findOne({ email }).select('-password -refreshToken -__v ');

        if (!checkUser) {
            return res.status(404).json(new ApiResponse(404, "User not found"));
        }



        // Email options
        const mailOptions = {
            from: "mzhassan980@gmail.com",
            to: checkUser.email,
            subject: "Password Reset Request - Simplify",
            html: `
    <div style="font-family: Arial, sans-serif; background-color: #f8f9fa; padding: 30px;">
      <div style="max-width: 600px; margin: auto; background: white; padding: 25px; border-radius: 8px; box-shadow: 0 0 8px rgba(0,0,0,0.1);">
        
        <h2 style="color: #007bff; text-align: center;">Password Reset Request</h2>
        
        <p style="font-size: 16px; color: #333;">
          Hi <strong>${checkUser.fullName}</strong>,
        </p>

        <p style="font-size: 15px; color: #555; line-height: 1.6;">
          We received a request to reset your password for your <strong>Simplify</strong> account.
          You can reset your password by clicking the button below.
        </p>

        <div style="text-align: center; margin: 30px 0;">
          <a href="http://localhost:3000/new-password/${checkUser._id}"
             style="display:inline-block;background:#007bff;color:white;
                    padding:12px 22px;border-radius:5px;text-decoration:none;
                    font-size:16px;font-weight:500;">
             Reset Your Password
          </a>
        </div>

        <p style="font-size: 14px; color: #777;">
          If you didn’t request a password reset, you can safely ignore this email. 
          This link will expire in 30 minutes for your security.
        </p>

        <hr style="margin: 25px 0; border: none; border-top: 1px solid #eee;" />

        <p style="font-size: 13px; color: #999; text-align: center;">
          © ${new Date().getFullYear()} Simplify. All rights reserved.
        </p>
      </div>
    </div>
  `,
        };

        transporter.sendMail(mailOptions, function (error, info) {

            if (error) {
                console.log(error);
            } else {
                console.log('Email sent: ' + info.response);
            }
        })


        return res.status(200).json(new ApiResponse(
            {
                data: checkUser,
                message: `Password reset link sent to ${checkUser.email}`,
            }))

    } catch (error) {
        console.error("Email sending failed:", error);

        return res.status(500).json(new ApiResponse(
            {
                data: null,
                message: `Server error: ${error.message}`,
            }))
    }

})

// export const resetPassword = asyncHandler(async (req, res) => {
//     const { email, newPassword } = req.body;

//     if (!email || !newPassword) {
//         return res.status(400).json(new ApiError(400, "Email and New Password are required"));
//     }

//     try {
//         const user = await TeamMember.findOne({ email });

//         if (!user) {
//             return res.status(404).json(new ApiError(404, "User not found"));
//         }

//         // Hash the new password
//         const hashedPassword = await bcrypt.hash(newPassword, 10);
//         user.password = hashedPassword;
//         user.refreshToken = null; // logout from all devices (optional)
//         await user.save();

//         return res.status(200).json(new ApiResponse(200, "Password reset successfully"));
//     } catch (error) {
//         return res.status(500).json(new ApiError(500, error.message));
//     }
// });


export const SignUp = asyncHandler(async (req, res) => {
    const {
        companyName,
        currency,
        establishmentDate,
        primaryEmail,
        industry,
        regNo,
        mobile,
        phone,
        eoriNo,
        website,
        about,
        billAddress1,
        billAddress2,
        billCity,
        billState,
        billZipCode,
        billCountry,
        shipAddress1,
        shipAddress2,
        shipCity,
        shipState,
        shipZipCode,
        shipCountry,
        firstName,
        lastName,
        email
    } = req.body;

    // Check mandatory fields
    if ([email, firstName, lastName, companyName, currency, establishmentDate, primaryEmail]
        .map(f => f?.trim())
        .includes('')) {
        return res.status(400).json(new ApiResponse({ data: null, message: 'All fields are required!' }));
    }

    // Check if user already exists
    const existingUser = await TeamMember.findOne({ email });
    if (existingUser) {
        return res.status(400).json(new ApiError(400, 'User already exists!'));
    }

    // Check if company already exists
    const existingCompany = await CompanyProfile.findOne({ primaryEmail });
    if (existingCompany) {
        return res.status(400).json(new ApiError(400, 'Company already exists!'));
    }

    // Create user
    const fullName = `${firstName} ${lastName}`;
    const user = new TeamMember({
        email,
        fullName,
        userType: "Super Admin",
        active: true
    });

    await user.save();

    // Create company
    const company = new CompanyProfile({
        companyName,
        currency,
        establishmentDate,
        primaryEmail,
        industry,
        regNo,
        mobile,
        phone,
        eoriNo,
        website,
        about,
        billAddress1,
        billAddress2,
        billCity,
        billState,
        billZipCode,
        billCountry,
        shipAddress1,
        shipAddress2,
        shipCity,
        shipState,
        shipZipCode,
        shipCountry,
        createdBy: user._id
    });

    await company.save();

    // Send email
    const mailOptions = {
        from: 'mzhassan980@gmail.com',
        to: user.email,
        subject: `Company Registered on SIMPLIFY`,
        html: `
      <div>
        <h1>Hi ${firstName} ${lastName}!</h1>
        <p>Your company <b>${company.companyName}</b> has been registered successfully with SIMPLIFY.</p>
        <p>Please click the link to set your password:</p>
        <a href="http://localhost:3000/new-password/${user._id}"
           style="padding: 10px 20px; background-color: #007bff; color: white; border-radius: 5px; text-decoration: none;">
           Set Password
        </a>
      </div>
    `
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) console.error(error);
        else console.log('Email sent: ' + info.response);
    });

    return res.status(200).json(new ApiResponse({ data: user, message: "Signup successful" }));
});
