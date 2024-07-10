import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen2 from '../screens/home2';
import HomeScreen from '../screens/home';
import MaterialIcon from '../icons/DefMaterialIcon';
import MaterialCommunityIcon from '../icons/DefMaterialCommunityIcon';
import MainHeader from '../headers/MainHeader';
import Colors from '../ui/colors';
import { StyleSheet, Text } from 'react-native';
import { LabelPosition } from '@react-navigation/bottom-tabs/lib/typescript/src/types';
import TextScreen from '../screens/Text';
import AddScreen from '../screens/add';

const Tab = createBottomTabNavigator();
type TTabLabelProps = {
    focused: boolean, 
    color: string, 
    label: string
    position: LabelPosition,
    children: string
    // children: string
}

type TTabIconProps = {
    focused: boolean, 
    activeName: string, 
    inactiveName: string
}

function TabBarIcon (props: TTabIconProps){
    return (
        <MaterialCommunityIcon 
            name={props.focused ? props.activeName : props.inactiveName || props.activeName} 
            iconColor={props.focused? Colors.light.primaryColor : Colors.light.inactiveTabLabel}
            style={props.focused? styles.iconFocused : null}
        />
    )
}

const TabBarLabel = (props: TTabLabelProps) => (
    <Text style={{
        fontWeight: props.focused? "bold" : "normal",
        fontFamily: props.focused ?  "Poppins-SemiBold" : "Poppins-Regular",
        fontSize: props.focused ? 14 : 13,
        color: props.focused ? Colors.light.activeTabLabel : Colors.light.inactiveTabLabel
        // color: props.focused ? "#111111" : "#8E8E8F"
    }}>
        {props.label}
    </Text>
    // 8E8E8F
)

export default function MainBottomTab(): React.JSX.Element {
    
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: Colors.general.black.toString(),
                tabBarLabelStyle: styles.tabBarLabel,
                // tabBarLabel: (props) => (TabBarLabel({...props}))
            }}
        >
            <Tab.Screen 
                name="Add" 
                component={AddScreen} 
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"plus-circle"} inactiveName={"plus-circle-outline"}/>
                    },
                    header: (props)=>{return <MainHeader {...props}/>},
                    headerStyle: {
                        height: 56,
                    },
                    tabBarLabelStyle: styles.tabBarLabel,
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Add"}))
                    // tabBarLabel: (props) =>()
                }}
            />
            <Tab.Screen 
                name="Text" 
                component={TextScreen}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"text-box"} inactiveName={"text-box-outline"}/>
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="text-box-outline" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Text"}))
                }} 
            />
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"home-variant"} inactiveName={"home-variant-outline"}/>
                    },
                    header: (props)=>{return <MainHeader {...props}/>},
                    headerStyle: {
                        height: 56,
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="home-variant-outline" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Home"}))
                }} 
            />
            <Tab.Screen 
                name="Collections" 
                component={HomeScreen2}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"bookshelf"} inactiveName={"bookshelf"}/>
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="bookshelf" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Collections"}))
                }} 
            />
            <Tab.Screen 
                name="Notes" 
                component={HomeScreen2}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"notebook"} inactiveName={"notebook-outline"}/>
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="notebook-outline" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Notes"}))
                }} 
            />
            
            {/* <Tab.Screen 
                name="Account" 
                component={HomeScreen} 
                options={{
                    tabBarIcon: (props) => {return <MaterialCommunityIcon name="account-circle-outline" iconColor={"black"}/>}
                }} 
            /> */}
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    iconFocused: {
        backgroundColor: Colors.light.activeTabIconBackground,
        paddingHorizontal: 17,
        paddingVertical: 1,
        borderRadius: 40,
        marginTop: 2.2,
        marginBottom: "auto"

    },
    tabBarLabel: {
        fontSize: 12
    }
})