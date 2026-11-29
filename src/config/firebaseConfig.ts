import {
    initializeApp,
    applicationDefault,
} from "firebase-admin/app";
import { getAuth, Auth } from "firebase-admin/auth";

initializeApp({
    credential: applicationDefault(),
});

const auth: Auth = getAuth();

export { auth };