import React, { useState, useContext } from 'react';
import { Modal, View, Text, Button, TouchableOpacity } from 'react-native';
import styles from '../style'
import { Ionicons } from '@expo/vector-icons'


const ModalComponent = ({ visible, closeModal, title, content, onPressConfirm }) => {

    return (
        <Modal
            animationType={"slide"}
            transparent={true}
            visible={visible}
            onRequestClose={closeModal}
        >
            <View style={styles.wrapperModal}>
                <View style={styles.modalContent}>
                    <TouchableOpacity
                        style={styles.btnCloseModal}
                        onPress={closeModal}
                    >
                        <Ionicons name="close-circle" size={25} color="#F54" />
                    </TouchableOpacity>
                    
                    <Text style={[styles.textoHeaderModal,{color:'#333'}]}>{title}</Text>
                    <Text style={[styles.textoRegularModal, { paddingTop: 10,color:'#333' }]}>{content}</Text>

                    <View style={styles.wrapperBtnModal}>
                        <TouchableOpacity
                            style={[styles.btnStandard, { backgroundColor: '#F1B901', position: 'absolute', bottom: 10 }]}
                            onPress={closeModal}
                        >
                            <Text style={styles.textoBtn}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default ModalComponent;
