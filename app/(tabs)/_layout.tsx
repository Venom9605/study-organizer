import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import {Colors} from '../../constants/Colors';

const TabsLayout = () => {
    // noinspection TypeScriptValidateTypes
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: '#999',
            }}
        >
            <Tabs.Screen
                name="subjects"
                options={{
                    title: 'Subjects',
                    headerStyle: { backgroundColor: Colors.primary },
                    headerTintColor: 'white',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="book-outline" color={color} size={size} />
                    ),
                }}
            />

            <Tabs.Screen
                name="sessions"
                options={{
                    title: 'Study Sessions',
                    headerStyle: { backgroundColor: Colors.primary },
                    headerTintColor: 'white',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons name="time-outline" color={color} size={size} />
                    ),
                }}
            />
        </Tabs>
    );
};

export default TabsLayout;
