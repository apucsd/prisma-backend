import { User, UserRoleEnum, UserStatus } from '@prisma/client';
import QueryBuilder from '../../builder/QueryBuilder';
import { prisma } from '../../utils/prisma';
import bcrypt from 'bcrypt';

const getAllUsersFromDB = async (query: any) => {
    const usersQuery = new QueryBuilder<typeof prisma.user>(prisma.user, {
        ...query,
        status: {
            not: UserStatus.DELETED,
        },
    });

    const result = await usersQuery
        .search(['name', 'email'])
        .filter()
        .sort()
        .fields()
        .customFields({
            id: true,
            name: true,
            email: true,
            role: true,
            bio: true,
            profile: true,
            phone: true,
            status: true,
            nationality: true,
            dateOfBirth: true,
        })

        .paginate()
        .execute();

    return result;
};

const getMyProfileFromDB = async (id: string) => {
    const Profile = await prisma.user.findUniqueOrThrow({
        where: {
            id: id,
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            bio: true,
            profile: true,
            phone: true,
            nationality: true,
            dateOfBirth: true,
        },
    });

    return Profile;
};

const getUserDetailsFromDB = async (id: string) => {
    const user = await prisma.user.findUniqueOrThrow({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            profile: true,
            phone: true,
            status: true,
            nationality: true,
            dateOfBirth: true,
            createdAt: true,
        },
    });

    return user;
};

const updateMyProfileIntoDB = async (
    id: string,

    payload: Partial<User>
) => {
    delete payload.email;

    const result = await prisma.user.update({
        where: {
            id,
        },
        data: payload,
    });
    return result;
};

const updateUserRoleStatusIntoDB = async (id: string, role: UserRoleEnum) => {
    const result = await prisma.user.update({
        where: {
            id: id,
        },
        data: {
            role: role,
        },
    });
    return result;
};
const updateProfileStatus = async (id: string, status: UserStatus) => {
    const result = await prisma.user.update({
        where: {
            id,
        },
        data: {
            status,
        },
        select: {
            id: true,
            status: true,
            role: true,
        },
    });
    return result;
};

// create super_admin
const createSuperAdminIntoDB = async (payload: Partial<User>) => {
    const isUserExist = await prisma.user.findUnique({
        where: {
            email: payload.email,
        },
    });
    if (isUserExist) {
        throw new Error('User already exists');
    }
    const hashedPassword = await bcrypt.hash(payload.password!, 10);
    const result = await prisma.user.create({
        data: {
            name: payload.name!,
            email: payload.email!,
            role: UserRoleEnum.SUPERADMIN,
            password: hashedPassword,
            isAgreeWithTerms: true,
            isEmailVerified: true,
        },
    });
    return result;
};

const updateSuperAdminIntoDB = async (id: string, payload: Partial<User>) => {
    const result = await prisma.user.update({
        where: {
            id,
        },
        data: payload,
    });
    return result;
};

export const UserServices = {
    getAllUsersFromDB,
    getMyProfileFromDB,
    getUserDetailsFromDB,
    updateMyProfileIntoDB,
    updateUserRoleStatusIntoDB,
    updateProfileStatus,
    createSuperAdminIntoDB,
    updateSuperAdminIntoDB,
};
