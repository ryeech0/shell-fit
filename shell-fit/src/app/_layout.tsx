import { Tabs } from 'expo-router';
import { Colors } from '@/constants/theme';

export default function RootLayout() {
	return (
	<Tabs
		screenOptions={{
			headerShown: false,

			tabBarActiveTintColor: Colors.light.text,
			tabBarInactiveTintColor: '#7ca982',

			tabBarStyle: {
				backgroundColor: Colors.light.background,
				borderTopColor: Colors.light.secondary,
				height: 65,
				paddingTop: 8,
				paddingBottom: 8,
			},

			tabBarLabelStyle: {
				fontSize: 12,
				fontWeight: '600',
			},
		}}
	>
		<Tabs.Screen
			name="index"
			options={{
				title: 'Home',
			}}
		/>

		<Tabs.Screen
			name="wardrobe"
			options={{
				title: 'Wardrobe',
			}}
		/>

		<Tabs.Screen
			name="create"
			options={{
				title: 'Create',
			}}
		/>
	</Tabs>
	);
}