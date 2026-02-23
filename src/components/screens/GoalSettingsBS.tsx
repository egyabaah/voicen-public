import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { TrueSheet } from '@lodev09/react-native-true-sheet';
import { useDispatch, useSelector } from 'react-redux';
import TrueBottomSheetView from '../views/TrueBottomSheetView';
import { TBaseTrueBottomSheetProps } from '@/src/types/props';
import { useThemedStyles } from '@/src/hooks/useThemedStyles';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '../ui/colors';
import { FontStyles, Margins } from '../ui/styles/styles';
import { useGeneralStyles } from '../ui/styles/generalStyles';
import { ReadingGoalService, GoalType } from '@/src/services/engagement/ReadingGoalService';
import { setGoalPreference, loadEngagementState } from '@/src/state/redux/engagement/engagementSlice';
import { selectDailyGoal } from '@/src/state/redux/engagement/engagementSlice';
import type { AppDispatch } from '@/src/state/redux/store';

const TIME_PRESETS = [
    { label: '5 min', seconds: 300 },
    { label: '10 min', seconds: 600 },
    { label: '15 min', seconds: 900 },
    { label: '30 min', seconds: 1800 },
    { label: '1 hour', seconds: 3600 },
];

const SENTENCE_PRESETS = [
    { label: '10', count: 10 },
    { label: '25', count: 25 },
    { label: '50', count: 50 },
    { label: '100', count: 100 },
];

/**
 * Bottom sheet that lets the user switch between goal types (time / sentences)
 * and pick a preset or enter a custom target.
 */
export default function GoalSettingsBS({ sheetRef }: TBaseTrueBottomSheetProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const dispatch = useDispatch<AppDispatch>();
    const currentGoal = useSelector(selectDailyGoal);

    const [selectedType, setSelectedType] = useState<GoalType>(currentGoal.type);
    const [selectedTarget, setSelectedTarget] = useState<number>(currentGoal.target);
    const [customInput, setCustomInput] = useState('');
    const [showCustom, setShowCustom] = useState(false);

    function handleTypeChange(type: GoalType) {
        setSelectedType(type);
        setShowCustom(false);
        if (type === 'time') {
            setSelectedTarget(TIME_PRESETS[1].seconds); // default 10 min
        } else {
            setSelectedTarget(SENTENCE_PRESETS[1].count); // default 25
        }
    }

    function handlePresetSelect(value: number) {
        setSelectedTarget(value);
        setShowCustom(false);
        setCustomInput('');
    }

    function handleCustomSubmit() {
        const parsed = parseInt(customInput, 10);
        if (!isNaN(parsed) && parsed > 0) {
            setSelectedTarget(parsed);
            setShowCustom(false);
        }
    }

    function handleSave() {
        ReadingGoalService.setGoal(selectedType, selectedTarget);
        dispatch(setGoalPreference({ type: selectedType, target: selectedTarget }));
        dispatch(loadEngagementState());
        sheetRef.current?.dismiss();
    }

    const presets = selectedType === 'time' ? TIME_PRESETS : SENTENCE_PRESETS;
    const presetValues = selectedType === 'time'
        ? TIME_PRESETS.map(p => ({ label: p.label, value: p.seconds }))
        : SENTENCE_PRESETS.map(p => ({ label: p.label, value: p.count }));

    return (
        <TrueBottomSheetView sheetRef={sheetRef} snapPoints={[480]}>
            <View style={styles.container}>
                <Text style={[GeneralStyles.titleText, styles.title]}>Daily Reading Goal</Text>
                <Text style={styles.subtitle}>Set how much you want to read each day.</Text>

                {/* Type toggle */}
                <View style={styles.typeToggle}>
                    <Pressable
                        style={[styles.toggleOption, selectedType === 'time' && styles.toggleActive]}
                        onPress={() => handleTypeChange('time')}
                    >
                        <Text style={[styles.toggleText, selectedType === 'time' && styles.toggleTextActive]}>
                            ⏱ Time
                        </Text>
                    </Pressable>
                    <Pressable
                        style={[styles.toggleOption, selectedType === 'sentences' && styles.toggleActive]}
                        onPress={() => handleTypeChange('sentences')}
                    >
                        <Text style={[styles.toggleText, selectedType === 'sentences' && styles.toggleTextActive]}>
                            📝 Sentences
                        </Text>
                    </Pressable>
                </View>

                {/* Presets */}
                <Text style={styles.sectionLabel}>PRESETS</Text>
                <View style={styles.presetsGrid}>
                    {presetValues.map(preset => (
                        <Pressable
                            key={preset.value}
                            style={[
                                styles.presetChip,
                                selectedTarget === preset.value && !showCustom && styles.presetChipActive,
                            ]}
                            onPress={() => handlePresetSelect(preset.value)}
                        >
                            <Text style={[
                                styles.presetText,
                                selectedTarget === preset.value && !showCustom && styles.presetTextActive,
                            ]}>
                                {preset.label}
                            </Text>
                        </Pressable>
                    ))}
                    <Pressable
                        style={[styles.presetChip, showCustom && styles.presetChipActive]}
                        onPress={() => setShowCustom(true)}
                    >
                        <Text style={[styles.presetText, showCustom && styles.presetTextActive]}>Custom</Text>
                    </Pressable>
                </View>

                {/* Custom input */}
                {showCustom && (
                    <View style={styles.customRow}>
                        <TextInput
                            style={styles.customInput}
                            keyboardType="number-pad"
                            placeholder={selectedType === 'time' ? 'Seconds (e.g. 1200)' : 'Sentences (e.g. 40)'}
                            placeholderTextColor={colors.secondaryText as string}
                            value={customInput}
                            onChangeText={setCustomInput}
                            onSubmitEditing={handleCustomSubmit}
                            returnKeyType="done"
                            autoFocus
                        />
                        <Pressable style={styles.customConfirm} onPress={handleCustomSubmit}>
                            <Text style={styles.customConfirmText}>Set</Text>
                        </Pressable>
                    </View>
                )}

                {/* Current selection summary */}
                <View style={styles.summary}>
                    <Text style={styles.summaryText}>
                        {selectedType === 'time'
                            ? `Goal: ${Math.floor(selectedTarget / 60)} min${selectedTarget % 60 > 0 ? ` ${selectedTarget % 60} sec` : ''} per day`
                            : `Goal: ${selectedTarget} sentences per day`}
                    </Text>
                </View>

                {/* Save button */}
                <Pressable style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveText}>Save Goal</Text>
                </Pressable>
            </View>
        </TrueBottomSheetView>
    );
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        paddingHorizontal: Margins.l,
        paddingTop: Margins.l,
        paddingBottom: 24,
        backgroundColor: colors.primaryBackground,
        flex: 1,
    },
    title: {
        color: colors.titleText,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 13,
        color: colors.secondaryText as string,
        fontFamily: 'Poppins-Regular',
        marginBottom: 20,
    },
    typeToggle: {
        flexDirection: 'row',
        backgroundColor: colors.activeTabIconBackground as string,
        borderRadius: 12,
        padding: 4,
        marginBottom: 20,
    },
    toggleOption: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        alignItems: 'center',
    },
    toggleActive: {
        backgroundColor: colors.cardBackground as string,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },
    toggleText: {
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        color: colors.secondaryText as string,
    },
    toggleTextActive: {
        color: colors.primaryColor as string,
    },
    sectionLabel: {
        fontSize: 11,
        fontFamily: 'Poppins-SemiBold',
        color: colors.secondaryText as string,
        letterSpacing: 0.8,
        marginBottom: 10,
    },
    presetsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    presetChip: {
        paddingVertical: 9,
        paddingHorizontal: 18,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: colors.inactiveBorder as string,
        backgroundColor: colors.cardBackground as string,
    },
    presetChipActive: {
        borderColor: colors.primaryColor as string,
        backgroundColor: colors.primaryColor as string,
    },
    presetText: {
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        color: colors.primaryText as string,
    },
    presetTextActive: {
        color: '#fff',
    },
    customRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    customInput: {
        flex: 1,
        height: 44,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: colors.primaryColor as string,
        paddingHorizontal: 14,
        fontSize: 15,
        color: colors.primaryText as string,
        fontFamily: 'Poppins-Regular',
        backgroundColor: colors.cardBackground as string,
    },
    customConfirm: {
        height: 44,
        paddingHorizontal: 20,
        borderRadius: 10,
        backgroundColor: colors.primaryColor as string,
        justifyContent: 'center',
    },
    customConfirmText: {
        color: '#fff',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 14,
    },
    summary: {
        borderRadius: 10,
        backgroundColor: colors.activeTabIconBackground as string,
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 20,
    },
    summaryText: {
        fontSize: 14,
        fontFamily: 'Poppins-Medium',
        color: colors.primaryColor as string,
        textAlign: 'center',
    },
    saveButton: {
        backgroundColor: colors.primaryColor as string,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
    },
    saveText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
    },
});
