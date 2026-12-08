import { useRouter } from 'expo-router';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';

export default function WardrobeScreen() {
    const router = useRouter();
    return (
        // The big container
        <ScrollView style={styles.container}>

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>Your Wardrobe</Text>
                <Text style={styles.subtitle}>Your personal clothing collection</Text>
            </View>

            {/* Wardrobe Summary */}
            <View style={styles.summary}>
                <Text style={styles.summaryTitle}>Your Collection</Text>
                <Text style={styles.summaryCount}>0 items</Text>
            </View>

            {/* Empty state */}
            <View style={styles.emptyState}>
                <Text style={styles.emptyTitle}>Your wardrobe is empty</Text>

                <Text style={styles.emptyDescription}>
                Start building your digital wardrobe by adding your
                first clothing item.
                </Text>

                <Pressable 
                    style={styles.button}
                    onPress={() => {
                        console.log('Add Clothing pressed');
                        router.push('/add-clothing');
                    }}
                >
                    <Text style={styles.buttonText}>+ Add Clothing</Text>
                </Pressable>
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
        paddingHorizontal: 20,
    },
    header: {
        paddingTop: 60,
        paddingBottom: 25,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.light.text,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.light.primary,
        marginTop: 5,
    },
    summary: {
        backgroundColor: Colors.light.secondary,
        padding: 20,
        borderRadius: 15,
        marginBottom: 25,
    },
    summaryTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
    },
    summaryCount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.light.text,
        marginTop: 8,
    },
    emptyState: {
        alignItems: 'center',
        padding: 30,
        backgroundColor: Colors.light.secondary,
        borderRadius: 15,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.light.text,
        textAlign: 'center',
    },
    emptyDescription: {
        fontSize: 14,
        color: Colors.light.text,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 20,
        lineHeight: 21,
    },
    button: {
        backgroundColor: Colors.light.primary,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
    },
    buttonText: {
        color: Colors.light.background,
        fontWeight: '600',
    },
});