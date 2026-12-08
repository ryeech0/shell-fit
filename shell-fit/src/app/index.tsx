import * as Device from 'expo-device';
import { useRouter } from 'expo-router';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { SectionCard } from '@/components/section-card';
import { Colors } from '@/constants/theme';


export default function HomeScreen() {
	const router = useRouter();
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
			<SectionCard
				title="Your Wardrobe"
				description="Manage and browse your clothing collection."
				buttonLabel="View Wardrobe"
				imageUrl="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800"
				onPress={() => {
					console.log("Opening wardrobe...");
					router.push('/wardrobe');
				}}
			/>

			{/* Outfit Creation section */}
			<SectionCard
				title="Create an Outfit"
				description="Experiment with different combinations."
				buttonLabel="Start Creating"
				imageUrl="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800"
				onPress={() => console.log("Redirecting to outfit generator...")}
			/>

			{/* Recently Saved section */}
			<SectionCard
				title="Recently Saved"
				description="Revisit your favourite outfit combinations."
				buttonLabel="View Saved Outfits"
				imageUrl="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800"
				onPress={() => console.log("Checking saved outfits...")}
			/>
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
	welcome: {
		marginBottom: 30,
	},
	heading: {
		fontSize: 20,
		fontWeight: '600',
		color: Colors.light.text,
	}
});
