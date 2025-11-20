
import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function LoginScreen() {
    const handleEnter = () => {
        router.replace("/main");
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Cook Book</Text>
            <Text style={styles.subtitle}>Aplicatie demo laborator 3</Text>

            <Pressable style={styles.button} onPress={handleEnter}>
                <Text style={styles.buttonText}>Intra in aplicatie</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
        backgroundColor: "#f8fafc",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 24,
        color: "#4b5563",
        textAlign: "center",
    },
    button: {
        backgroundColor: "#10b981",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 8,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
