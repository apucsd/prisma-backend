import express from 'express';
import auth from '../../middlewares/auth';
import { parseBody } from '../../middlewares/parseBody';
import validateRequest from '../../middlewares/validateRequest';
import { UserControllers } from './user.controller';
import { userValidation } from './user.validation';

const router = express.Router();

router.get('/', auth('SUPERADMIN', 'USER'), UserControllers.getAllUsers);
router.get('/me', auth('ANY'), UserControllers.getMyProfile);

router.get('/:id', auth('SUPERADMIN'), UserControllers.getUserDetails);

router.post(
    '/create-super-admin',
    auth('SUPERADMIN'),
    parseBody,
    validateRequest.body(userValidation.createSuperAdminSchema),
    UserControllers.createSuperAdmin
);
router.patch(
    '/update-super-admin/:id',
    auth('SUPERADMIN'),
    parseBody,
    validateRequest.body(userValidation.updateSuperAdminSchema),
    UserControllers.updateSuperAdmin
);

router.patch(
    '/update-profile',
    auth('ANY'),
    parseBody,
    validateRequest.body(userValidation.updateUser),
    UserControllers.updateMyProfile
);

router.patch(
    '/user-role/:id',
    auth('SUPERADMIN'),
    validateRequest.body(userValidation.updateUserRoleSchema),
    UserControllers.updateUserRoleStatus
);

router.patch(
    '/user-status/:id',
    auth('SUPERADMIN'),
    validateRequest.body(userValidation.updateUserStatus),
    UserControllers.updateUserStatus
);

export const UserRouters = router;
