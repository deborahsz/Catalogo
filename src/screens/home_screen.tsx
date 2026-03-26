import { ProductCard } from "../components/product_card";
import { ScrollView, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList, Product } from "../routes/app_routes";

type NavProp = NativeStackNavigationProp<RootStackParamList, "Tabs">;

export default function HomeScreen() {
    const navigation = useNavigation<NavProp>();

    const products: Product[] = [
        {
            id: 1,
            name: "Iphone 10",
            price: 615,12,
            picture: require("../../assets/iphone10.jpg"),
            description: "Celular IOS Iphone 10 com 64GB de memória na cor Preto.",
        },
        {
            id: 2,
            name: "Iphone 11",
            price: 1329,99,
            picture: require("../../assets/iphone11.jpg"),
            description: "Celular IOS Iphone 11 com 128GB de memória na cor Branco",
        },
        {
            id: 3,
            name: "Iphone 12",
            price: 99.99,
            picture: require("../../assets/iphone12.jpg"),
            description: "Celular IOS Iphone 12 com 256GB de memória na cor Branco",
        },
    ];

    return (
        <View>
            <ScrollView>
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        name={product.name}
                        price={product.price}
                        picture={product.picture}
                        onPress={() => navigation.navigate("Details", { product })}
                    />
                ))}
            </ScrollView>
        </View>
    );
}