import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const FlexboxDemoApp = () => {
  const [flexWrap, setFlexWrap] = useState(true);
  const [showGrowExample, setShowGrowExample] = useState(false);
  const [showShrinkExample, setShowShrinkExample] = useState(false);

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>📱 Flexbox Demo App</Text>
      <Text style={styles.subtitle}>Explore React Native Layout Properties</Text>
    </View>
  );

  const renderFlexWrapSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>1. flex-wrap 🔄</Text>
      
      <View style={styles.controlRow}>
        <Text style={styles.label}>Enable Flex Wrap</Text>
        <Switch
          value={flexWrap}
          onValueChange={setFlexWrap}
          trackColor={{ false: '#cbd5e1', true: '#3b82f6' }}
          thumbColor={flexWrap ? '#ffffff' : '#f1f5f9'}
        />
      </View>
      
      <View style={[
        styles.demoContainer,
        {
          flexDirection: 'row',
          flexWrap: flexWrap ? 'wrap' : 'nowrap',
        }
      ]}>
        {[1, 2, 3, 4, 5, 6].map(num => (
          <View key={num} style={styles.flexItem}>
            <Text style={styles.itemText}>Item {num}</Text>
          </View>
        ))}
      </View>
      
      <View style={styles.codeContainer}>
        <Text style={styles.codeText}>
          flexWrap: '{flexWrap ? 'wrap' : 'nowrap'}'
        </Text>
      </View>
    </View>
  );

  const renderFlexGrowSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>2. flex-grow 📈</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowGrowExample(!showGrowExample)}
      >
        <Text style={styles.buttonText}>
          {showGrowExample ? '👁️ Hide' : '👀 Show'} Grow Example
        </Text>
      </TouchableOpacity>
      
      {showGrowExample && (
        <>
          <View style={[styles.demoContainer, { flexDirection: 'row' }]}>
            <View style={[styles.flexItem, { flex: 0, backgroundColor: '#ef4444' }]}>
              <Text style={styles.itemText}>Fixed</Text>
            </View>
            <View style={[styles.flexItem, { flex: 1, backgroundColor: '#10b981' }]}>
              <Text style={styles.itemText}>Grow 1</Text>
            </View>
            <View style={[styles.flexItem, { flex: 2, backgroundColor: '#f59e0b' }]}>
              <Text style={styles.itemText}>Grow 2</Text>
            </View>
          </View>
          
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>
              Item 1: flex: 0{'\n'}
              Item 2: flex: 1{'\n'}
              Item 3: flex: 2
            </Text>
          </View>
        </>
      )}
    </View>
  );

  const renderFlexShrinkSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>3. flex-shrink 📉</Text>
      
      <TouchableOpacity
        style={styles.button}
        onPress={() => setShowShrinkExample(!showShrinkExample)}
      >
        <Text style={styles.buttonText}>
          {showShrinkExample ? '👁️ Hide' : '👀 Show'} Shrink Example
        </Text>
      </TouchableOpacity>
      
      {showShrinkExample && (
        <>
          <View style={[styles.demoContainer, { flexDirection: 'row', width: 300 }]}>
            <View style={[
              styles.flexItem, 
              { 
                flexShrink: 0,
                backgroundColor: '#ef4444',
                minWidth: 80
              }
            ]}>
              <Text style={[styles.itemText, { fontSize: 12 }]}>No Shrink</Text>
            </View>
            <View style={[
              styles.flexItem, 
              { 
                flexShrink: 1,
                backgroundColor: '#10b981',
                minWidth: 80
              }
            ]}>
              <Text style={[styles.itemText, { fontSize: 12 }]}>Shrink 1</Text>
            </View>
            <View style={[
              styles.flexItem, 
              { 
                flexShrink: 3,
                backgroundColor: '#f59e0b',
                minWidth: 80
              }
            ]}>
              <Text style={[styles.itemText, { fontSize: 12 }]}>Shrink 3</Text>
            </View>
          </View>
          
          <View style={styles.codeContainer}>
            <Text style={styles.codeText}>
              Item 1: flexShrink: 0{'\n'}
              Item 2: flexShrink: 1{'\n'}
              Item 3: flexShrink: 3
            </Text>
          </View>
        </>
      )}
    </View>
  );

  const renderFlexBasisSection = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>4. flex-basis 📏</Text>
      
      <View style={[styles.demoContainer, { flexDirection: 'row' }]}>
        <View style={[styles.flexItem, { flexBasis: 100, backgroundColor: '#8b5cf6' }]}>
          <Text style={styles.itemText}>Basis 100</Text>
        </View>
        <View style={[styles.flexItem, { flexBasis: 150, backgroundColor: '#ec4899' }]}>
          <Text style={styles.itemText}>Basis 150</Text>
        </View>
        <View style={[styles.flexItem, { flexBasis: 200, backgroundColor: '#06b6d4' }]}>
          <Text style={styles.itemText}>Basis 200</Text>
        </View>
      </View>
      
      <View style={styles.codeContainer}>
        <Text style={styles.codeText}>
          Item 1: flexBasis: 100{'\n'}
          Item 2: flexBasis: 150{'\n'}
          Item 3: flexBasis: 200
        </Text>
      </View>
    </View>
  );

  const renderCombinedSection = () => {
    const cards = [
      { title: 'Card 1', basis: '45%', color: '#ef4444' },
      { title: 'Card 2', basis: '45%', color: '#10b981' },
      { title: 'Full Width Card', basis: '100%', color: '#3b82f6' },
      { title: 'Card 4', basis: '30%', color: '#f59e0b' },
      { title: 'Card 5', basis: '30%', color: '#8b5cf6' },
      { title: 'Card 6', basis: '30%', color: '#ec4899' },
    ];

    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>5. Combined Example 🎨</Text>
        <Text style={styles.description}>
          Responsive card layout using all properties
        </Text>
        
        <View style={[
          styles.demoContainer,
          {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }
        ]}>
          {cards.map((card, index) => (
            <View
              key={index}
              style={[
                styles.card,
                {
                  backgroundColor: card.color,
                  flexBasis: card.basis === '45%' ? '45%' : 
                            card.basis === '100%' ? '100%' : '30%',
                  flexGrow: 1,
                  flexShrink: 1,
                }
              ]}
            >
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardSubtitle}>basis: {card.basis}</Text>
            </View>
          ))}
        </View>

        <View style={styles.codeContainer}>
          <Text style={styles.codeText}>
            flexDirection: 'row'{'\n'}
            flexWrap: 'wrap'{'\n'}
            flexBasis: '45%' | '100%' | '30%'{'\n'}
            flexGrow: 1, flexShrink: 1
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#667eea" />
      {renderHeader()}
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderFlexWrapSection()}
        {renderFlexGrowSection()}
        {renderFlexShrinkSection()}
        {renderFlexBasisSection()}
        {renderCombinedSection()}
        
        {/* Info Footer */}
        <View style={styles.infoFooter}>
          <Text style={styles.infoTitle}>🚀 React Native Flexbox Properties</Text>
          <Text style={styles.infoText}>
            Este app demonstra as principais propriedades do Flexbox usadas no React Native. 
            Explore cada seção para entender melhor o layout!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#667eea',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#e2e8f0',
    textAlign: 'center',
    marginTop: 5,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 15,
  },
  section: {
    backgroundColor: 'white',
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 15,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 15,
  },
  demoContainer: {
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    minHeight: 120,
  },
  flexItem: {
    backgroundColor: '#3b82f6',
    padding: 15,
    margin: 5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  itemText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  card: {
    padding: 15,
    margin: 5,
    borderRadius: 12,
    minHeight: 80,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cardSubtitle: {
    color: 'white',
    fontSize: 11,
    opacity: 0.8,
    marginTop: 4,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#10b981',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  codeContainer: {
    backgroundColor: '#1e293b',
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
  },
  codeText: {
    color: '#e2e8f0',
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  infoFooter: {
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default FlexboxDemoApp;