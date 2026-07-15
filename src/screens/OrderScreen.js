
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import ButtonWrapper from '../component/Button';
import React, { useEffect, useState } from 'react';
import Header from '../component/Header';
import products from '../component/Data';
import { SafeAreaView } from 'react-native-safe-area-context';


const imageArray = (image) => {
    const firstImage = Array.isArray(image) ? image[0] : image;

    if (typeof firstImage === 'number') {
        return firstImage;
    }

    if (firstImage && typeof firstImage === 'object' && firstImage.uri) {
        return { uri: firstImage.uri };
    }

   

    return require('../images/medicine.jpg');
};


const OrderScreen = ({ navigation, route }) => {


    const parent = navigation.getParent()?.getState?.()?.type;
    const isInDrawer = parent === 'drawer';

   
    const [data, setData] = useState(() => products.slice(0, 10));
    const [qtyById, setQtyById] = useState({});
    const [cartItems, setCartItems] = useState([]);


    const totalQty = Object.values(qtyById).reduce((sum, quantity) => sum + quantity, 0);

    
    

   

console.log('qtyById:', qtyById);
   

    useEffect(() => {
        const interval = setInterval(() => {
            setData((prev) => {
                const next = prev.length;
                if (next < products.length) {
                    return [...prev, ...products.slice(next, next + 10)];
                }
                return prev;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);
   



    const footerComponent = () => {
        if (data.length < products.length) {
            return (
                <View style={styles.footer}>
                    <ActivityIndicator size="large" color="#0000ff" />
                    <Text style={styles.footerText}>Loading more products...</Text>
                </View>
            );
        } else {
            return (
                <View style={styles.footer}>
                    <Text style={styles.footerText}>No more products to load.</Text>
                </View>
            );
        }
    };


    const handleQty = (itemId, change) => {
        setQtyById((prevQtyById) => {
            //same id se aayega tab prevQtyById[itemId] ka value milega otherwise 0 milega
            const currentQty = prevQtyById[itemId] || 0;
            console.log('prevQtyById:', prevQtyById);
            const nextQty = currentQty + change;

            return {
                ...prevQtyById,
                [itemId]: nextQty >= 0 ? nextQty : 0,
            };
        });
    }


    const handleCartPress = () => {
        const itemsInCart = data.filter((item) => qtyById[item.id] > 0).map((item) => ({
            ...item,
            qty: qtyById[item.id],
        }));
        setCartItems(itemsInCart);
        navigation.navigate('Cart', { cartItems: itemsInCart });
    }
    



    return (
        <SafeAreaView style={styles.container}>

            {isInDrawer ? (
                <Header title="Orders" textValue={`Total Qty: ${totalQty}`} navigation={navigation} onPress={() => navigation.navigate('AddUpdate')} icon="menu" lefticon={() => navigation.openDrawer()}  righticon={true}  righticonname="add-circle-outline" secondBtn={true}  secondBtnicon="cart-outline" secondBtnPress={handleCartPress} />
            ) : (
                <Header title="Orders" textValue={`Total Qty: ${totalQty}`} navigation={navigation} icon="arrow-back"  onPress={() => navigation.navigate('AddUpdate')} lefticon={() => navigation.goBack()} righticon={true} righticonname="add-circle-outline" secondBtn={true}  secondBtnicon="cart-outline" secondBtnPress={handleCartPress} />
            )

        }


            <FlatList
                data={data}
                keyExtractor={(item) => item.id}
                showVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
                initialNumToRender={10}
                maxToRenderPerBatch={10}
                numColumns={2}
                removeClippedSubviews={false}
                ListFooterComponent={footerComponent}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        activeOpacity={0.9}
                        style={styles.cardWrapper}
                        onPress={() => navigation.navigate('AddUpdate', { item })}
                    >
                        <View style={styles.productsCard}>
                            <View style={styles.imageWrap}>
                                <Image source={imageArray(item.image)} style={styles.productImage} />
                            </View>
                            <View style={styles.cardBody}>
                                <Text style={styles.productName} numberOfLines={1}>
                                    {item.name}
                                </Text>
                                <Text style={styles.productDescription} numberOfLines={1}>
                                    {item.description}
                                </Text>
                                <Text style={styles.productPrice}>₹{item.price}</Text>
                                <View style={styles.qtyRow}>
                                    <ButtonWrapper title="+" style={styles.qtyButton} textStyle={styles.qtyButtonText} onPress={() => handleQty(item.id, 1)} />
                                    <Text style={styles.qtyText}>{qtyById[item.id] || 0}</Text>
                                    <ButtonWrapper title="-" style={styles.qtyButton} textStyle={styles.qtyButtonText} onPress={() => handleQty(item.id, -1)} />
                                </View>

                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </SafeAreaView>
    );
};



const styles = StyleSheet.create({
    cardWrapper: {
        width: '50%',
        alignSelf: 'flex-start',
    },
    productsCard: {
        flex: 1,
        backgroundColor: '#F9FAFB',
        borderRadius: 12,
        padding: 10,
        marginVertical: 8,
        marginHorizontal: 6,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    container: {
        flex: 1,
    },
    columnWrapper: {
        paddingHorizontal: 10,
    },
    imageWrap: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 10,
        backgroundColor: '#F8FAFC',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    productImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    listContent: {
        paddingBottom: 96,
    },
    cardBody: {
        gap: 4,
    },
    qtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 4,
    },
    productName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    productPrice: {
        fontSize: 15,
        color: '#0F172A',
        fontWeight: '600',
    },
   
    footer: {
        width: '90%',
        paddingVertical: 20,
        marginTop: 8,
        alignItems: 'center',
    },
    productDescription: {
        fontSize: 13,
        color: '#6B7280',
        lineHeight: 18,
    },
    footerText: {
        fontSize: 16,
        color: '#888',
    },
    qtyButton: {
        backgroundColor: '#007bff',
        minWidth: 32,
        minHeight: 32,
        paddingVertical: 0,
        paddingHorizontal: 0,
        borderRadius: 16,
    },
    qtyButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
        lineHeight: 16,
    },
    qtyText: {
        fontSize: 14,
        color: '#111827',
        minWidth: 24,
        textAlign: 'center',
    },
})



export default OrderScreen;