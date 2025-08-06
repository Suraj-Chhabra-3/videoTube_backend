import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from "../models/user.model.js"
import { Tweet } from "../models/tweet.model.js"

const createTweet = asyncHandler( async (req, res) => {
    // TODO
} )

const getUserTweets = asyncHandler( async (req, res) => {
    // TODO
} )

const updateTweet = asyncHandler( async (req, res) => {
    // TODO
} )

const deleteTweet = asyncHandler( async (req, res) => {
    // TODO
} )

export {createTweet, getUserTweets, updateTweet, deleteTweet}