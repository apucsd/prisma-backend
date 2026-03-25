import { UserRoleEnum } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import config from '../../config';
import { prisma } from '../utils/prisma';

const superAdminData = {
    name: 'Super Admin',
    email: 'admin@gmail.com',
    password: '123456',
    dateOfBirth: '2000-01-01T00:00:00.000Z',
    phone: '01821558090',
    role: UserRoleEnum.SUPERADMIN,
    isAgreeWithTerms: true,
    isEmailVerified: true,
};

const setupIndexes = async () => {
    try {
        await prisma.$runCommandRaw({
            createIndexes: 'service_centers',
            indexes: [
                {
                    key: { location: '2dsphere' },
                    name: 'location_2dsphere',
                },
            ],
        });
        // console.log('✅ 2dsphere index ensured on service_centers');
    } catch (error) {
        console.error('Error setting up indexes:', error);
    }
};

const seedSuperAdmin = async () => {
    try {
        await setupIndexes();

        const isSuperAdminExists = await prisma.user.findFirst({
            where: {
                role: UserRoleEnum.SUPERADMIN,
            },
        });

        if (!isSuperAdminExists) {
            superAdminData.password = await bcrypt.hash(
                config.super_admin_password as string,
                Number(config.bcrypt_salt_rounds) || 12
            );
            await prisma.user.create({
                data: superAdminData,
            });
            console.log('Super Admin created successfully.');
        } else {
            return;
        }
    } catch (error) {
        console.error('Error seeding Super Admin:', error);
    }
};

export default seedSuperAdmin;
