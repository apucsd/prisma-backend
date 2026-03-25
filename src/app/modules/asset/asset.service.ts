import httpStatus from 'http-status';

import AppError from '../../errors/AppError';
// import { uploadManyToAzureBlob, uploadToAzureBlob } from '../../utils/uploadToAzureBlob';

const uploadAsset = async (file: Express.Multer.File | undefined) => {
    if (!file || file.fieldname !== 'file') {
        throw new AppError(httpStatus.BAD_REQUEST, 'Provide at least one asset');
    }
    // const location = await uploadToAzureBlob(file);
    console.log('single upload', file);
    return file.path;
};

const uploadMultipleAssets = async (files: Express.Multer.File[] | undefined) => {
    if (!files || files.length === 0) {
        throw new AppError(httpStatus.BAD_REQUEST, 'Provide at least one asset');
    }
    // const locations = await uploadManyToAzureBlob({ files });
    console.log(files);
    return files.map((file) => file.path);
};

export const AssetService = {
    upload: uploadAsset,
    uploadMultiple: uploadMultipleAssets,
};
