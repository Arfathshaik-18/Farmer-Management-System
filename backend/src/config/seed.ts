import { User, UserRole } from "../entity/User.js";
import AppDataSource from "./data-source.js";
import bcrypt from "bcrypt";

const createSuperAdmin = async () => {
    try {
        await AppDataSource.initialize();

        const userRepository = AppDataSource.getRepository(User);

        // Check whether a Super Admin already exists
        const existingSuperAdmin = await userRepository.findOne({
            where: {
                role: UserRole.SUPER_ADMIN
            }
        });

        if (existingSuperAdmin) {
            console.log("Super Admin already exists.");
            return;
        }

        // Hash password
        const hashedPassword = await bcrypt.hash("super@123", 10);

        // Create Super Admin
        const superAdmin = userRepository.create({
            fullName: "System Administrator",
            email: "superadmin@gmail.com",
            password: hashedPassword,
            mobileNumber: "7799790010",
            role: UserRole.SUPER_ADMIN
        });

        await userRepository.save(superAdmin);

        console.log("Super Admin created successfully.");

    } catch (err) {
        console.error("Error while creating Super Admin:", err);
    } finally {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
        }
    }
};

createSuperAdmin();