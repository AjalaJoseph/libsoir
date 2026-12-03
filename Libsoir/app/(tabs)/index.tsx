import { View, Text, ScrollView } from "react-native";
import { useEffect, useState } from "react";
import { colors } from "../../src/theme";
import Safe from "../../src/componets/SafeAreaView";
import HomeHeader from "../../src/componets/home/HomeHeader";
import WelcomeComponent from "../../src/componets/home/welcomeSection";
import BookQuote from "../../src/componets/home/DailyBookQuote";
import ContinueReading from "../../src/componets/home/ContinueReading";
import RecommendedBooks from "../../src/componets/home/RecommendedBooks";
import PopularThisWeek from "../../src/componets/home/PopularBooks";
import { RecommendedBook } from "../../src/componets/home/RecommendedBookCard";
import { getRecommendedBooks, getPopularBooksThisWeek, mapRecommendedBooks, getOpenLibraryCoverUrl, getBookDetails } from "../../src/api/clients/OpenLibrary";
import { PopularBook } from "../../src/componets/home/PopularBooksCard";
import { router } from "expo-router";
export default function Home() {
  const [recommendedBooks, setRecommendedBooks] = useState<RecommendedBook[]>([]);
  const [popularBooks,setPopularBooks] = useState<PopularBook[]>([])
  useEffect(() =>{
    const getRecom = async () =>{
      const recommendedResult = await getRecommendedBooks()
      const recommendedResultMap= mapRecommendedBooks(recommendedResult)
       setRecommendedBooks(recommendedResultMap)
       const popularBooksResult = await getPopularBooksThisWeek()
       const popularBooksResultMap = await Promise.all(
         popularBooksResult.map(async (books) => {
        const bookGenre = await getBookDetails(books.key);
        return {
          id: books.key,
          cover: { uri: getOpenLibraryCoverUrl(books.coverId!, "M") },
          title: books.title,
          author: books.author,
          genre: bookGenre.subjects?.[0] ?? "General",
          format: "EPUB",
          isBookmarked: false,
        };
      })
    );

    setPopularBooks(popularBooksResultMap);
  };
    getRecom()
  }, [])

  const handleRecommendedBookPress = (book:RecommendedBook) =>{
     router.push({
        pathname: "../bookDetails/[id]",
        params: {
          id: book.id,
        },
      });
  }
  return (
    <Safe>
      <ScrollView showsVerticalScrollIndicator={false}  contentContainerStyle={{ paddingBottom: 32 }}>
     <View style={{backgroundColor:colors.background, flex:1}}>

          <HomeHeader/>
          <WelcomeComponent  readingStreak={14}/>
          <BookQuote
           quote="A reader lives a thousand lives before he dies. The man who never reads lives only one."
           author="George R.R. Martin"/>
           <ContinueReading
                title="Klara and the Sun"
                author="Kazuo Ishiguro"
                cover={require("../../assets/images/bookimage1.jpg")}
                progress={68}
                timeRemaining="2h 15m left"
                chapter="Chapter 9: The Open Barn"
              />
              <RecommendedBooks
              books={recommendedBooks}
              onBookPress={handleRecommendedBookPress}
              onSeeAll={() =>console.log("navigate to see books")}
              />

              <PopularThisWeek
                books={popularBooks}
                onBookPress={(book) => { console.log("Navigate book:", book.id)}}
                onBookmarkPress={(book) => {
                  console.log("Toggle bookmark:", book.id);
                }}
              />
        </View>
      </ScrollView>
        
    </Safe>
   
  );
}