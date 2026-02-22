import React from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

const PDFViewer = ({ route }) => {
  const { pdfUrl } = route.params;

  return (
    <View style={{ flex: 1 }}>
      <WebView
        source={{
          uri: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
            pdfUrl
          )}`,
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </View>
  );
};

export default PDFViewer;
