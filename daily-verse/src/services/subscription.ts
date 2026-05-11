import { Linking, Alert } from 'react-native';

export const QUICK_AMOUNTS = [1, 3, 5, 10];

export const DONATION_LINKS = {
  paypal: 'https://www.paypal.com/donate/?hosted_button_id=YOUR_ID',
  buymeacoffee: 'https://www.buymeacoffee.com/yourusername',
};

export async function processDonation(amount: number): Promise<void> {
  const url = DONATION_LINKS.paypal;
  const supported = await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Open PayPal',
      `You can donate $${amount} via PayPal at:\n${url}`
    );
  }
}

export async function openBuyMeACoffee(): Promise<void> {
  const url = DONATION_LINKS.buymeacoffee;
  const supported = await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'Buy Me a Coffee',
      `Support us at:\n${url}`
    );
  }
}

export async function openPayPal(): Promise<void> {
  const url = DONATION_LINKS.paypal;
  const supported = await Linking.canOpenURL(url);

  if (supported) {
    await Linking.openURL(url);
  } else {
    Alert.alert(
      'PayPal Donation',
      `Donate at:\n${url}`
    );
  }
}
