import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from "../models/user.model.js"
import { Video } from "../models/video.model.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"

const getAllVideos = asyncHandler( async (req, res) => {
    const { page = 1, limit = 10, query, sortBy, sortType, userId } = req.query
    // TODO
} )

const publishAVideo = asyncHandler( async (req, res) => {
    const {title, description} = req.body;
    // TODO
} )

const getVideoById = asyncHandler( async (req, res) => {
    const {videoId} = req.params
    // TODO
} )

const updateVideo = asyncHandler( async (req, res) => {
    const {videoId} = req.params
    // TODO
} )

const deleteVideo = asyncHandler( async (req, res) => {
    const {videoId} = req.params
    // TODO
} )

const togglePublishStatus = asyncHandler( async (req, res) => {
    const {videoId} = req.params
    // TODO
} )

export {getAllVideos, publishAVideo, getVideoById, updateVideo, deleteVideo, togglePublishStatus}