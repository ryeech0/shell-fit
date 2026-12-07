import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

type SectionCardProps = {
    title: string,
    description: string,
    buttonLabel: string,
    imageUrl: string,
    onPress: () => void;
};

export function SectionCard({
    title,
    description,
    buttonLabel,
    imageUrl,
    onPress
}: SectionCardProps) {
    return (
        <View style={styles.card}>
            {/* Image */}
            <Image
                source={{ uri: imageUrl }}
                style={styles.image}
            />
            {/* Title */}
            <Text style={styles.title}>{title}</Text>
            {/* Desc */}
            <Text style={styles.description}>{description}</Text>
            {/* Button */}
            <Pressable 
                style={styles.button}
                onPress={onPress}
            >
                <Text style={styles.buttonText}>{buttonLabel}</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.light.secondary,
        padding: 15,
        borderRadius: 15,
        marginBottom: 20,
    },
    image: {
        width: '100%',
        height: 150,
        borderRadius: 10,
        marginBottom: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        color: Colors.light.text,
    },
    description: {
        fontSize: 14,
        color: Colors.light.text,
        marginTop: 8,
        marginBottom: 15,
    },
    button: {
        backgroundColor: Colors.light.primary,
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: Colors.light.background,
        fontWeight: '600',
    },
});