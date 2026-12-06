import * as Device from 'expo-device';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useState, useEffect } from 'react';

// import { AnimatedIcon } from '@/components/animated-icon';
// import { HintRow } from '@/components/hint-row';
// import { ThemedText } from '@/components/themed-text';
// import { ThemedView } from '@/components/themed-view';
// import { WebBadge } from '@/components/web-badge';
// import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

export default function HomeScreen() {
	return (
		// The big page container
		<ScrollView style={styles.container}>

			{/* Header section */}
			<View style={styles.header}>
				<View>
					<Text style={styles.title}>Shell Fit</Text>
					<Text style={styles.subtitle}>Your personal wardrobe</Text>
				</View>
			</View>

			{/* Welcome section */}
			<View style={styles.welcome}>
				<Text style={styles.heading}>What's the outfit of the day?</Text>
			</View>

			{/* Your Wardrobe section */}
			<View style={styles.section}>
				{/* Text section */}
				<Text style={styles.heading}>Your Wardrobe</Text>
				<Text style={styles.description}>Manage and browse your clothing collection.</Text>
				{/* View Wardrobe interactable section */}
				<Pressable style={styles.button}>
					<Text style={styles.buttonText}>View Wardrobe</Text>
				</Pressable>
			</View>

			{/* Outfit Creation section */}
			<View style={styles.section}>
				{/* Text section */}
				<Text style={styles.heading}>Create an Outfit</Text>
				<Text style={styles.description}>Experiment with different combinations.</Text>
				{/* Interactable section */}
				<Pressable style={styles.button}>
					<Text style={styles.buttonText}>Start Creating</Text>
				</Pressable>
			</View>

			{/* Recently Saved section */}
			<View style={styles.section}>
				<Text style={styles.heading}>Recently Saved</Text>
				<Text style={styles.description}>Your saved outfits will appear here.</Text>
			</View>
		</ScrollView>
	)
}


const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#f1f7ed',
		paddingHorizontal: 20,
	},
	header: {
		paddingTop: 60,
		paddingBottom: 25,
	},
	title: {
		fontSize: 28,
		fontWeight: 'bold',
		color: '#243e36',
	},
	subtitle: {
		fontSize: 14,
		color: '#7ca982',
		marginTop: 5,
	},
	welcome: {
		marginBottom: 30,
	},
	heading: {
		fontSize: 20,
		fontWeight: '600',
		color: '#243e36',
	},
	section: {
		backgroundColor: '#e0eec6',
		padding: 20,
		borderRadius: 15,
		marginBottom: 20,
	},
	description: {
		fontSize: 14,
		color: '#243e36',
		marginTop: 8,
		marginBottom: 15,
	},
	button: {
		backgroundColor: '#7ca982',
		padding: 12,
		borderRadius: 10,
		alignItems: 'center',
	},
	buttonText: {
		color: '#f1f7ed',
		fontWeight: '600',
	},
});
