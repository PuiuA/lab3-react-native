
import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    ActivityIndicator,
    StyleSheet,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function RecipeDetailsScreen() {
    const { id } = useLocalSearchParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDetails = async () => {
            try {
                const res = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
                );
                const data = await res.json();
                if (data.meals && data.meals.length > 0) {
                    setRecipe(data.meals[0]);
                }
            } catch (e) {
                console.log("Eroare load details", e);
            } finally {
                setLoading(false);
            }
        };

        loadDetails();
    }, [id]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (!recipe) {
        return (
            <View style={styles.center}>
                <Text>Nu au fost gasite detalii pentru reteta.</Text>
            </View>
        );
    }

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ing = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        if (ing && ing.trim()) {
            ingredients.push(`${ing} - ${measure || ""}`);
        }
    }

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>{recipe.strMeal}</Text>
            <Image source={{ uri: recipe.strMealThumb }} style={styles.image} />

            <Text style={styles.sectionTitle}>Ingrediente</Text>
            {ingredients.map((item, index) => (
                <Text key={index} style={styles.listItem}>
                    • {item}
                </Text>
            ))}

            <Text style={styles.sectionTitle}>Instructiuni</Text>
            <Text style={styles.instructions}>{recipe.strInstructions}</Text>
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
    listItem: {
        fontSize: 14,
        marginBottom: 4,
    },
    instructions: {
        fontSize: 14,
        marginBottom: 16,
    },
});
