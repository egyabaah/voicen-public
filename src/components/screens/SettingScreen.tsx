import { Linking, Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "../ui/colors";
import SettingListItem from "../list-items/SettingListItem";
import { FontStyles } from "../ui/styles/styles";
import { Margins } from "../ui/styles/styles";
import SettingsGroupView from "../views/SettingsGroupView";
import SingleItemCard from "../cards/SingleItemCard";
import { ScrollView } from "react-native-gesture-handler";
import Share, { ShareOptions } from 'react-native-share';
import { settings_contact_us, settings_daily_tts_usage, settings_delete_account, settings_group_about_title, settings_group_account_title, settings_group_build_title, settings_group_preferences_title, settings_language, settings_log_out, settings_privacy_policy, settings_rate, settings_restore_purchase, settings_share, settings_upgrade_to_premium } from "../others/strings";

export default function SettingScreen() : React.JSX.Element {
    const url = 'https://apps.apple.com/us/app/ug-partner/id6448349079';
    const title = 'Past Questions App';
    const message = 'Hello friend, kindly access all your UG past questions and also calculate your FGPA from this newly updated app.\n\nIOS:\nhttps://apps.apple.com/us/app/ug-partner/id6448349079\n\nAndroid:\nhttps://play.google.com/store/apps/details?id=com.uggradespartner\n';
    // const icon = 'data:<data_type>/<file_extension>;base64,<base64_data>';
    const shareOptions : ShareOptions = Platform.select({
      ios: {
        activityItemSources: [
          {
            // For sharing text.
            placeholderItem: { type: 'text', content: message },
            item: {
              default: { type: 'text', content: message },
              message: null, // Specify no text to share via Messages app.
            },
            subject:{
              default: title
            },
            linkMetadata: {
              // For showing app icon on share preview.
              title: message,
            },
          },
        ],
      },
      default: {
        title,
        subject: title,
        message: `${message} ${url}`,
      },
    });
    async function handleShare(){
        try {
            await Share.open(shareOptions);
            console.log("HERE")
            
        } catch (error) {
            console.log(error)
        }
    }
    async function handleRate(){
        try {
            const androidPackageName = 'com.uggradespartner';
            const itunesItemId = 982107779;

            const url = Platform.select({
                android: `market://details?id=${androidPackageName}&showAllReviews=true`,
                ios: `itms-apps://itunes.apple.com/app/viewContentsUserReviews/id${itunesItemId}?action=write-review`,
                default: ""
            })
            // Open the Store directly
            if (url){
                await Linking.openURL(url);
            }

            
        } catch (error) {
            console.log(error)
        }
    }
    return (
        // <SafeAreaView style={styles.scrollView}>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollViewContentContainer}>
                <SingleItemCard 
                    title="user6@example.com" 
                    iconName="account-circle" 
                    position={0}
                    subtitle={settings_upgrade_to_premium}
                    noImageBackground={true}  
                />
                <SettingsGroupView 
                    title={settings_group_preferences_title}
                >
                    <SettingListItem 
                        name={settings_daily_tts_usage}
                        iconName="volume-high"
                    />
                    <SettingListItem 
                        name={settings_language} 
                        dropDownLabel={"English Language"}
                        iconName="language"
                        iconType="MaterialIcons"
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={settings_group_about_title} 
                >
                    <SettingListItem 
                        name={settings_share}
                        iconName="share-variant-outline"
                        onPress={handleShare}
                    />
                    <SettingListItem 
                        name={settings_privacy_policy}
                        iconName="eye-outline"
                    />
                    <SettingListItem 
                        name={settings_rate}
                        iconName="star-outline"
                        onPress={handleRate}
                    />
                    <SettingListItem 
                        name={settings_contact_us}
                        iconName="email-outline"
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={settings_group_account_title}
                >
                    <SettingListItem 
                        name={settings_restore_purchase}
                        iconName="restore"
                    />
                    <SettingListItem 
                        name={settings_log_out}
                        iconName="logout-variant"
                        color={"red"}
                    />
                    <SettingListItem 
                        name={settings_delete_account}
                        iconName="trash-can-outline"
                        color={"red"}
                    />
                </SettingsGroupView>
                <SettingsGroupView 
                    title={settings_group_build_title}
                >
                    <SettingListItem 
                        name={"0.0.000.1(0.01)"}
                        iconName="information-outline"
                    />
                </SettingsGroupView>
            </ScrollView>

        // </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.light.primaryBackground,
        flex: 1
    },
    mainView: {
        flex: 1
    },
    scrollViewContentContainer: {
        paddingBottom: 100,
        paddingTop: 10
    },
    titleView: {
        marginVertical: Margins.l,
    },
    title: {
        marginLeft: Margins.xl,
        fontFamily: FontStyles.title.fontName,
        fontSize: 15,
        color: Colors.light.subtitleText
    },
})