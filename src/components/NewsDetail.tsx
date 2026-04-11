import React, { useState } from 'react';
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { NewsData } from '../utils/handle-api';
import { globalStyles } from '../styles/global';

interface NewsDetailProps {
  news: NewsData | null;
  onClose: () => void;
}

export default function NewsDetail({ news, onClose }: NewsDetailProps) {
  const [imageError, setImageError] = useState<boolean>(false);

  if (!news) {
    return null;
  }

  const shouldShowImage = !!news.image && !imageError;

  const handleOpenLink = async () => {
    try {
      const supported = await Linking.canOpenURL(news.link);
      if (supported) {
        await Linking.openURL(news.link);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose} activeOpacity={0.8}>
        <Text style={styles.closeButtonText}>Fechar</Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        {shouldShowImage ? (
          <Image
            source={{ uri: news.image as string }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <View style={styles.imageFallback}>
            <Text style={styles.imageFallbackText}>Sem imagem</Text>
          </View>
        )}

        <Text style={styles.title}>{news.title}</Text>
        <Text style={styles.date}>{news.published}</Text>

        {news.summary ? <Text style={styles.summary}>{news.summary}</Text> : null}

        <TouchableOpacity style={styles.linkButton} onPress={handleOpenLink} activeOpacity={0.8}>
          <Text style={styles.linkButtonText}>Ler notícia completa</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: globalStyles.spacingMd * 3,
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginRight: globalStyles.spacingMd,
    marginBottom: globalStyles.spacingSm,
    paddingHorizontal: 14,
    paddingVertical: globalStyles.spacingSm,
    borderRadius: globalStyles.borderRadius,
    backgroundColor: '#efefef',
  },
  closeButtonText: {
    color: globalStyles.textColor,
    fontWeight: '600',
  },
  content: {
    padding: globalStyles.spacingMd,
    paddingBottom: 28,
  },
  image: {
    width: '100%',
    height: 220,
    borderRadius: globalStyles.borderRadius,
    marginBottom: globalStyles.spacingMd,
  },
  imageFallback: {
    width: '100%',
    height: 220,
    borderRadius: globalStyles.borderRadius,
    marginBottom: globalStyles.spacingMd,
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageFallbackText: {
    color: '#555',
    fontWeight: '600',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: globalStyles.textColor,
    marginBottom: 12,
  },
  date: {
    fontSize: globalStyles.bodyFontSize - 2,
    color: globalStyles.mutedTextColor,
    marginBottom: globalStyles.spacingMd,
  },
  summary: {
    fontSize: globalStyles.bodyFontSize,
    lineHeight: 24,
    color: globalStyles.textColor,
    marginBottom: 20,
  },
  linkButton: {
    alignSelf: 'flex-start',
    backgroundColor: globalStyles.primaryColor,
    borderRadius: globalStyles.borderRadius,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  linkButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
