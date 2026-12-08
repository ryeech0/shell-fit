import { useRouter } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

export default function AddClothingScreen() {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Pressable onPress={() => router.back()}>
                <Text style={styles.backButton}>← Back</Text>
            </Pressable>

            <Text style={styles.title}>Add Clothing</Text>
            <Text style={styles.subtitle}>
                Add a new item to your wardrobe.
            </Text>

            <View style={styles.uploadBox}>
                <Text style={styles.placeholderIcon}>📷</Text>
                <Text style={styles.placeholderTitle}>
                    Upload a clothing photo
                </Text>
                <Text style={styles.description}>
                    Choose a photo from your device.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
        padding: 20,
        paddingTop: 60,
    },
    backButton: {
        color: Colors.light.primary,
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 30,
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
        marginBottom: 30,
    },
    uploadBox: {
        backgroundColor: Colors.light.secondary,
        padding: 35,
        borderRadius: 15,
        alignItems: 'center',
    },
    placeholderIcon: {
        fontSize: 40,
        marginBottom: 12,
    },
    placeholderTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
    },
    description: {
        fontSize: 13,
        color: Colors.light.text,
        marginTop: 8,
    },
});