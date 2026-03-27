import { Pressable, StyleSheet, Text, TextInput, View, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import InputSpinner from 'react-native-input-spinner';

export default function Produtos() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Produtos</Text>

        <View style={styles.card}>
          <Image source={require('../../../assets/camisa.jpg')} style={styles.img} />
          <Text>Camiseta</Text>
          <Text>R$80 | PIX R$70</Text>

          <InputSpinner
           min={1}
           max={10}
           step={1}
           color='black'
           colorMin='black'
           colorMax='black'
           />

          <Pressable style={styles.button} onPress={() => Alert.alert("Adicionado ao carrinho")}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={require('../../../assets/calca.jpg')} style={styles.img} />
          <Text>Calça</Text>
          <Text>R$150 | PIX R$135</Text>

          <InputSpinner
           min={1}
           max={10}
           step={1}
           color='black'
           colorMin='black'
           colorMax='black'
           />

          <Pressable style={styles.button} onPress={() => Alert.alert("Adicionado ao carrinho")}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={require('../../../assets/moletom.jpg')} style={styles.img} />
          <Text>Moletom</Text>
          <Text>R$200 | PIX R$180</Text>

          <InputSpinner
           min={1}
           max={10}
           step={1}
           color='black'
           colorMin='black'
           colorMax='black'
           />

          <Pressable style={styles.button} onPress={() => Alert.alert("Adicionado ao carrinho")}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={require('../../../assets/bone.jpg')} style={styles.img} />
          <Text>Boné</Text>
          <Text>R$60 | PIX R$50</Text>

          <InputSpinner
           min={1}
           max={10}
           step={1}
           color='black'
           colorMin='black'
           colorMax='black'
           />

          <Pressable style={styles.button} onPress={() => Alert.alert("Adicionado ao carrinho")}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Image source={require('../../../assets/tenis.jpg')} style={styles.img} />
          <Text>Tênis</Text>
          <Text>R$300 | PIX R$270</Text>

          <InputSpinner
           min={1}
           max={10}
           step={1}
           color='black'
           colorMin='black'
           colorMax='black'
           />

          <Pressable style={styles.button} onPress={() => Alert.alert("Adicionado ao carrinho")}>
            <Text style={styles.buttonText}>Adicionar</Text>
          </Pressable>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center'
  },

  card: {
    borderWidth: 1,
    marginTop: 10,
    padding: 10,
    width: '90%'
  },

  img: {
    width: 120,
    height: 120,
    alignSelf: 'center'
  },

  input: {
    borderWidth: 1,
    marginTop: 5,
    padding: 5
  },

  button: {
    backgroundColor: 'black',
    marginTop: 5,
    padding: 10,
    alignItems: 'center'
  },

  buttonText: {
    color: 'white'
  },

  title: {
    fontSize: 20,
    marginTop: 10
  }
});