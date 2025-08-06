import { ApiError } from '../utils/ApiError.js';
import {asyncHandler} from '../utils/asyncHandler.js';
import {User} from '../models/user.model.js'
import { uploadOnCloudinary } from '../utils/cloudinary.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import jwt from "jsonwebtoken"
import mongoose from 'mongoose';

const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId);
        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save( {validateBeforeSave: false} );

        return {accessToken, refreshToken};

    } catch (error) {
        throw new ApiError(500, "token genration problem")
    }
}

const registerUser = asyncHandler( async (req, res) => {

    const {fullName, email, username, password} = req.body;

    if(
        [fullName, email, username, password].some( (i) => {
            return (i?.trim() === "")
        } )
    ){
        throw new ApiError(400, "all Fields are required is needed");
    }

    const existedUser = await User.findOne( {
        $or: [ {username} , {email} ]
    } )
    if(existedUser){
        throw new ApiError(409, "already existed User")
    }
    
    const avatarLocalPath = req.files?.avatar[0]?.path;

    let coverImageLocalPath;
    if(req.files && Array.isArray(req.files.coverImage) && req.files.coverImage.length > 0){
        coverImageLocalPath = req.files.coverImage.coverImage[0].path
    }

    if(!avatarLocalPath){
        return new ApiError(400, "avatar is needed");
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath);
    const coverImage = await uploadOnCloudinary(coverImageLocalPath);

    if(!avatar){
        throw new ApiError(400, "avatar is needed")
    }

    const user = await User.create( {
        fullName: fullName,
        avatar: avatar.url,
        coverImage: coverImage?.url || "",
        email: email, 
        username: username.toLowerCase(),
        password: password,
    } )

    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    if(!createdUser){
        throw new ApiError(500, "something went wrong while registering the user")
    }

    return res.status(201).json( new ApiResponse(200, createdUser, "user registered successfully") )

} )

const loginUser = asyncHandler( async(req, res) => {
    
    const {email, username, password} = req.body;

    if(!username && !email){
        throw new ApiError(400, "username or email is required");
    }

    const user = await User.findOne( {
        $or: [ {email}, {username} ]
    } )
    if(!user){
        throw new ApiError(404, "User does not exists")
    }

    const passwordCheck = await user.isPasswordCorrect(password);
    if(!passwordCheck){
        throw new ApiError(401, "password is incorrect, try again")
    }
    

    const {accessToken, refreshToken} = await generateAccessAndRefreshTokens(user._id);



    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken"
    )

    console.log(user);
    console.log(loggedInUser);
    
    

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(new ApiResponse(
        200, 
        {
            user: loggedInUser, accessToken, refreshToken
        },
        "user is successfuly logged in"
    ));

} )

const logoutUser = asyncHandler( async (req, res) => {

    await User.findByIdAndUpdate(
        req.user._id,
        {
            $unset: {
                refreshToken: 1,
            }
        },
        {
            new: true,
        } 
    )

    const options = {
        httpOnly: true,
        secure: true
    }
    console.log(req.user);
    
    return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json( new ApiResponse(200, {}, "logged out") )

} )

const refreshAccessToken = asyncHandler( async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken
    
    if(!incomingRefreshToken){
        throw ApiError(401, "refresh Token is not there in cookies")
    }

    try {
        const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    
        const user = await User.findById(decodedToken?._id);
    
        if(!user){
            throw ApiError(401, "invalid Refresh Token Received")
        }
    
        if(user?.refreshToken !== incomingRefreshToken){
            throw ApiError(401, "refresh token is not valid");
        }
    
        const {accessToken, newRefreshToken} = await generateAccessAndRefreshTokens(user._id);
    
        const options = {
            httpOnly: true,
            secure: true
        }
    
        res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", newRefreshToken, options)
        .json(new ApiResponse(200, {accessToken, refreshToken: newRefreshToken}, "tokens are generated againand refreshed"))
    } catch (error) {
        throw new ApiError(400, error?.message || "invalid Token")
    }

} )

const changeCurrentUserPassword = asyncHandler( async (req, res) => {
    const {oldPassword, newPassword} = req.body

    const userId = req.user?._id;

    const user = await User.findById(userId)

    const isPasswordCorrect = await user.isPasswordCorrect(oldPassword);

    if(!isPasswordCorrect){
        throw new ApiError(400, "last password provided is wrong");
    }

    user.password = newPassword;
    await user.save( {validateBeforeSave: false} );

    return res
        .status(200)
        .json(new ApiResponse(200, {}, "password is changed successfully"))

} )

const getCurrentUser = asyncHandler( async (req, res) => {
    return res
    .status(200)
    .json(new ApiResponse(200, req.user, "current user is fetched successfully"))
} )

const updateAccountDetails = asyncHandler( async (req, res) => {
    const {fullName, email} = req.body;

    if(!fullName || !email){
        throw new ApiError(400, "all fields are required")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                fullName: fullName,
                email: email
            }

        },
        {
            new: true
        }
    ).select( "-password" )

    return res
    .status(200)
    .json(new ApiResponse(200, user, "account is updated successfully"))

} )

const updateUserAvatar = asyncHandler( async (req, res) => {
    const avatarLocalPath = req.file?.path;

    if(!avatarLocalPath){
        return new ApiError(400, "avatar path is not fetched")
    }

    const avatar = await uploadOnCloudinary(avatarLocalPath);
    
    if(!avatar.url){
        return new ApiError(400, "cloudinary response has some error")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                avatar: avatar.url
            }
        },
        {
            new: true,
        }
    ).select( "-password" )

    return res
        .status(200)
        .json(new ApiResponse(200, user, "avatar updated successfully"));

})

const updateUserCoverImage = asyncHandler( async (req, res) => {
    const coverLocalPath = req.file?.path;

    if(!coverLocalPath){
        return new ApiError(400, "coverImage path is not fetched")
    }

    const coverImage = await uploadOnCloudinary(coverLocalPath);
    
    if(!coverImage.url){
        return new ApiError(400, "cloudinary response has some error")
    }

    const user = await User.findByIdAndUpdate(
        req.user?._id,
        {
            $set: {
                coverImage: coverImage.url
            }
        },
        {
            new: true,
        }
    ).select( "-password" )

    return res
        .status(200)
        .json(new ApiResponse(200, user, "cover Image updated successfully"));

})

const getUserChannelProfile = asyncHandler( async (req, res) => {
    const {username} = req.params;

    if(!username){
        return new ApiError(400, "username is not present");
    }

    const channel = await User.aggregate( [
            {
                $match: {
                    username: username?.toLowerCase()
                }
            },
            {
                $lookup: {
                    from: "subscriptions",
                    localField: "_id",
                    foreignField: "channel",
                    as: "subscribers"
                }
            },
            {
                $lookup: {
                    from: "subscriptions",
                    localField: "_id",
                    foreignField: "subscribers",
                    as: "subscribedTo"
                }
            },
            {
                $addFields: {
                    subscribersCount: {
                        $size: "$subscribers"
                    },
                    channelsSubscribedToCount: {
                        $size: "$subscribedTo"
                    },
                    isSubscribed: {
                        $cond: {
                            if: { $in: [req.user?._id, "$subscribers.subscriber"] },
                            then: true,
                            else: false
                        }
                    }
                }
            },
            {
                $project: {
                    fullName: 1,
                    username: 1,
                    subscribersCount: 1,
                    channelsSubscribedToCount: 1,
                    isSubscribed: 1,
                    avatar: 1,
                    coverImage: 1,
                    email: 1,
                }
            }
    ] )

    if(!channel?.length){
        return new ApiError(404, "unauthorized user channel");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, channel[0], "user channel is fetched successfully"))

} )

const getWatchHistroy = asyncHandler( async (req, res) => {
    const user = await User.aggregate([
        {
            $match: {
                _id: new mongoose.Types.ObjectId(req.user?._id)
            }
        },
        {
            $lookup: {
                from: "videos",
                localField: "watchHistory",
                foreignField: "_id",
                as: "watchHistory",
                pipeline: [
                    {
                        $lookup: {
                            from: "users",
                            localField: "owner",
                            foreignField: "_id",
                            as: "owner",
                            pipeline: [
                                {
                                    $project: {
                                        fullName: 1,
                                        username: 1,
                                        avatar: 1
                                    }
                                }
                            ]
                        }
                    },
                    {
                        $addFields: {
                            owner: {
                                $first: "$owner"
                            }
                        }
                    }
                ]
            }
        }
    ])

    return res
        .status(200)
        .json( new ApiResponse(200, user[0].watchHistory, "watch history is fetched successfully") )
} )

export {registerUser, loginUser, logoutUser, refreshAccessToken,changeCurrentUserPassword,getCurrentUser, updateAccountDetails, updateUserAvatar, updateUserCoverImage, getUserChannelProfile, getWatchHistroy}