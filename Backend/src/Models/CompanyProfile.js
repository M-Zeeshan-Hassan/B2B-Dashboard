import mongoose from "mongoose";
mongoose.pluralize(null); 

const CompanyProfileSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, "Company Name is required"], 
    trim: true
  },
  primaryEmail: {
    type: String,
    required: [true, "Email is required"], 
    trim: true,
    lowercase: true,
  },
  currency: {
    type: String,
    required: [true, "Currency is required"], 
    trim: true
  },
  establishmentDate: {
    type: Date,
    required: [true, "Establishment Date is required"] 
  },
  industry: {
    type: String,
    trim: true
  },
  regNo: {
    type: String,
    trim: true
  },
  mobile: {
    type: String,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  eoriNo: {
    type: String,
    trim: true
  },
  website: {
    type: String,
    trim: true
  },
  about: {
    type: String,
    trim: true
  },
  billAddress1: { type: String, trim: true },
  billAddress2: { type: String, trim: true },
  billCity: { type: String, trim: true },
  billState: { type: String, trim: true },
  billZipCode: { type: String, trim: true },
  billCountry: { type: String, trim: true },

  // Shipping Address
  shipAddress1: { type: String, trim: true },
  shipAddress2: { type: String, trim: true },
  shipCity: { type: String, trim: true },
  shipState: { type: String, trim: true },
  shipZipCode: { type: String, trim: true },
  shipCountry: { type: String, trim: true },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TeamMember",
    required: true
  }
}, { timestamps: true }); 

export const CompanyProfile =  mongoose.model("CompanyProfile", CompanyProfileSchema);
