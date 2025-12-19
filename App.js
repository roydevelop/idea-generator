import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import RNPickerSelect from 'react-native-picker-select';

// 言葉のデータベース
const wordsDatabase = {
  nouns: [
    'アプリ', 'サービス', 'プラットフォーム', 'ツール', 'システム',
    'ゲーム', 'コミュニティ', 'マーケット', 'プラットフォーム', 'ソリューション',
    'プロダクト', 'プラグイン', '拡張機能', 'ライブラリ', 'フレームワーク',
    'AI', 'ロボット', 'ドローン', 'センサー', 'デバイス',
    'アバター', 'キャラクター', 'ストーリー', '世界', '宇宙',
    '音楽', '映像', '画像', 'アート', 'デザイン',
    '教育', '学習', 'トレーニング', 'コース', 'チュートリアル',
    '健康', 'フィットネス', '栄養', 'メンタルヘルス', 'ウェルネス',
    '旅行', '観光', '地図', 'ナビゲーション', 'ガイド',
    '料理', 'レシピ', 'レストラン', 'フード', 'グルメ',
    'ファッション', 'スタイル', 'コーディネート', 'ブランド', 'トレンド',
    'ペット', '動物', '植物', '自然', '環境',
    'スポーツ', 'エクササイズ', 'トレーニング', '競技', '大会',
    '読書', '本', '小説', 'マンガ', '雑誌',
    '映画', 'ドラマ', 'アニメ', 'エンタメ', 'コンテンツ'
  ],
  verbs: [
    '作る', '開発する', '設計する', '構築する', '実装する',
    '改善する', '最適化する', '自動化する', '効率化する', '簡素化する',
    '共有する', '配信する', '配布する', '提供する', '販売する',
    '学習する', '教育する', '指導する', 'トレーニングする', '練習する',
    '分析する', '調査する', '研究する', '探索する', '発見する',
    '接続する', '連携する', '統合する', '統合する', '連動する',
    '管理する', '運営する', '運用する', '保守する', 'メンテナンスする',
    '記録する', '保存する', '蓄積する', '整理する', '分類する',
    '表示する', '可視化する', '表現する', '演出する', '演出する',
    'コミュニケーションする', '交流する', '対話する', '会話する', '議論する',
    'エンターテイメントする', '楽しむ', '娯楽する', '遊ぶ', 'リラックスする',
    '健康管理する', '運動する', '食事する', '睡眠する', '休息する',
    '旅行する', '探索する', '冒険する', '体験する', '発見する',
    '料理する', '食べる', '味わう', '楽しむ', '満足する',
    'ファッションする', '着る', 'コーディネートする', 'スタイリングする', '表現する'
  ],
  adjectives: [
    'スマートな', 'インテリジェントな', '自動的な', '効率的な', '高速な',
    'シンプルな', '使いやすい', '直感的な', '分かりやすい', '親しみやすい',
    '美しい', '洗練された', 'エレガントな', 'モダンな', 'スタイリッシュな',
    '革新的な', '創造的な', '独創的な', 'ユニークな', 'オリジナルな',
    '安全な', '信頼できる', '確実な', '安定した', '堅牢な',
    '楽しい', '面白い', 'エキサイティングな', '刺激的な', '魅力的な',
    '便利な', '実用的な', '役立つ', '有用な', '価値のある',
    '社会的な', 'コミュニティベースの', '協力的な', '協調的な', '共有的な',
    '教育的な', '学習支援の', '成長支援の', '発展的な', '向上支援の',
    '健康的な', 'ウェルネスな', 'フィットネスな', 'アクティブな', 'エネルギッシュな',
    'グローバルな', '国際的な', '多様な', '包括的な', 'オープンな',
    '持続可能な', 'エコな', '環境に優しい', 'グリーンな', 'サステナブルな',
    'パーソナライズされた', 'カスタマイズ可能な', '柔軟な', '適応的な', '個別対応の',
    'リアルタイムな', '即座の', '迅速な', 'スピーディな', '瞬時の',
    'インタラクティブな', '双方向の', '対話的な', '参加型の', '協働的な'
  ],
  concepts: [
    'マッチング', 'レコメンデーション', 'パーソナライゼーション', 'カスタマイゼーション', '最適化',
    '自動化', '効率化', '簡素化', '標準化', '統一化',
    '可視化', '分析', '予測', '予測', '洞察',
    'コラボレーション', 'コミュニケーション', 'ネットワーキング', 'ソーシャル', 'コミュニティ',
    'ゲーミフィケーション', 'エンゲージメント', 'モチベーション', '報酬', '達成感',
    '学習', '教育', 'トレーニング', 'スキルアップ', '成長',
    '健康管理', 'ウェルネス', 'フィットネス', 'ライフスタイル', 'バランス',
    'エンターテイメント', '娯楽', 'リラクゼーション', 'ストレス解消', '楽しみ',
    '発見', '探索', '冒険', '体験', '体験',
    '創造', '表現', 'アート', 'デザイン', 'イノベーション',
    '効率', '生産性', '時間管理', 'タスク管理', '組織化',
    'セキュリティ', 'プライバシー', '保護', '安全', '信頼',
    'アクセシビリティ', '包括性', '多様性', '公平性', '平等',
    '持続可能性', '環境', 'エコ', 'グリーン', 'サステナビリティ',
    'リアルタイム', '同期', '即時', '瞬時', '即座'
  ]
};

// 組み合わせパターン
const combinationPatterns = {
  simple: [
    { template: '{adjective} {noun}', description: '{adjective}な{noun}を作るサービス' },
    { template: '{noun}を{verb}', description: '{noun}を{verb}ためのプラットフォーム' }
  ],
  medium: [
    { template: '{adjective} {noun}で{verb}', description: '{adjective}な{noun}を使って{verb}ためのサービス' },
    { template: '{noun}の{concept}を{verb}', description: '{noun}の{concept}を{verb}ためのツール' },
    { template: '{adjective} {concept}の{noun}', description: '{adjective}な{concept}を提供する{noun}' }
  ],
  complex: [
    { template: '{adjective} {noun}で{concept}を{verb}', description: '{adjective}な{noun}を使って{concept}を{verb}ためのプラットフォーム' },
    { template: '{noun}の{concept}を{adjective}に{verb}', description: '{noun}の{concept}を{adjective}に{verb}ためのサービス' },
    { template: '{adjective} {concept}の{noun}を{verb}', description: '{adjective}な{concept}を提供する{noun}を{verb}ためのツール' }
  ]
};

export default function App() {
  const [combinationType, setCombinationType] = useState('medium');
  const [includeDescription, setIncludeDescription] = useState(true);
  const [currentResult, setCurrentResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [fadeAnim] = useState(new Animated.Value(1));

  // 履歴を読み込む
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const storedHistory = await AsyncStorage.getItem('ideaHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('履歴の読み込みエラー:', error);
    }
  };

  // ランダムに要素を取得
  const getRandomElement = (array) => {
    return array[Math.floor(Math.random() * array.length)];
  };

  // アイデアを生成
  const generateIdea = () => {
    const patterns = combinationPatterns[combinationType];
    const pattern = getRandomElement(patterns);
    
    let idea = pattern.template;
    let description = pattern.description;
    const usedWords = [];
    
    const selectedWords = {
      noun: getRandomElement(wordsDatabase.nouns),
      verb: getRandomElement(wordsDatabase.verbs),
      adjective: getRandomElement(wordsDatabase.adjectives),
      concept: getRandomElement(wordsDatabase.concepts)
    };
    
    Object.keys(selectedWords).forEach(key => {
      const regex = new RegExp(`\\{${key}\\}`, 'g');
      idea = idea.replace(regex, selectedWords[key]);
      description = description.replace(regex, selectedWords[key]);
    });
    
    Object.values(selectedWords).forEach(word => {
      if (idea.includes(word) || description.includes(word)) {
        usedWords.push(word);
      }
    });
    
    return {
      idea,
      description,
      words: usedWords,
      pattern: combinationType,
      timestamp: new Date().toISOString()
    };
  };

  // アイデアを生成して表示
  const handleGenerate = () => {
    const result = generateIdea();
    
    // アニメーション
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
    
    setCurrentResult(result);
    addToHistory(result);
  };

  // 履歴に追加
  const addToHistory = async (result) => {
    try {
      const newHistory = [result, ...history].slice(0, 20);
      setHistory(newHistory);
      await AsyncStorage.setItem('ideaHistory', JSON.stringify(newHistory));
    } catch (error) {
      console.error('履歴の保存エラー:', error);
    }
  };

  // 履歴をクリア
  const clearHistory = () => {
    Alert.alert(
      '履歴をクリア',
      '履歴をすべて削除しますか？',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '削除',
          style: 'destructive',
          onPress: async () => {
            try {
              setHistory([]);
              await AsyncStorage.removeItem('ideaHistory');
            } catch (error) {
              console.error('履歴の削除エラー:', error);
            }
          },
        },
      ]
    );
  };

  // 履歴アイテムを選択
  const selectHistoryItem = (item) => {
    setCurrentResult(item);
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0.5,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ヘッダー */}
        <View style={styles.header}>
          <Text style={styles.title}>💡 アイデアジェネレーター</Text>
          <Text style={styles.subtitle}>
            言葉をランダムに組み合わせて、新しいアイデアを生み出そう
          </Text>
        </View>

        {/* メインコンテンツ */}
        <View style={styles.mainContent}>
          {/* 設定パネル */}
          <View style={styles.settingsPanel}>
            <Text style={styles.settingsTitle}>設定</Text>
            
            <View style={styles.settingGroup}>
              <Text style={styles.settingLabel}>組み合わせパターン:</Text>
              <View style={styles.pickerContainer}>
                <RNPickerSelect
                  onValueChange={(value) => setCombinationType(value)}
                  items={[
                    { label: 'シンプル（2語）', value: 'simple' },
                    { label: 'ミディアム（3語）', value: 'medium' },
                    { label: '複雑（4語）', value: 'complex' },
                  ]}
                  value={combinationType}
                  style={pickerSelectStyles}
                />
              </View>
            </View>

            <View style={styles.settingGroup}>
              <TouchableOpacity
                style={styles.checkboxContainer}
                onPress={() => setIncludeDescription(!includeDescription)}
              >
                <View style={[styles.checkbox, includeDescription && styles.checkboxChecked]}>
                  {includeDescription && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxLabel}>説明文を表示</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* 生成ボタン */}
          <TouchableOpacity style={styles.generateButton} onPress={handleGenerate}>
            <Text style={styles.btnIcon}>✨</Text>
            <Text style={styles.generateButtonText}>新しいアイデアを生成</Text>
          </TouchableOpacity>

          {/* 結果表示 */}
          <Animated.View style={[styles.resultCard, { opacity: fadeAnim }]}>
            <Text style={styles.resultLabel}>生成されたアイデア</Text>
            <View style={styles.resultContent}>
              <Text style={styles.ideaTitle}>
                {currentResult ? currentResult.idea : 'ボタンをクリックしてアイデアを生成'}
              </Text>
              {includeDescription && currentResult && currentResult.description && (
                <Text style={styles.ideaDescription}>{currentResult.description}</Text>
              )}
            </View>
            {currentResult && currentResult.words && (
              <View style={styles.resultWords}>
                {currentResult.words.map((word, index) => (
                  <View key={index} style={styles.wordTag}>
                    <Text style={styles.wordTagText}>{word}</Text>
                  </View>
                ))}
              </View>
            )}
          </Animated.View>

          {/* 履歴セクション */}
          <View style={styles.historySection}>
            <Text style={styles.historyTitle}>生成履歴</Text>
            <ScrollView
              style={styles.historyList}
              nestedScrollEnabled={true}
              showsVerticalScrollIndicator={true}
            >
              {history.length === 0 ? (
                <Text style={styles.noHistory}>まだ履歴がありません</Text>
              ) : (
                history.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.historyItem}
                    onPress={() => selectHistoryItem(item)}
                  >
                    <Text style={styles.historyItemTitle}>{item.idea}</Text>
                    {includeDescription && item.description && (
                      <Text style={styles.historyItemDescription}>{item.description}</Text>
                    )}
                    <View style={styles.historyItemWords}>
                      {item.words.map((word, wordIndex) => (
                        <View key={wordIndex} style={styles.historyWordTag}>
                          <Text style={styles.historyWordTagText}>{word}</Text>
                        </View>
                      ))}
                    </View>
                  </TouchableOpacity>
                ))
              )}
            </ScrollView>
            <TouchableOpacity style={styles.clearButton} onPress={clearHistory}>
              <Text style={styles.clearButtonText}>履歴をクリア</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* フッター */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} アイデアジェネレーター
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    color: '#1e293b',
    backgroundColor: '#ffffff',
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    color: '#1e293b',
    backgroundColor: '#ffffff',
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffff',
    opacity: 0.95,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  mainContent: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  settingsPanel: {
    backgroundColor: '#f8fafc',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 20,
  },
  settingsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  settingGroup: {
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e293b',
    marginBottom: 8,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    backgroundColor: '#ffffff',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#6366f1',
    borderRadius: 4,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  checkboxChecked: {
    backgroundColor: '#6366f1',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#1e293b',
  },
  generateButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  btnIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  generateButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
  },
  resultLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 15,
  },
  resultContent: {
    marginBottom: 20,
  },
  ideaTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 10,
    lineHeight: 32,
  },
  ideaDescription: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
    marginTop: 10,
  },
  resultWords: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  wordTag: {
    backgroundColor: '#6366f1',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  wordTagText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  historySection: {
    marginTop: 20,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 15,
  },
  historyList: {
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 15,
    maxHeight: 300,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 15,
  },
  noHistory: {
    color: '#64748b',
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
  },
  historyItem: {
    backgroundColor: '#ffffff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  historyItemTitle: {
    fontWeight: '600',
    color: '#1e293b',
    fontSize: 16,
    marginBottom: 5,
  },
  historyItemDescription: {
    color: '#64748b',
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  historyItemWords: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
    marginLeft: -6,
  },
  historyWordTag: {
    backgroundColor: '#f8fafc',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  historyWordTagText: {
    color: '#64748b',
    fontSize: 12,
  },
  clearButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  clearButtonText: {
    color: '#64748b',
    fontSize: 16,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: '#ffffff',
    opacity: 0.9,
    fontSize: 14,
  },
});

