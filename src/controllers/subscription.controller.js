import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import { Subscription } from "../models/subscription.model.js"
import { User } from "../models/user.model.js"

const toggleSubscription = asyncHandler( async (req, res) => {
    const {channelId} = req.params
    // TODO
} )

const getUserChannelSubscribers = asyncHandler( async (req, res) => {
    const {channelId} = req.params
    // TODO
} )

const getSubscribedChannels = asyncHandler( async (req, res) => {
    const {subscriberId} = req.params
    // TODO
} )

export {toggleSubscription, getUserChannelSubscribers, getSubscribedChannels}

