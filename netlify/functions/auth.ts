import { auth } from "../../server/auth";

export default async (req: Request) => {
    return auth.handler(req);
};

export const config = {
    path: "/api/auth/*",
};
