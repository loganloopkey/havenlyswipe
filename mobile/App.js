import React, { useEffect, useState } from 'react';
import { View, Text, Image, SafeAreaView, ActivityIndicator, StyleSheet } from 'react-native';
import Swiper from 'react-native-deck-swiper';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';

export default function App(){
  const [listings,setListings] = useState([]);
  useEffect(()=>{ (async ()=>{
    const snaps = await getDocs(collection(db,'listings'));
    setListings(snaps.docs.map(d=>({id:d.id,...d.data()})));
  })(); },[]);

  if(!listings.length) return <SafeAreaView style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator size="large"/></SafeAreaView>;

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Swiper
          cards={listings}
          renderCard={(card)=>(
            <View style={styles.card}>
              <Image source={{uri:card.images?.[0]}} style={styles.image} />
              <Text style={styles.price}>{card.price}</Text>
              <Text style={styles.address}>{card.address}</Text>
            </View>
          )}
          onSwipedRight={(i)=>console.log('saved',listings[i].id)}
          onSwipedLeft={(i)=>console.log('skipped',listings[i].id)}
          stackSize={3}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  card:{width:340,height:520,backgroundColor:'#fff',borderRadius:12,overflow:'hidden',alignItems:'center'},
  image:{width:'100%',height:300},
  price:{fontWeight:'700',marginTop:8},
  address:{color:'#666'}
});
