import express from 'express';
import { AuthRouters } from '../modules/auth/auth.routes';
import { UserRouters } from '../modules/user/user.routes';
import { AssetRouters } from '../modules/asset/asset.route';
const router = express.Router();

const moduleRoutes = [
    {
        path: '/auth',
        route: AuthRouters,
    },
    {
        path: '/users',
        route: UserRouters,
    },
    {
        path: '/assets',
        route: AssetRouters,
    },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;
