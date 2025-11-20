
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { initDb } from "../database";

export default function RootLayout() {
    useEffect(() => {
        initDb();
    }, []);

    return (
        <Stack screenOptions={{ headerShown: false }}>
            {/* /auth si /main vor fi children */}
        </Stack>
    );
}
