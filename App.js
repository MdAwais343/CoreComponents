// import React from 'react';
// import { View, Text, StyleSheet, Image } from 'react-native';
// const logoimg = require('./assets/images/react-logo.png');

// export default function App() {
//   return (
//     <View style={{flex:1, backgroundColor : 'plum', padding: 20, justifyContent: 'center', alignItems: 'center'}}>
//         <Text>
//           <Text style={{fontSize: 20, fontWeight: 'bold', color: 'red'}}>Hello</Text>World
//         </Text>
//         <Image source={logoimg} style={{width: 100, height: 100}} />
//     </View>
//   );
// };


import React, { useState } from 'react';
import { View, Button, Image, Pressable, Text, ScrollView, Modal} from 'react-native';
const logoimg = require('./assets/images/react-logo.png');



export default function App(){
  const [modalVisible, setModalVisible] = useState(false);
  return(
    <View style={{ flex:1, backgroundColor:'plum', paddingTop:80, paddingHorizontal:20,}}>
      <ScrollView>
      <Button title="Click me" onPress={() => console.log('Button Clicked;')}
      color={'red'}
      disabled={false}
        />
        <Image source={logoimg} style={{width: 300, height: 300, marginTop: 40, alignSelf: 'center'}} />
        {/* <Pressable onPress={() => console.log('Text Pressed;')}>
          <Text>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit bla bla bla amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.
          </Text>
          </Pressable>
          <Image source={logoimg} style={{width: 300, height: 300, marginTop: 40, alignSelf: 'center'}} /> */}
          <Modal visible={modalVisible} transparent={true} animationType="fade">
            <View style={{flex:1, backgroundColor:'rgba(0,0,0,0.5)', justifyContent:'center', alignItems:'center'}}>
              <View style={{width: 300, height: 300, backgroundColor:'white', borderRadius: 10, padding: 20}}>
                <Text>Hello Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</Text>
                <Button title="Close" onPress={() => setModalVisible(false)} />
              </View>
            </View>         
            </Modal>
              <Button title="Open Modal" onPress={() => setModalVisible(true)} /> 
            </ScrollView>
            </View>
            );
            }