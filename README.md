# PRODUCT BARCODE SCANNER APP

Are you tired of not being able to see the product's price tag when shopping?
Sometimes products are not in their right place and their price tag may not be correct. 
This may lead to surprises when checking out.

Inorder to make sure its the correct price tag of the product, whe check the products barcode numbers especially when products are not consistently in their right place when you first observe the isle.
But checking the numbers are troublesome especially when there's a lot of price tag barcode numbers that look similar.

This app enables barcode scanning to solve that problem of checking barcode products right in your phone offline using your camera.

First, you scan the product you want and the app remembers it. Second, you can scan nearby price tag's barcodes to check if they match. The app will tell you when you found the right tag.

## Made with react native

This app is also my introductory or practice project for learning react native. A framework for creating multiplatform app for android, IOS, and for web.

I used expo camera for scanning barcodes. The scanning collects scans/values of the barcode into an array. An algorithm extracts the value of the barcode being scanned by getting the most frequent scan and extracting the the value when it reaches 90%/100% of the array. This solves the problem of the first scan being wrong and makes sure its the same value as the barcode being scanned.

## How did I thought of this?

Me and my partner loves shopping (window shopping) and we always encounter similar products in an isle that looks the same and almost has the same product name. So we check the product's barcode and compare the price tags since the product names are a bit unreliable. Its tedious yes, but sometimes it feels like treasure hunting especially when youre with your favorite person.

The second reason is because i've been thnking of creating a pos for small or medium sari-sari stores right in their phone. I have created one using java but is not usefull. So I thought of a solution to help them with their problems in terms of inconsistent pricing, price updates, efficient time or faster selling by creating a mobile pos and using the camera to scan the bar code of the product. So as a practice I created this mini app. I also learned that I cant just simply upload this in google play because of my financial position (you need to pay 24$ to have a developer account). This shall not stop me from helping my fellow Filipino people. Mabuhay!