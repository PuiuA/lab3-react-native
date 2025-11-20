
import React from "react";
import { Tabs } from "expo-router";

export default function MainLayout() {
    return (
        <Tabs screenOptions={{ headerTitleAlign: "center" }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Explore",
                    tabBarLabel: "Explore",
                }}
            />
            <Tabs.Screen
                name="add-recipe"
                options={{
                    title: "Adauga reteta",
                    tabBarLabel: "Adauga",
                }}
            />
            <Tabs.Screen
                name="my-recipes"
                options={{
                    title: "Retetele mele",
                    tabBarLabel: "Retete",
                }}
            />
        </Tabs>
    );
}
