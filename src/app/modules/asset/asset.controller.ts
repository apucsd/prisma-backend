import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { AssetService } from './asset.service';

const uploadAsset = catchAsync(async (req, res) => {
    const file = req.file;
    console.log(file);
    const url = await AssetService.upload(file);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'File uploaded successfully',
        data: url,
    });
});

const uploadMultipleAssets = catchAsync(async (req, res) => {
    console.log(req.files);
    const files = req.files as Express.Multer.File[];
    const urls = await AssetService.uploadMultiple(files);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        message: 'Files uploaded successfully',
        data: urls,
    });
});

export const AssetController = {
    uploadAsset,
    uploadMultipleAssets,
};
