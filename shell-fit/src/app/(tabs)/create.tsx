import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { Colors } from '@/constants/theme';

export default function CreateScreen() {
    return (
        <ScrollView style={styles.container}>

            {/* Header section*/}
            <View style={styles.header}>
                <Text style={styles.title}>Create an Outfit</Text>
                <Text style={styles.subtitle}>Bring your outfit ideas to life</Text>
            </View>

            {/* Personal Photo section*/}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Your Photo</Text>

                <View style={styles.uploadBox}>
                    <Text style={styles.placeholderIcon}>👤</Text>
                    <Text style={styles.placeholderTitle}>Upload a photo of you</Text>
                    <Text style={styles.description}>Your photo will be used for a virtual try-on</Text>
                    <Pressable
                        style={styles.button}
                        onPress={() => {
                            Alert.alert("Coming soon!", "Photo upload will be available later.");
                        }}
                    >
                        <Text style={styles.buttonText}>Upload Photo</Text>
                    </Pressable>
                </View>
            </View>

            {/* Clothing section*/}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Choose Your Clothes</Text>
                <View style={styles.uploadBox}>
                    <Text style={styles.placeholderIcon}>👕</Text>

                    <Text style={styles.placeholderTitle}>
                        No clothing selected yet
                    </Text>

                    <Text style={styles.description}>
                        Choose items from your digital wardrobe.
                    </Text>

                    <Pressable
                        style={styles.button}
                        onPress={() => {
                            Alert.alert('Coming Soon', 'Wardrobe selection will be available later.');
                        }}
                    >
                        <Text style={styles.buttonText}>
                            + Choose from Wardrobe
                        </Text>
                    </Pressable>
                </View>
            </View>

            {/* Generate Outfit section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Ready to Try it On?</Text>
                <Pressable
                    style={styles.generateButton}
                    onPress={() => {
                        Alert.alert("Coming soon!", "AI outfit generation will be available soon.");
                    }}
                >
                    <Text style={styles.generateButtonText}>
                        Generate Outfit
                    </Text>
                </Pressable>
            </View>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
        paddingHorizontal: 20,
    },

    header: {
        paddingTop: 60,
        paddingBottom: 30,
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

    section: {
        marginBottom: 30,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.light.text,
        marginBottom: 15,
    },

    uploadBox: {
        backgroundColor: Colors.light.secondary,
        padding: 25,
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
        textAlign: 'center',
    },

    description: {
        fontSize: 13,
        color: Colors.light.text,
        textAlign: 'center',
        marginTop: 8,
        marginBottom: 18,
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

    generateButton: {
        backgroundColor: Colors.light.text,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
    },

    generateButtonText: {
        color: Colors.light.background,
        fontSize: 16,
        fontWeight: '600',
    },
});