
import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    StyleSheet,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getRecipeById } from "../../database";

export default function PersonalRecipeDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [recipe, setRecipe] = useState(null);

    useEffect(() => {
        if (!id) return;

        const load = async () => {
            try {
                const row = await getRecipeById(Number(id));
                setRecipe(row);
            } catch (e) {
                console.log("Eroare getRecipeById:", e);
            }
        };

        load();
    }, [id]);

    if (!recipe) {
        return (
            <View style={styles.center}>
                <Text>Nu s-au gasit detalii pentru reteta selectata.</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{recipe.title}</Text>

            {recipe.image ? (
                <Image source={{ uri: recipe.image }} style={styles.image} />
            ) : null}

            <Text style={styles.sectionTitle}>Ingrediente</Text>
            <Text style={styles.text}>{recipe.ingredients}</Text>

            <Text style={styles.sectionTitle}>Instructiuni</Text>
            <Text style={styles.text}>{recipe.instructions}</Text>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#f9fafb",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 12,
    },
    image: {
        width: "100%",
        height: 220,
        borderRadius: 8,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginTop: 12,
        marginBottom: 8,
    },
    text: {
        fontSize: 14,
        marginBottom: 8,
    },
});
