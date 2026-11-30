import { auth } from "./firebaseConfig";
import { UserRecord } from "firebase-admin/auth";

/**
 * Assigns initial roles to the application's Firebase users.
 */
const assignRoles = async (): Promise<void> => {
    const users: { email: string; role: string }[] = [
        { email: "officer@pixell-river.com", role: "officer" },
        { email: "manager@pixell-river.com", role: "manager" },
        { email: "admin@pixell-river.com", role: "admin" },
    ];

    for (const user of users) {
        const record: UserRecord = await auth.getUserByEmail(user.email);

        await auth.setCustomUserClaims(record.uid, {
            role: user.role,
        });

        console.log(`Assigned ${user.role} to ${user.email}`);
    }
};

assignRoles().catch(console.error);