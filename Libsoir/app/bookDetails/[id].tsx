import { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, TouchableOpacity, Pressable, StyleSheet } from "react-native";
import Safe from "../../src/componets/SafeAreaView";
import { colors, layout, typography, spacing, radius, shadows } from "../../src/theme";
import { ArrowLeft, Bookmark } from "lucide-react-native";
import BookOverview from "../../src/componets/bookDetails/BookOverviews";
import CurrentReadingCard from "../../src/componets/bookDetails/CurrentReadingCard";
import BookDetailsSections from "../../src/componets/bookDetails/AboutBook";
import BookSpecifications from "../../src/componets/bookDetails/BookSpecifications";
import MoreByAuthor from "../../src/componets/bookDetails/MoreByAuthor";
import { AuthorBook } from "../../src/componets/bookDetails/MoreByAuthor";

import { router, useLocalSearchParams } from "expo-router";
export default function getBookDetails(){
    const selectedBook = {
  quote: "The Sun always has ways to reach us, no matter where we might be, if we only look closely enough.",
  quoteAuthor: "Klara • Artificial Friend",
  description:
    "From the bestselling author of Never Let Me Go and The Remains of the Day, this magnificent novel explores what it means to love, to be human, and to understand the world around us. A deeply moving story about hope, friendship and connection.",
};

const authorBooks: AuthorBook[] = [
  {
    id: "book-1",
    title: "Never Let Me Go",
    cover: require("../../assets/images/bookimage1.jpg"),
    pages: 288,
    rating: 4.7,
  },
  {
    id: "book-2",
    title: "The Buried Giant",
    cover: require("../../assets/images/bookimage2.jpg"),
    pages: 362,
    rating: 4.5,
  },
];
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
                    progress={10}
                    currentPage={210}
                    totalPages={307}
                    bookmarksCount={8}
                    notesCount={3}
                    onJumpToLastPage={() => {
                    // Navigate to the reader at the saved position
                    }}
                    />
                    <BookDetailsSections
                        quote={selectedBook.quote}
                        quoteAuthor={selectedBook.quoteAuthor}
                        description={selectedBook.description}
                        />
                        <BookSpecifications
                            publisher="Faber & Faber"
                            publicationDate="March 2, 2021"
                            isbn="978-0571364886"
                            fileSize="4.2 MB (EPUB)"
                        />
                        <MoreByAuthor
                            author="Kazuo Ishiguro"
                            books={authorBooks}
                            onBookPress={(book) => {
                                router.push({
                                pathname: "../bookDetails/[id]",
                                params: { id: book.id },
                                });
                            }}
                            onViewAll={() => {
                                // Navigate to all books by this author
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