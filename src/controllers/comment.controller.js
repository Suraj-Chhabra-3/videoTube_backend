import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import {Comment} from '../models/comment.model.js'

const getVideoComments = asyncHandler( async (req, res) => {
    const {videoId} = req.params
    const {page = 1, limit = 10} = req.query
    // TODO
} )

const addComment = asyncHandler( async (req, res) => {
    // TODO
} )

const updateComment = asyncHandler( async (req, res) => {
    // TODO
} )

const deleteComment = asyncHandler( async (req, res) => {
    // TODO
} )

export {getVideoComments, addComment, updateComment, deleteComment}