import mongoose from "mongoose"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from '../utils/ApiError.js'
import { ApiResponse } from "../utils/ApiResponse.js"
import { Playlist } from "../models/playlist.model.js"

const createPlaylist = asyncHandler( async (req, res) => {
    const {name, description} = req.body;
    // TODO
} )

const getUserPlaylists = asyncHandler( async (req, res) => {
    const {userId} = req.params
    // TODO
} )

const getPlaylistById = asyncHandler( async (req, res) => {
    const {playlistId} = req.params
    // TODO
} )

const addVideoToPlaylist = asyncHandler( async (req, res) => {
    const {playlistId, videoId} = req.params
    // TODO
} )

const removeVideoFromPlaylist = asyncHandler( async (req, res) => {
    const {playlistId, videoId} = req.params
    // TODO
} )

const deletePlaylist = asyncHandler( async (req, res) => {
    const {playlistId} = req.params
    // TODO
} )

const updatePlaylist = asyncHandler( async (req, res) => {
    const {playlistId} = req.params
    const {name, description} = req.body
    // TODO
} )

export {createPlaylist, getUserPlaylists, getPlaylistById, addVideoToPlaylist, removeVideoFromPlaylist, deletePlaylist, updatePlaylist}
