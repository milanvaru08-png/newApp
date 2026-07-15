import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, KeyboardAvoidingView, } from 'react-native';
import TextInputWraper from '../component/TextInput';
import ButtonWrapper from '../component/Button';
import Header from '../component/Header';
import { SafeAreaView } from 'react-native-safe-area-context';
import products from '../component/Data';
import { Modal } from 'react-native';
import { launchImageLibrary,launchCamera } from 'react-native-image-picker'


const imageArray = (imageItem) => {
    console.log( "yttsysy", imageItem);
    
    // if (typeof imageItem === 'number') {

    //     return imageItem;
    // }

    if (imageItem && typeof imageItem === 'object' && imageItem.uri) {
        return { uri: imageItem.uri };
    }
  
    // if (typeof imageItem === 'string') {
    //     return { uri: imageItem };
    // }

    return require('../images/medicine.jpg');
};


const AddUpdateScreen = ({ navigation, route }) => {

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('')
    const [nameError, setNameError] = useState('');
    const [descriptionError, setDescriptionError] = useState('');
    const [priceError, setPriceError] = useState('');
    const [image, setImage] = useState([]);
    const [camModalVisible, setCamModalVisible] = useState(false);

    const [modalVisible, setModalVisible] = useState(false);

    const item = route?.params?.item;
    console.log('item', item);

    useEffect(() => {
        if (item) {
            setName(item.name);
            setDescription(item.description);
            setPrice(item.price != null ? item.price.toString() : '');
            const itemImages = Array.isArray(item.image)
                ? item.image.slice(0, 3)
                : item.image
                    ? [item.image]
                    : [];
            setImage(itemImages);
        } else {
            setName('');
            setDescription('');
            setPrice('');
            setImage([]);
        }

        setNameError('');
        setDescriptionError('');
        setPriceError('');
    }, [item]);

    const navigateToOrders = () => {

        navigation.navigate('Drawer', {
            screen: 'Orders',

        });
    };



    const handleCamAndImagePicker = () => {
        setCamModalVisible(true);
        
    };


    const handleImagePicker = async (picker) => {
        const options = {
            mediaType:'photo',
            selectionLimit: 3,
            quality: 1,
        };

        try {
            const result = await picker(options);

            if (!result || result.didCancel) {
                return;
            }

            if (result.errorCode) {
                console.warn('ImagePicker error: ', result.errorMessage || result.errorCode);
                return;
            }

            const assets = (result.assets || []).slice(0, 3);
            if (assets.length) {
                setImage(assets);
            }
        } catch (e) {
            console.warn('ImagePicker exception', e);
        }
    };

    const handleTakePhoto = async () => {
        setCamModalVisible(false);
        await handleImagePicker(launchCamera);
    };

    const handleChooseFromLibrary = async () => {
        setCamModalVisible(false);
        await handleImagePicker(launchImageLibrary);
    };

    const handleAddItem = () => {

        setNameError('');
        setDescriptionError('');
        setPriceError('');

        if (!name.trim()) {
            setNameError('Please enter a valid name');

        }
        if (!description.trim()) {
            setDescriptionError('Please enter a valid description');
        }
        if (price < 0 ) {
            setPriceError('Please enter a valid price');
            return
        }
        if (!image.length) {
            alert('Please select an image');
            return;
        }





        const newItem = {
            id: Date.now().toString(),
            name: name.trim(),
            description: description.trim(),
            price: price,
            image: image.slice(0, 3),
        };

        products.unshift(newItem);
        navigateToOrders();
    }



    const handleUpdateItem = () => {
        const index = products.findIndex((product) => product.id === item?.id);
        if (index !== -1) {
            products[index] = { 
                ...products[index],
                name: name.trim(),
                description: description.trim(),
                price: price,
                image: image.slice(0, 3),
                qty:0
            };
        }
        navigateToOrders();
    }

    const handleDeleteItem = () => {
        const index = products.findIndex((product) => product.id === item?.id);
        if (index !== -1) {
            products.splice(index, 1);
        }
        setModalVisible(true);
    }



    const handleLogout = () => {
        navigateToOrders();
    }

    return (
        <KeyboardAvoidingView style={styles.container} behavior={'padding' }>
  
        <SafeAreaView style={styles.container}>
            <ScrollView>
          


            <Header title={item ? 'Update Item' : 'Add Item'} navigation={navigation} icon="arrow-back" lefticon={() => navigation.goBack()} />
            <View style={styles.form}>

                <ButtonWrapper title="Select Image" onPress={handleCamAndImagePicker} />
                {image.length > 0 ? (
                    <View style={styles.previewContainer}>
                        {image.map((imageItem, index) => (
                            <Image
                                source={imageArray(imageItem)}
                                style={styles.previewImage}
                            />
                        ))}
                    </View>
                ) : null}

                <Text style={styles.label}>Name</Text>
                <TextInputWraper placeholder="Enter Item name Here......." value={name} onChangeText={setName} style={styles.input} error={nameError} />
                <Text style={styles.label}>Description</Text>


                <TextInputWraper placeholder="Enter Item description Here......." value={description} onChangeText={setDescription} style={styles.input} error={descriptionError} />


                <Text style={styles.label}>Price</Text>
                <TextInputWraper placeholder="Enter Item price Here......." value={price} onChangeText={setPrice} style={styles.input} error={priceError} keyboardType="numeric" />

                <View style={styles.formActions}>
                    {item ? (
                        <>
                            <View style={styles.formButtonSpacing}>
                                <ButtonWrapper title="Update Item" onPress={handleUpdateItem} />
                            </View>
                            <View style={styles.formButtonSpacing}>
                                <ButtonWrapper title="Delete Item" onPress={handleDeleteItem} />
                            </View>
                        </>
                    ) : (
                        <View style={styles.formButtonSpacing}>
                            <ButtonWrapper title="Add Item" onPress={handleAddItem} />
                        </View>
                    )
                    }
                </View>
            </View>
            
            

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={()=>{setModalVisible(false)}}
            >
                <View style={styles.modalBackdrop}>

                    <View style={styles.modalCard}>
                        <Text style={styles.modalTitle}>Delete Item?</Text>
                        <Text style={styles.modalMessage}>Are you sure you want to delete this item?</Text>
                        <View style={styles.buttonRow}>

                            <View style={styles.buttonSpacing}>
                                <ButtonWrapper title="Delete" onPress={handleLogout} style={styles.modalButton} />
                            </View>
                            <View style={styles.buttonSpacing}>
                                <ButtonWrapper title="No" onPress={() => setModalVisible(false)} />
                            </View>

                        </View>
                    </View>

                </View>
            </Modal>


            <Modal
            animationType="slide"
            transparent={true}
            visible={camModalVisible}
            onRequestClose={() => setCamModalVisible(false)}
        >
            <View style={styles.modalBackdrop}>
                <View style={styles.modalCard}>
                    <Text style={styles.modalTitle}>Select Image</Text>
                    <Text style={styles.modalMessage}>Choose an option to select an image.</Text>
                    <View style={styles.buttonRow}>
                
                <ButtonWrapper title="Take Photo" onPress={() => {
                    setCamModalVisible(false);
                    handleTakePhoto();
                }} />
                <ButtonWrapper title="Choose from Library" onPress={() => {
                    setCamModalVisible(false);
                    handleChooseFromLibrary();
                }} />
                    </View>
                </View>
            </View>
        </Modal>
            </ScrollView>
        </SafeAreaView>
        </KeyboardAvoidingView>


    );
}

const styles = StyleSheet.create({

    input: {
        borderWidth: 1,
        borderColor: '#cfc4c4',
        borderRadius: 6,
        padding: 10,
        marginBottom: 10,
        backgroundColor: '#FFFFFF',

    },
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    form: {
        padding: 16,
    },
    formActions: {
        marginTop: 16,
    },
    formButtonSpacing: {
        marginBottom: 8,
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    modalCard: {
        width: "100%",
        backgroundColor: "#ffffff",
        borderRadius: 12,
        padding: 16,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: "600",
        color: "#111827",
        marginBottom: 8,
        textAlign: "center",
    },
    modalMessage: {
        fontSize: 14,
        color: "#4B5563",
        textAlign: "center",
        marginBottom: 16,
        lineHeight: 20,
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    buttonSpacing: {
        flex: 1,
        marginHorizontal: 4,
    },
    logoutButton: {
        backgroundColor: "#DC2626",
        minHeight: 48,
        marginTop: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    logoutButtonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
    modalButton: {
        backgroundColor: "#DC2626",
        minHeight: 48,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 8,
        color: "#111827",
    },

    previewContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 4,
    },
    previewImage: {
        width: 96,
        height: 96,
        borderRadius: 6,
        marginVertical: 8,
        marginRight: 8,
    },


});



export default AddUpdateScreen;