import { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import Safe from "../../src/componets/SafeAreaView";
import { colors, layout, typography, spacing, radius, shadows } from "../../src/theme";
import { ArrowLeft, Bookmark } from "lucide-react-native";
import BookOverview from "../../src/componets/bookDetails/BookOverviews";
import CurrentReadingCard from "../../src/componets/bookDetails/CurrentReadingCard";
import { router, useLocalSearchParams } from "expo-router";
export default function getBookDetails(){
    return(
        <Safe>
            <ScrollView showsVerticalScrollIndicator={false}  contentContainerStyle={{ paddingBottom: 32 }}>
                <View style={styles.container}>
                    <View style={styles.headerContainer}>
                        <Pressable style={styles.arrowContainer} onPress={() => router.back()}>
                            <ArrowLeft size={20} color={colors.textPrimary}/>
                        </Pressable>
                        
                            <Text style={styles.headerText}>
                                Book Details
                            </Text>
                        
                        <Pressable>
                            <Bookmark  />
                        </Pressable>
                    </View>
                    <BookOverview
                        cover={require("../../assets/images/bookimage1.jpg")}
                        title="Klara and the Sun"
                        author="Kazuo Ishiguro"
                        rating={4.8}
                        reviews={1.4}
                        pages={307}
                        readTime="6h 15m"
                        language="ENG"
                        isDownloadable={true}
                        formats={["EPUB", "PDF"]}
                        />

                    <CurrentReadingCard
                    chapter="Chapter 12"
                    progress={68}
                    currentPage={210}
                    totalPages={307}
                    bookmarksCount={8}
                    notesCount={3}
                    onJumpToLastPage={() => {
                    // Navigate to the reader at the saved position
                    }}
                    />
                </View>
            </ScrollView>  
        </Safe>
    )
}

const styles = StyleSheet.create({
    container:{
        // paddingHorizontal:layout.screenMargin,
        backgroundColor:colors.background
    },
    arrowContainer:{
        borderRadius:radius.full,
        backgroundColor:colors.primarySoft,
        padding:spacing.md
    },
    headerContainer:{
        backgroundColor: colors.surface,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: spacing.md,
        paddingHorizontal:layout.screenMargin
    },
    headerText:{
        ...typography.headlineMedium,
        color:colors.textPrimary
    }
    
})