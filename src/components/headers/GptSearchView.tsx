import React, { useState, useEffect } from 'react';
import {
    SafeAreaView,
    View,
    TextInput,
    TouchableOpacity,
    FlatList,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { Margins } from '../ui/styles/styles';

// Type definitions
type SearchResult = {
    id: string;
    title: string;
};

type SearchViewProps = {
    onSelectResult: (result: SearchResult) => void;
};

const fetchSearchResults = (query: string): Promise<SearchResult[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve([
                { id: '1', title: `${query} Result 1` },
                { id: '2', title: `${query} Result 2` },
                { id: '3', title: `${query} Result 3` },
            ]);
        }, 1000); // Simulate network delay
    });
};

const SearchView: React.FC<SearchViewProps> = ({ onSelectResult }) => {
    const [query, setQuery] = useState<string>('');
    const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        if (query.length > 0) {
            setLoading(true);
            fetchSearchResults(query).then(results => {
                setSearchResults(results);
                setLoading(false);
            });
        } else {
            setSearchResults([]);
        }
    }, [query]);

    const handleClear = () => {
        setQuery('');
        setShowSuggestions(false);
        setSearchResults([]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.textInput}
                    placeholder="Search..."
                    value={query}
                    onChangeText={text => {
                        setQuery(text);
                        setShowSuggestions(text.length > 0);
                    }}
                />
                {query.length > 0 && (
                    <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
                        <Text style={styles.clearButtonText}>×</Text>
                    </TouchableOpacity>
                )}
            </View>

            {loading ? (
                <ActivityIndicator style={styles.loader} size="large" color="#008080" />
            ) : (
                <FlatList
                    data={searchResults}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => onSelectResult(item)}
                            style={styles.resultItem}>
                            <Text style={styles.resultText}>{item.title}</Text>
                        </TouchableOpacity>
                    )}
                    style={styles.resultsList}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#F6F5F3',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: '#333333',
    },
    clearButton: {
        marginLeft: Margins.l,
    },
    clearButtonText: {
        fontSize: 18,
        color: '#777777',
    },
    resultsList: {
        marginTop: Margins.l,
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    resultItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    resultText: {
        fontSize: 16,
        color: '#333333',
    },
    loader: {
        marginTop: Margins.xl,
    },
});

export default SearchView;
