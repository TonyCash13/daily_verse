import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../hooks/useTheme';
import { QUICK_AMOUNTS, openPayPal, openBuyMeACoffee } from '../services/subscription';
import { t } from '../i18n';

export default function DonateScreen({ navigation }: any) {
  const { theme } = useTheme();
  const [amount, setAmount] = useState('5');
  const [selectedQuick, setSelectedQuick] = useState<number | null>(5);

  const handleQuickAmount = (value: number) => {
    setAmount(String(value));
    setSelectedQuick(value);
  };

  const handleAmountChange = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, '');
    setAmount(cleaned);
    setSelectedQuick(null);
  };

  const handleDonate = () => {
    const numAmount = parseFloat(amount) || 0;
    if (numAmount <= 0) return;
    openPayPal();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={theme.colors.statusBar} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Close button */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.closeBtn}
          >
            <Text style={[styles.closeText, { color: theme.colors.textSecondary }]}>✕</Text>
          </TouchableOpacity>

          {/* Hero */}
          <View style={styles.heroSection}>
            <LinearGradient
              colors={[theme.colors.gradientStart, theme.colors.gradientEnd]}
              style={styles.heroGradient}
            >
              <Text style={styles.heroIcon}>☕</Text>
              <Text style={[styles.heroTitle, { color: theme.colors.text }]}>
                {t('donate.title')}
              </Text>
              <Text style={[styles.heroSubtitle, { color: theme.colors.textSecondary }]}>
                {t('donate.subtitle')}
              </Text>
            </LinearGradient>
          </View>

          {/* Description */}
          <Text style={[styles.description, { color: theme.colors.textSecondary }]}>
            {t('donate.description')}
          </Text>

          {/* Amount Input */}
          <View style={styles.amountSection}>
            <Text style={[styles.amountLabel, { color: theme.colors.text }]}>
              {t('donate.amountLabel')}
            </Text>
            <View style={[styles.inputRow, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
              <Text style={[styles.currencySign, { color: theme.colors.text }]}>
                {t('donate.currency')}
              </Text>
              <TextInput
                style={[styles.amountInput, { color: theme.colors.text }]}
                value={amount}
                onChangeText={handleAmountChange}
                keyboardType="decimal-pad"
                placeholderTextColor={theme.colors.textSecondary}
                returnKeyType="done"
              />
            </View>
          </View>

          {/* Quick Amounts */}
          <View style={styles.quickSection}>
            <Text style={[styles.quickLabel, { color: theme.colors.textSecondary }]}>
              {t('donate.quickAmounts')}
            </Text>
            <View style={styles.quickRow}>
              {QUICK_AMOUNTS.map((value) => (
                <TouchableOpacity
                  key={value}
                  onPress={() => handleQuickAmount(value)}
                  style={[
                    styles.quickChip,
                    {
                      backgroundColor: selectedQuick === value
                        ? theme.colors.accent + '20'
                        : theme.colors.surface,
                      borderColor: selectedQuick === value
                        ? theme.colors.accent
                        : theme.colors.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.quickText,
                      {
                        color: selectedQuick === value
                          ? theme.colors.accent
                          : theme.colors.text,
                      },
                    ]}
                  >
                    ${value}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Donate Button */}
          <TouchableOpacity
            onPress={handleDonate}
            activeOpacity={0.8}
            style={styles.donateBtn}
          >
            <LinearGradient
              colors={['#D4A843', '#B8860B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.donateGradient}
            >
              <Text style={styles.donateBtnText}>
                {t('donate.donatePaypal')} — ${parseFloat(amount) || 0}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Buy me a coffee */}
          <TouchableOpacity
            onPress={openBuyMeACoffee}
            style={[styles.coffeeBtn, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}
          >
            <Text style={styles.coffeeIcon}>☕</Text>
            <Text style={[styles.coffeeText, { color: theme.colors.text }]}>
              {t('donate.buyCoffee')}
            </Text>
          </TouchableOpacity>

          {/* Thank you */}
          <Text style={[styles.thankYou, { color: theme.colors.textSecondary }]}>
            {t('donate.thankYou')}
          </Text>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingHorizontal: 24,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  closeText: {
    fontSize: 20,
  },
  heroSection: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },
  heroGradient: {
    alignItems: 'center',
    paddingVertical: 36,
    gap: 12,
  },
  heroIcon: {
    fontSize: 48,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  description: {
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  amountSection: {
    gap: 8,
    marginBottom: 20,
  },
  amountLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    height: 56,
    gap: 4,
  },
  currencySign: {
    fontSize: 22,
    fontWeight: '600',
  },
  amountInput: {
    flex: 1,
    fontSize: 22,
    fontWeight: '600',
    height: '100%',
  },
  quickSection: {
    gap: 10,
    marginBottom: 28,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginLeft: 4,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
  },
  quickChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  quickText: {
    fontSize: 17,
    fontWeight: '700',
  },
  donateBtn: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 12,
  },
  donateGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  donateBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  coffeeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 24,
  },
  coffeeIcon: {
    fontSize: 18,
  },
  coffeeText: {
    fontSize: 15,
    fontWeight: '600',
  },
  thankYou: {
    textAlign: 'center',
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
