import { Link,useLocalSearchParams,router } from "expo-router";
import { Button,View, Image, Text, TouchableOpacity, FlatList,ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import images from "@/constants/images";
import icons from "@/constants/icons";
import Search from "@/components/Search";
import { FeaturedCard,Card } from "@/components/Cards";
import Filters from "@/components/Filters";
import { useGlobalContext } from "@/lib/global-provider";
import { useEffect } from "react";
import { useAppwrite } from "@/lib/useAppwrite";
import NoResults from "@/components/NoResults";

import { getLatestProperties, getProperties } from "@/lib/appwrite";

export default function Explore() {
 

  const params = useLocalSearchParams<{ query?: string; filter?: string }>();

  

  const {
    data: properties,
    refetch,
    loading,
  } = useAppwrite({
    fn: getProperties,
    params: {
      filter: params.filter!,
      query: params.query!,
      // limit: 6,
    },
    skip: true,
  });

  useEffect(() => {
    refetch({
      filter: params.filter!,
      query: params.query!,
      // limit: 6,
    });
  }, [params.filter, params.query]);

  const handleCardPress = (id: string) => router.push(`/properties/${id}`);

  return (
    <SafeAreaView className="bg-white h-full">

      <FlatList 
        data = {properties}
        renderItem={({item})=><Card item={item} onPress={() => handleCardPress(item.$id)} />}
        keyExtractor={(item) => item.$id}

        numColumns={2}
        contentContainerClassName="pb-32"
        columnWrapperClassName="flex gap-5 px-5"
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          loading ? (
            <ActivityIndicator size="large" className="text-primary-300 mt-5" />
          ) : (
            <NoResults />
          )
        }
        ListHeaderComponent={
          <View className="px-5 ">
            <View className="flex flex-row items-center justify-between mt-5">
                <TouchableOpacity onPress={()=>router.back()} className="flex flex-row bg-primary-200 rounded-full size-11 items-center justify-center">
                      <Image source={icons.backArrow} className="size-5"/>
                </TouchableOpacity>

                <Text className="text-base mr-2 text-center font-rubik-medium text-black-300">Search for Your Ideal Home</Text>
                <Image source={icons.bell} className="size-6"/>
            </View>

              <Search />

              <View className="mt-5">
                   <Filters />


                   <Text className="text-xl font-rubik-bold text-black-300 mt-5">
                      Found {properties?.length} Properties
                   </Text>
              </View>
          </View>
        }
      />
    </SafeAreaView>
  );
}
