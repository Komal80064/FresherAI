
import { cert, initializeApp } from "firebase-admin";

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
} else {
    const localCredentials = await import("../serviceAccountKey.json", {
        with: { type: "json" }
    });

    serviceAccount = localCredentials.default;
}

export const app = initializeApp({
    credential: cert(serviceAccount),
});
