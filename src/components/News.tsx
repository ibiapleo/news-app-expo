import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { NewsData } from '../utils/handle-api';

interface NewsProps {
  news: NewsData;
  onPress: (news: NewsData) => void;
}

export default function News({ news, onPress }: NewsProps) {
  const [imageError, setImageError] = useState<boolean>(false);
  const shouldShowImage = !!news.image && !imageError;

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(news)} activeOpacity={0.7}>
      {shouldShowImage ? (
        <Image
          style={styles.image}
          source={{ uri: news.image as string }}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={styles.imageFallback}>
          <Text style={styles.imageFallbackText}>Sem imagem</Text>
        </View>
      )}
      
      <View style={styles.content}>
        <Text style={styles.title}>{news.title}</Text>
        <Text style={styles.date}>{news.published}</Text>
        {news.summary ? (
          <Text style={styles.summary} numberOfLines={2}>
            {news.summary}
          </Text>
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },
  imageFallback: {
    width: '100%',
    height: 180,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageFallbackText: {
    color: '#555',
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  summary: {
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
  },
});
