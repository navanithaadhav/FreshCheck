import { StyleSheet, Text, View } from 'react-native';

type Props = {
  score: number;
  nutriScore: string;
};

export default function HealthBadge({ score, nutriScore }: Props) {
  const getStatus = (value: number) => {
    if (value >= 75) return { label: 'Healthy', backgroundColor: '#DCFCE7', textColor: '#15803D' };
    if (value >= 50) return { label: 'Moderate', backgroundColor: '#FEF9C3', textColor: '#A16207' };
    return { label: 'Avoid', backgroundColor: '#FEE2E2', textColor: '#B91C1C' };
  };
  const status = getStatus(score);

  return (
    <View style={[styles.badge, { backgroundColor: status.backgroundColor }]}>
      <Text style={[styles.label, { color: status.textColor }]}>{status.label}</Text>
      <Text style={styles.nutri}>Nutri-Score: {nutriScore}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    minWidth: 95,
  },
  label: { fontWeight: '700', fontSize: 13, marginTop: 2 },
  nutri: { fontSize: 11, color: '#6B7280', marginTop: 2 },
});