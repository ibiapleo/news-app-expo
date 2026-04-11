import React, { useState, useEffect } from 'react';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList, SafeAreaView, ActivityIndicator, Platform, StatusBar as RNStatusBar } from 'react-native';
import News from './src/components/News';

import { fetchNewsService, NewsData } from './src/utils/handle-api';
import { globalStyles } from './src/styles/global';

export default function App() {
  const [newsList, setNewsList] = useState<NewsData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const data = await fetchNewsService();
      setNewsList(data);
    } catch (err: any) {
      setError(err.message || "Erro ao obter notícias");
    } finally {
      setLoading(false);
    }
  };

  const headerPaddingTop = Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 0 : 0;

  const renderSeparator = () => <View style={styles.separator} />;

  const renderEmpty = () => {
    if (loading) {
      return null;
    }

    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Nenhuma notícia disponível no momento.</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ExpoStatusBar style="dark" />
      
      <View style={[styles.header, { paddingTop: headerPaddingTop + 16 }] }>
        <Text style={styles.headerTitle}>Últimas notícias</Text>
      </View>

      {!loading && !error ? (
        <Text style={styles.newsCountText}>{newsList.length} notícias encontradas</Text>
      ) : null}

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={globalStyles.primaryColor} />
          <Text style={styles.loadingText}>Carregando notícias...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Erro: {error}</Text>
        </View>
      ) : (
        <FlatList
          data={newsList}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <News
              title={item.title}
              summary={item.summary}
              image={item.image}
              published={item.published}
              link={item.link}
            />
          )}
          ItemSeparatorComponent={renderSeparator}
          ListEmptyComponent={renderEmpty}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: globalStyles.backgroundColor,
  },
  header: {
    padding: globalStyles.spacingMd,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: globalStyles.textColor,
  },
  newsCountText: {
    paddingHorizontal: globalStyles.spacingMd,
    paddingTop: globalStyles.spacingSm,
    color: globalStyles.mutedTextColor,
    fontSize: globalStyles.bodyFontSize,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: globalStyles.spacingSm,
    fontSize: globalStyles.bodyFontSize,
    color: globalStyles.mutedTextColor,
  },
  errorText: {
    color: globalStyles.dangerColor,
    fontSize: globalStyles.bodyFontSize,
    backgroundColor: '#fff',
    borderRadius: globalStyles.borderRadius,
    paddingHorizontal: globalStyles.spacingMd,
    paddingVertical: globalStyles.spacingSm,
  },
  listContent: {
    padding: globalStyles.spacingMd,
    flexGrow: 1,
  },
  separator: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: globalStyles.spacingMd,
  },
  emptyText: {
    textAlign: 'center',
    color: globalStyles.mutedTextColor,
    fontSize: globalStyles.bodyFontSize,
  },
});
