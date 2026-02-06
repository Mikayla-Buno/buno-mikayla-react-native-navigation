import React, { useState } from 'react';
import { Modal, View, Text, Pressable, TextInput, ScrollView, Alert } from 'react-native';
import { PaymentInfo } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { getStyles } from './PaymentModal.styles';

interface PaymentModalProps {
  visible: boolean;
  totalAmount: number;
  onClose: () => void;
  onConfirm: (paymentInfo: PaymentInfo) => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  visible,
  totalAmount,
  onClose,
  onConfirm,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const handleConfirm = () => {
    if (paymentMethod === 'card') {
      if (!cardName.trim()) {
        Alert.alert('Error', 'Please enter cardholder name');
        return;
      }
      if (cardNumber.length !== 16) {
        Alert.alert('Error', 'Card number must be 16 digits');
        return;
      }
    }

    onConfirm({
      method: paymentMethod,
      cardName: paymentMethod === 'card' ? cardName : undefined,
      cardNumber: paymentMethod === 'card' ? cardNumber : undefined,
    });

    // Reset form
    setCardName('');
    setCardNumber('');
    setPaymentMethod('cod');
  };

  const formatCardNumber = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    return cleaned.slice(0, 16);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Text style={styles.title}>Payment Method</Text>
              <Pressable onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeText}>✕</Text>
              </Pressable>
            </View>

            <View style={styles.totalSection}>
              <Text style={styles.totalLabel}>Total Amount:</Text>
              <Text style={styles.totalAmount}>${totalAmount.toFixed(2)}</Text>
            </View>

            <View style={styles.methodSection}>
              <Pressable
                onPress={() => setPaymentMethod('cod')}
                style={[
                  styles.methodButton,
                  paymentMethod === 'cod' && styles.methodButtonActive,
                ]}
              >
                <Text style={styles.methodIcon}>💵</Text>
                <Text
                  style={[styles.methodText, paymentMethod === 'cod' && styles.methodTextActive]}
                >
                  Cash on Delivery
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setPaymentMethod('card')}
                style={[
                  styles.methodButton,
                  paymentMethod === 'card' && styles.methodButtonActive,
                ]}
              >
                <Text style={styles.methodIcon}>💳</Text>
                <Text
                  style={[styles.methodText, paymentMethod === 'card' && styles.methodTextActive]}
                >
                  Debit/Credit Card
                </Text>
              </Pressable>
            </View>

            {paymentMethod === 'card' && (
              <View style={styles.cardForm}>
                <Text style={styles.formLabel}>Cardholder Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="John Doe"
                  placeholderTextColor={theme.textSecondary}
                  value={cardName}
                  onChangeText={setCardName}
                />

                <Text style={styles.formLabel}>Card Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="1234 5678 9012 3456"
                  placeholderTextColor={theme.textSecondary}
                  value={cardNumber.replace(/(.{4})/g, '$1 ').trim()}
                  onChangeText={(text) => setCardNumber(formatCardNumber(text))}
                  keyboardType="numeric"
                  maxLength={19}
                />
                <Text style={styles.helperText}>Must be 16 digits</Text>
              </View>
            )}

            <Pressable onPress={handleConfirm} style={styles.confirmButton}>
              <Text style={styles.confirmButtonText}>
                {paymentMethod === 'cod' ? '✓ Confirm Order' : '✓ Pay Now'}
              </Text>
            </Pressable>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default PaymentModal;