import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { UserServices } from './user.service';
import { Request } from 'express';

const getAllUsers = catchAsync(async (req, res) => {
    const { data, meta } = await UserServices.getAllUsersFromDB(req.query);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'Users retrieved successfully',
        meta,
        data,
    });
});

const getMyProfile = catchAsync(async (req, res) => {
    const id = req.user.id;
    const result = await UserServices.getMyProfileFromDB(id);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'Profile retrieved successfully',
        data: result,
    });
});

const getUserDetails = catchAsync(async (req, res) => {
    const { id } = req.params;
    // console.log(id, 'id');
    const result = await UserServices.getUserDetailsFromDB(id as string);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'User details retrieved successfully',
        data: result,
    });
});

// Update profile fields
const updateMyProfile = catchAsync(async (req: Request, res) => {
    const id = req.user.id;
    const payload = req.body;

    const result = await UserServices.updateMyProfileIntoDB(id, payload);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'User profile updated successfully',
        data: result,
    });
});

const updateUserRoleStatus = catchAsync(async (req, res) => {
    const { id } = req.params;
    const role = req.body.role;
    const result = await UserServices.updateUserRoleStatusIntoDB(id as string, role);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'User role updated successfully',
        data: result,
    });
});

const updateUserStatus = catchAsync(async (req, res) => {
    const { id } = req.params;
    const status = req.body.status;
    const result = await UserServices.updateProfileStatus(id as string, status);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'User status updated successfully',
        data: result,
    });
});

const createSuperAdmin = catchAsync(async (req, res) => {
    const result = await UserServices.createSuperAdminIntoDB(req.body);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'Super admin created successfully',
        data: result,
    });
});

const updateSuperAdmin = catchAsync(async (req, res) => {
    const { id } = req.params;
    const payload = req.body;
    const result = await UserServices.updateSuperAdminIntoDB(id as string, payload);
    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'Super admin updated successfully',
        data: result,
    });
});

export const UserControllers = {
    getAllUsers,
    getMyProfile,
    getUserDetails,
    updateMyProfile,
    updateUserRoleStatus,
    updateUserStatus,
    createSuperAdmin,
    updateSuperAdmin,
};
