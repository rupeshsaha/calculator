import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";

export default function Index() {
  const buttons = [
    "C",
    "()",
    "%",
    "/",
    "7",
    "8",
    "9",
    "X",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "<x|",
    "=",
  ];

  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

 
  const handlePress = (value:string) => {
    if (value === "C") {
      setExpression("");
      setResult("");
      return;
    }

    if (value === "<x|") {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      evaluateExpression();
      return;
    }

    if (value === "()") {
      handleBrackets();
      return;
    }

    if (value === "X") value = "*";
    
    if (expression.endsWith(value) && (!Number(value)) && Number(value)!==0) return
    
    

    setExpression((prev) => prev + value);
  };


  const handleBrackets = () => {
    const open = (expression.match(/\(/g) || []).length;
    const close = (expression.match(/\)/g) || []).length;
    setExpression((prev) => prev + (open === close ? "(" : ")"));
  };


  const evaluateExpression = () => {
    if (!expression) return;
    try {
      let exp = expression.replace(/%/g, "/100");

      const ans = eval(exp);

      if (ans === undefined) return;
      setResult(ans.toString());
    } catch {
      setResult("Error");
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        alignItems: "center",
        backgroundColor: "#2B2B2B",
        gap: 40,
      }}
    >
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          width: "95%",
        }}
      >
        <Text
          style={{ color: "#9efbf0", fontSize: 30, fontFamily: "monospace" }}
        >
          Calculator
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#3A3A3A",
          width: "95%",
          height: 250,
          borderRadius: 20,
          overflow: "hidden",
          padding: 20,
          justifyContent: "flex-end",
        }}
      >
        <Text
          style={{
            color: "#b5f7f0",
            fontSize: 28,
            fontFamily: "monospace",
            textAlign: "right",
          }}
        >
          {expression || "0"}
        </Text>

        <Text
          style={{
            color: "white",
            fontSize: 40,
            fontFamily: "monospace",
            textAlign: "right",
            marginTop: 10,
          }}
        >
          {result}
        </Text>
      </View>

      {/* Buttons */}
      <View
        style={{
          flexDirection: "row",
          gap: 15,
          maxWidth: "95%",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {buttons.map((button, idx) => (
          <Pressable
            key={idx}
            onPress={() => handlePress(button)}
            style={({ pressed }) => ({
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: "#666666",
              justifyContent: "center",
              alignItems: "center",
              elevation: pressed ? 0 : 6,
              transform: [{ scale: pressed ? 0.97 : 1 }],
            })}
          >
            <Text
              style={{
                color: "white",
                fontSize: 20,
                fontFamily: "monospace",
              }}
            >
              {button}
            </Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}
