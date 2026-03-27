import { StyleSheet, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';

export default function Contato() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        <FontAwesome name="shopping-bag" size={60} color="black" />

        <Text style={styles.title}>Contato</Text>
        <Text>☎️ Telefone: (19) 99679-5953</Text>
        <Text>💬 WhatsApp: (19) 99679-5953</Text>
        <Text>📍 Endereço: Av Rebouças, 3965</Text>
        <Text>🏛️ CNPJ: 11.111.111/0001-11</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1
  },

  title: {
    fontSize: 20,
    marginTop: 10
  }
});