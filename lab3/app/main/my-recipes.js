
import React, { useState, useCallback } from "react";
import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { router } from "expo-router";
import { getAllRecipes } from "../../database";

export default function MyRecipesScreen() {
    const [recipes, setRecipes] = useState([]);

    const loadRecipes = useCallback(async () => {
        try {
            const rows = await getAllRecipes();
            setRecipes(rows);
        } catch (e) {
            console.log("Eroare loadRecipes:", e);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadRecipes();
        }, [loadRecipes])
    );

    const renderItem = ({ item }) => (
        <Pressable
            style={styles.card}
            onPress={() =>
                router.push({
                    pathname: "/main/personal-recipe",
                    params: { id: item.id },
                })
            }
        >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle} numberOfLines={2}>
                {item.ingredients}
            </Text>
        </Pressable>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Retetele mele</Text>

            {recipes.length === 0 ? (
                <Text style={styles.info}>
                    Nu ai inca retete salvate. Adauga una din tab-ul "Adauga".
                </Text>
            ) : (
                <FlatList
                    data={recipes}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f9fafb",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 12,
    },
    info: {
        fontSize: 14,
        color: "#4b5563",
    },
    listContent: {
        paddingBottom: 16,
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        elevation: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 13,
        color: "#6b7280",
    },
});
