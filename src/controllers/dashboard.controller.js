import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import { Video } from "../models/video.model.js"
import { Like } from "../models/like.model.js"
import { Subscription } from "../models/subscription.model.js"

const getChannelStats = asyncHandler( async (req, res) => {
    // TODO
} )

const getChannelVideos = asyncHandler( async (req, res) => {
    // TODO
} )

export {getChannelStats, getChannelVideos}