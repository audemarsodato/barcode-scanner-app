import { View, Text, StyleSheet, Button, Pressable, StatusBar, Linking } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { CameraView, useCameraPermissions } from 'expo-camera'
import { useEffect, useState } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { Barcode, ScanBarcode, ScanLine } from 'lucide-react-native'

export default function Home() {
        const [ permission, requestPermission ] = useCameraPermissions()
        const [ facing, setFacing ] = useState('back')
        const [ lightOn, setLightOn ] = useState(false)

        const [ productGtin, setProductGtin ] = useState(null)
        const [ isGtinMatched, setIsGtinMatched ] = useState(null)
        const [ scans, setScans ] = useState([])
        const [ messagePrompt, setMessagePrompt ] = useState('') 
        // const minimumScans =  21 // Avoid equal count values, we use odd
        const [ minimumScans, setMinimumScans ] = useState(21)
        
        const onScan = ({ data, type }) => {
                if (scans.length < minimumScans) {
                        setScans(current => [...current, data])
                        return
                }
                
                setScans(current => [...current.slice(1), data]) // create a new array with the first item removed and add a new item to the end

                // ====================================================================== put in a seperate method
                const frequencyCounts = new Map()
                
                for (const scan of scans) {
                        frequencyCounts.set(scan, (frequencyCounts.get(scan) ?? 0) + 1)
                }
                
                const highest =  [...frequencyCounts.entries()].reduce((previous, current) => previous[1] > current[1] ? previous : current)
                
                const minimumRequirements = (minimumScans * 1).toFixed(0) // 1 means 100% must all be the same code
                if (highest[1] < minimumRequirements) return 
                // ======================================================================
                // successfully scanned and value is extracted

                if (!productGtin) {
                        setProductGtin(highest[0])
                        setScans([])
                        setMinimumScans(11)
                        return
                }
                
                // compare
                if (productGtin === data) {
                        setIsGtinMatched(true)
                        setScans([])
                        // setMessagePrompt('Product price tag found!')
                        setMessagePrompt(
                                <View style={styles.matched}>
                                        <Ionicons name='checkmark-done' size={24} color='green' style={{fontWeight: 900}}/>
                                        <Text style={styles.matchedText}>Product price tag found!</Text>
                                </View>
                        )
                        return
                }
                setIsGtinMatched(false)
                // setMessagePrompt('Price tag barcode does not match')
                setMessagePrompt(
                        <View style={styles.notMatched}>
                                <Ionicons name='close' size={24} color='#aa0000' style={{fontWeight: 900}}/>
                                <Text style={styles.notMatchedText}>Price tag barcode does not match</Text>
                        </View>
                )
                setScans([])
        }
        
        const handleRemoveProductGtin = () => {
                setProductGtin(null)
                setIsGtinMatched(false)
                setMessagePrompt(null)
                setScans([])
                setMinimumScans(21)
        }

        const onPressCameraView = () => {
                // setFacing(current => current === 'front' ? 'back' : 'front')
                setLightOn(current => !current)
        }

        const handleRequestPermission = async () => {
                try {
                        const result = await requestPermission()

                        if (!result.canAskAgain) {
                                await Linking.openSettings()
                        }
                        console.log('Camera permission:', result)
                }
                catch (error) {
                        console.log('Camera permission failed:', error)
                }
        }

        if (!permission) return <View />

        if (!permission.granted) return (
                <SafeAreaView style={{alignItems: 'center', justifyContent: 'center', flex: 1, gap: 12, backgroundColor: '#ffffff'}}>
                        <StatusBar barStyle='dark-content'/>
                        <Text style={{fontSize: 16}}>Camera permission is required</Text>
                        <Button onPress={handleRequestPermission} title='Grant Permission' />
                </SafeAreaView>
        )
                
        return (
                <SafeAreaView style={styles.container}>
                        <StatusBar barStyle='dark-content'/>
                        <Pressable
                                onPress={onPressCameraView}
                                        style={{padding: 12, borderWidth: 2, borderColor: '#000', borderRadius: 28, position: 'relative'}} 
                                >
                                <CameraView 
                                        facing={facing}
                                        style={styles.camera}
                                        enableTorch={lightOn}
                                        barcodeScannerSettings={{
                                                barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e']
                                        }}
                                        onBarcodeScanned={onScan}
                                        zoom={0.2}
                                >
                                        {/* <Barcode size={32} color="rgba(0, 0, 0, 0.6)" strokeWidth={0.3} size={200}/> */}
                                </CameraView>
                                <Ionicons size={20} name={lightOn ? 'flashlight' : 'flashlight-outline'} style={{position: 'absolute', bottom: 20, right: 20, color: 'yellow'}} />
                        </Pressable>
                        
                        {productGtin &&
                                <View>
                                        {messagePrompt}
                                </View>
                        }

                        {productGtin &&
                                <View style={styles.detailsContainer}>
                                        <Text style={styles.label}>Product GTIN</Text>
                                        <Text>{productGtin}</Text>
                                        <View style={styles.removeButtonContainer}>
                                                <Pressable onPress={handleRemoveProductGtin} style={styles.removeButton}>
                                                        <Text style={{color: '#fff'}}>REMOVE</Text>
                                                </Pressable>
                                        </View>
                                </View>
                        }

                        {!messagePrompt &&
                                <View>
                                        <Text style={{marginVertical: 8, opacity: 0.6, fontSize: 14, fontWeight: 500, textAlign: 'center'}}>
                                                {`${!productGtin ? 'Scan the barcode on the product' : 'Scan the barcode on the price tag to check match'}`}
                                        </Text>
                                </View>
                        }

                </SafeAreaView>
        )
}

const styles = StyleSheet.create({
        container: {
                flex: 1,
                alignItems: 'center',
                justifyContent: 'start',

                gap: 12,
                padding: 24,

                backgroundColor: '#ffffff'
        },
        removeButton: {
                backgroundColor: '#000',
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderRadius: 4
        },
        removeButtonContainer: {
                alignItems: 'flex-end'
        },
        detailsContainer: {
                width: '100%',
                gap: 8
        },
        camera: {
                width: 220,
                height: 200, 
                borderRadius: 16,
                // borderWidth: 1,
                alignItems: 'center',
                justifyContent: 'center'
        },
        label: {
                fontSize: 14,
                fontWeight: 600,
        },
        matched: {
                padding: 16,
                gap: 4,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(0, 160, 3, 0.1)',
                borderWidth: 1,
                borderColor: '#00aa44',
                borderRadius: 8,
        },
        matchedText: {
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00aa44',
                fontWeight: 800,
        },
        notMatched: {
                padding: 16,
                gap: 4,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'rgba(160, 0, 0, 0.1)',
                borderWidth: 1,
                borderColor: '#aa0000',
                borderRadius: 8,
        },
        notMatchedText: {
                alignItems: 'center',
                justifyContent: 'center',
                color: '#aa0000',
                fontWeight: 800,
        }
})