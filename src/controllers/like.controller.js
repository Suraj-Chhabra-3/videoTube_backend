import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import {Like} from "../models/like.model.js"

const toggleVideoLike = asyncHandler( async (req, res) => {
    const {videoId} = req.params 
    // TODO
} )

const toggleCommentLike = asyncHandler( async (req, res) => {
    const {commentId} = req.params 
    // TODO
} )

const toggleTweetLike = asyncHandler( async (req, res) => {
    const {tweetId} = req.params 
    // TODO
} )

const getLikedVideos = asyncHandler( async (req, res) => {
    // TODO
} )

export {toggleVideoLike, toggleCommentLike, toggleTweetLike, getLikedVideos}