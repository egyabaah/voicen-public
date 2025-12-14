import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import HomeScreen2 from '../screens/home2';s
import HomeScreen from '../screens/HomeScreen';
import MaterialIcon from '../icons/DefMaterialIcon';
import MaterialCommunityIcon from '../icons/DefMaterialCommunityIcon';
import MainHeader from '../headers/MainHeader';
import { TColorObject } from '../ui/colors';
import { StyleSheet, Text, View } from 'react-native';
// import TextScreen from '../screens/TextScreen';
import AddScreen from '../screens/AddScreen';
import LibraryScreen from '../screens/LibraryScreen';
import { TRootBottomTabParamList, TTabIconProps, TTabLabelProps } from '../../types/props';
import NotesScreen from '../screens/NotesScreen';
import { add_screen_title, library_screen_title, notes_screen_title } from '../others/strings';
import { Margins } from '../ui/styles/styles';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';



const Tab = createBottomTabNavigator<TRootBottomTabParamList>();


function TabBarIcon (props: TTabIconProps){
    const { colors } = useTheme();
    return (
        <View style={styles.iconView}>
            <MaterialCommunityIcon 
                name={props.focused ? props.activeName : props.inactiveName || props.activeName} 
                iconColor={props.focused? colors.primaryColor : colors.inactiveTabLabel}
                style={props.focused? styles.iconFocused : null}
                size={24}
            />
        </View>
    )
}

const TabBarLabel = (props: TTabLabelProps) => {
    const { colors } = useTheme();
    return (
        <Text style={{
            // fontWeight: props.focused? "bold" : "normal",
            fontFamily: props.focused ?  "Poppins-SemiBold" : "Poppins-Regular",
            // fontFamily: "Poppins-SemiBold",
            fontSize: props.focused ? 13 : 14,
            color: props.focused ? colors.activeTabLabel : colors.inactiveTabLabel,
            marginBottom: Margins.zero,
            padding: 0
            // color: props.focused ? "#111111" : "#8E8E8F"
        }}>
            {props.label}
        </Text>
        // 8E8E8F
    )
}

export default function MainBottomTab(): React.JSX.Element {
    
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: Colors.general.black.toString(),
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarStyle: styles.tabBar,
                
                // tabBarLabel: (props) => (TabBarLabel({...props}))
            }}
        >
            <Tab.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"home-variant"} inactiveName={"home-variant-outline"}/>
                    },
                    header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={true}/>},
                    headerStyle: {
                        // height: 56,
                    },
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Home"}))
                }} 
            />
            <Tab.Screen 
                name="Add" 
                component={AddScreen} 
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"plus-circle"} inactiveName={"plus-circle-outline"}/>
                    },
                    header: (props)=>{return <MainHeader {...props} title={add_screen_title}/>},
                    headerStyle: {
                        // height: 56,
                    },
                    tabBarLabelStyle: styles.tabBarLabel,
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Add"}))
                    // tabBarLabel: (props) =>()
                }}
            />
            {/* <Tab.Screen 
                name="Text" 
                component={TextScreen}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"text-box"} inactiveName={"text-box-outline"}/>
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="text-box-outline" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Text"}))
                }} 
            /> */}
            {/* <Tab.Screen 
                name="Text" 
                component={PDFViewerScreen}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"text-box"} inactiveName={"text-box-outline"}/>
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="text-box-outline" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Text"}))
                }} 
            /> */}
            
            <Tab.Screen 
                name="Library" 
                component={LibraryScreen}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"bookshelf"} inactiveName={"bookshelf"}/>
                    },
                    header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={false} shouldShowSearchIcon={true} title={library_screen_title}/>},
                    headerStyle: {
                        // height: 56,
                    },
                    // tabBarIcon: (props) => {return <MaterialCommunityIcon name="bookshelf" iconColor={"black"}/>},
                    tabBarLabel: (props) => (TabBarLabel({...props, label: "Library"}))
                }} 
            />
            <Tab.Screen 
                name="Notes" 
                component={NotesScreen}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <TabBarIcon focused={focused} activeName={"notebook"} inactiveName={"notebook-outline"}/>
                    },
                    header: (props)=>{return <MainHeader {...props} shouldShowSearchMenu={false} shouldShowSearchIcon={false} title={notes_screen_title}/>},
                    headerStyle: {
                        // height: 56,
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
    iconView: {
        height: 24, 
        justifyContent: "center",
        borderRadius: 50,
        overflow: "hidden"
        
        // padding: 0 
    },
    iconFocused: {
        backgroundColor: Colors.light.activeTabIconBackground,
        paddingHorizontal: 17,
        // paddingVertical: 1,
        borderRadius: 50,
        flex:1,
        // marginTop: 1,
        justifyContent: "center",
        marginBottom: "auto",
        // marginTop: "auto",

    },
    tabBarLabel: {
        fontSize: 12
    },
    tabBar: {
        height: 56,
        // marginTop: 50,
    },
})