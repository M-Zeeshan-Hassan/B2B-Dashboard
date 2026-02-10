import { asyncHandler } from "../Utils/AsyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { TeamMember } from "../Models/TeamMember.model.js";
import { CompanyProfile } from "../Models/CompanyProfile.js";



export const GetCompany = asyncHandler(async (req, res) => {

    try {


        const company = await CompanyProfile.find({}).select(" -__v");

        if (!company) {
            return res.status(404).json(new ApiError(404, "Company profile not found"));
        }   
        
        return res.status(200).json(new ApiResponse(200, company, "Company profile fetched successfully"));

    }           

    catch (error) {

        return res.status(500).json(new ApiError(500, "Failed to fetch company profile", error.message));           
    }

}   );