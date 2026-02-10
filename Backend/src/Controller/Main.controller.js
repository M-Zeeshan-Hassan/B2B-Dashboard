import { asyncHandler } from "../Utils/AsyncHandler.js";
import { ApiError } from "../Utils/ApiError.js";
import { ApiResponse } from "../Utils/ApiResponse.js";
import { SaleInvoice } from "../Models/saleInvoice.model.js";
import { SaleEstimate } from "../Models/saleEstimate.model.js";
import { PurchaseInvoice } from "../Models/purchaseInvoice.model.js"
import { NewClient } from "../Models/Client.model.js";
import { TeamMember } from "../Models/TeamMember.model.js";
import { NewSupplier } from "../Models/Supplier.model.js";
import { PurchaseEstimate } from "../Models/purchaseEstimate.model.js";
import {Product} from "../Models/product.model.js";
export const GetAllSaleInvoice = asyncHandler(async (req, res) => {

    try {
        const saleInvoices = await SaleInvoice.aggregate([
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: 5
            },
            {
                $project: {
                    SINumber: 1,
                    "clientDetails.clientName": 1,
                    "clientDetails.clientId": 1,
                    "invoiceDetails.date": 1,
                    totalAmount: {
                        $sum: {
                            $map: {
                                input: "$product",
                                as: "prod",
                                in: { $toDouble: "$$prod.grossTotal" }
                            }
                        }
                    }
                }
            }
        ]);


        if (!saleInvoices) {
            return res.status(404).json(new ApiError(404, "No invoices found"));
        }

        return res.status(200).json(new ApiResponse(200, saleInvoices, "Invoices fetched successfully"));
    }
    catch (error) {
        return res.status(500).json(new ApiError(500, "Failed to fetch invoices", error.message));
    }


})

export const GetAllPurchaseEstimate = asyncHandler(async (req, res) => {

    try {
        const purchaseOrders = await PurchaseEstimate.aggregate([
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: 5
            },
            {
                $project: {
                    SINumber: 1,
                    "supplierDetails.supplierName": 1,
                    "invoiceDetails.date": 1,
                    totalAmount: {
                        $sum: {
                            $map: {
                                input: "$product",
                                as: "prod",
                                in: { $toDouble: "$$prod.grossTotal" }
                            }
                        }
                    }
                }
            }
        ]);


        if (!purchaseOrders) {
            return res.status(404).json(new ApiError(404, "No estimates found"));
        }

        return res.status(200).json(new ApiResponse(200, purchaseOrders, "Estimates fetched successfully"));
    }
    catch (error) {
        return res.status(500).json(new ApiError(500, "Failed to fetch invoices", error.message));
    }


})




export const GetAllSaleEstimates = asyncHandler(async (req, res) => {

    try {
        const saleInvoices = await SaleEstimate.aggregate([
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: 5
            },
            {
                $project: {
                    SINumber: 1,
                    "clientDetails.clientName": 1,
                    "invoiceDetails.date": 1,
                    totalAmount: {
                        $sum: {
                            $map: {
                                input: "$product",
                                as: "prod",
                                in: { $toDouble: "$$prod.grossTotal" }
                            }
                        }
                    }
                }
            }
        ]);


        if (!saleInvoices) {
            return res.status(404).json(new ApiError(404, "No Estimates found"));
        }

        return res.status(200).json(new ApiResponse(200, saleInvoices, "Estimates fetched successfully"));
    }
    catch (error) {
        return res.status(500).json(new ApiError(500, "Failed to fetch Estimates", error.message));
    }


})



export const GetAllPurchaseInvoice = asyncHandler(async (req, res) => {

    try {
        const saleInvoices = await PurchaseInvoice.aggregate([
            {
                $sort: { createdAt: -1 }
            },
            {
                $limit: 5
            },
            {
                $project: {
                    SINumber: 1,
                    "supplierDetails.supplierName": 1,
                    "invoiceDetails.date": 1,
                    totalAmount: {
                        $sum: {
                            $map: {
                                input: "$product",
                                as: "prod",
                                in: { $toDouble: "$$prod.grossTotal" }
                            }
                        }
                    }
                }
            }
        ]);


        if (!saleInvoices) {
            return res.status(404).json(new ApiError(404, "No Estimates found"));
        }

        return res.status(200).json(new ApiResponse(200, saleInvoices, "Estimates fetched successfully"));
    }
    catch (error) {
        return res.status(500).json(new ApiError(500, "Failed to fetch Estimates", error.message));
    }


})

export const AllClients = asyncHandler(async (req, res) => {
    try {

        const data = await NewClient.find()
            .limit(10)
            .sort({ createdAt: -1 })
            .select('_id details.clientName');

        return res.status(200).json(new ApiResponse(200, data, "Clients fetched successfully"));

    }
    catch (error) {

        res.status(500).json(new ApiError(500, "Failed to fetch clients", error.message));

    }


})


export const AllTeams = asyncHandler(async (req, res) => {
    try {

        const data = await TeamMember.find()
            .limit(10)
            .sort({ createdAt: -1 })
            .select('_id fullName');

        return res.status(200).json(new ApiResponse(200, data, "Team Member fetched successfully"));

    }
    catch (error) {

        res.status(500).json(new ApiError(500, "Failed to fetch Team Member", error.message));

    }


})


export const AllSupplier = asyncHandler(async (req, res) => {
    try {

        const data = await NewSupplier.find()
            .limit(10)
            .sort({ createdAt: -1 })
            .select('_id details.supplierName');

        return res.status(200).json(new ApiResponse(200, data, "Supplier fetched successfully"));

    }
    catch (error) {

        res.status(500).json(new ApiError(500, "Failed to fetch Supplier", error.message));

    }


})

export const GETRECORDCOUNT = asyncHandler(async (req, res) => {
    try {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

  
        const clientLast6 = await NewClient.countDocuments({
            createdAt: { $gte: sixMonthsAgo }
        });

        const supplierLast6 = await NewSupplier.countDocuments({
            createdAt: { $gte: sixMonthsAgo }
        });

        const productLast6 = await Product.countDocuments({
            createdAt: { $gte: sixMonthsAgo }
        });

        // Total counts (all time)
        const totalClients = await NewClient.countDocuments();
        const totalSuppliers = await NewSupplier.countDocuments();
        const productMembers = await Product.countDocuments();

        // Separate percentage calculation
        const clientPercentage = totalClients > 0
            ? ((clientLast6 / totalClients) * 100).toFixed(2)
            : 0;

        const supplierPercentage = totalSuppliers > 0
            ? ((supplierLast6 / totalSuppliers) * 100).toFixed(2)
            : 0;

             const productPercentage = productMembers > 0
            ? ((productLast6 / productMembers) * 100).toFixed(2)
            : 0;


        return res.status(200).json(
            new ApiResponse(
                200,
                {
                    lastSixMonths: {
                        clientCount: clientLast6,
                        supplierCount: supplierLast6,
                        productCount: productMembers,
                        percentages: {
                            clientPercentage: `${clientPercentage}%`,
                            supplierPercentage: `${supplierPercentage}%`,
                            productPercentage: `${productPercentage}%`
                        }
                    }
                },
                "Last 6 months record counts with separate percentages"
            )
        );

    } catch (error) {
        res.status(500).json(
            new ApiError(500, "Failed to fetch record counts", error.message)
        );
    }
});
