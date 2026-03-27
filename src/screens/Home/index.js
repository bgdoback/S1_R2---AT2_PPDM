import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, TextInput, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.container}>

          <FontAwesome name='shopping-bag' size={60} color='black' />

          <Text style={styles.title}>Vitor Street</Text>
          <Text>Loja de roupas</Text>

          <Pressable style={styles.button} onPress={() => navigation.navigate('Produtos')}>
            <Text style={styles.buttonText}>Produtos</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={() => navigation.navigate('Contato')}>
            <Text style={styles.buttonText}>Contato</Text>
          </Pressable>

          <StatusBar style="auto" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  input: {
    borderWidth: 1,
    width: '90%',
    marginTop: 10,
    padding: 10
  },

  button: {
    backgroundColor: 'black',
    marginTop: 10,
    padding: 12,
    width: '90%',
    alignItems: 'center'
  },

  buttonText: {
    color: 'white'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 10
  }
});