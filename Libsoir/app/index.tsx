import OnboardingScreen from "../src/screens/OnboardingScreen";
import { searchOpenLibraryBooks, getOpenLibraryCoverUrl } from "../src/api/clients/OpenLibrary";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View } from "react-native";

export default function Index() {
  // useEffect(function () {
  //   async function getBooks() {
  //     try {
  //       const result = await searchOpenLibraryBooks("Harry Potter");

  //       console.log("Total books:", result.numFound ?? result.num_found);
  //       console.log("Books:", result.docs);

  //       result.docs.forEach(function (book) {
  //         console.log("Title:", book.title);
  //         console.log("Author:", book.author_name);
  //         console.log("Cover ID:", book.cover_i);
  //       });

  //     } catch (error) {
  //       console.log("Error fetching books:", error);
  //     }
  //   }

  //   getBooks();
  // }, []);

  

    const router = useRouter()
  function handleOpenLibrary() {
    router.replace("/(tabs)");
    console.log("Opening Libsoir");
  }

  function handleImportBook() {
    console.log("Importing a book");
  }

  return (
    // <View>
       <OnboardingScreen
      onOpenLibsoir={handleOpenLibrary}
      onImportBook={handleImportBook}
    />

     
  );
}